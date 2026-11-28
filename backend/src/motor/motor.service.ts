// Punto único de entrada para preguntar: elige Jev o el LLM según el switch del frontend,
// devuelve las respuestas con la MISMA forma en ambos casos y mide latencia, tokens y costo.
import { BadGatewayException, BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Questions, ResultFor, SystemOneResult } from '@typesafe-ai/sdk';
import { JevService } from '../jev/jev.service';
import { LlmService } from './llm.service';
import { Metricas, Motor } from './motor.types';

export interface RespuestaMotor<Q extends Questions> {
  answers: SystemOneResult<Q>['answers'];
  metricas: Metricas;
  /** Respuesta del proveedor sin transformar, para mostrarla en el frontend. */
  respuesta: unknown;
}

/** Endpoint por defecto del SDK de TypeSafe (solo para mostrar en la vista previa). */
const JEV_URL = 'https://api.typesafe.ai/v1/systemone';

const clamp =(n: unknown, min: number, max: number): number => {
  const v = Number(n);
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : min;
};

@Injectable()
export class MotorService {
  constructor(
    private readonly jev: JevService,
    private readonly llm: LlmService,
    private readonly config: ConfigService,
  ) {}

  async preguntar<const Q extends Questions>(motor: Motor, state: string, questions: Q): Promise<RespuestaMotor<Q>> {
    return motor === 'jev' ? this.conJev(state, questions) : this.conLlm(state, questions);
  }

  private async conJev<const Q extends Questions>(state: string, questions: Q): Promise<RespuestaMotor<Q>> {
    const t0 = performance.now();
    const r = await this.jev.client.systemOne({ state, questions });
    const latenciaMs = Math.round(performance.now() - t0);
    return {
      answers: r.answers,
      respuesta: r,
      metricas: this.medir(
        'jev',
        r.model,
        latenciaMs,
        r.usage.input_tokens,
        r.usage.output_tokens,
        this.config.getOrThrow<number>('JEV_PRICE_INPUT_PER_M'),
        0,
      ),
    };
  }

  private async conLlm<const Q extends Questions>(state: string, questions: Q): Promise<RespuestaMotor<Q>> {
    const t0 = performance.now();
    const r = await this.llm.preguntar(state, questions);
    const latenciaMs = Math.round(performance.now() - t0);

    const answers: Record<string, unknown> = {};
    for (const [nombre, q] of Object.entries(questions)) {
      const bruto = r.json[nombre];
      if (bruto === undefined) throw new BadGatewayException(`El LLM no respondió la pregunta "${nombre}".`);
      switch (q.type) {
        case 'noul':
          answers[nombre] = { type: 'noul', noul: clamp(bruto, 0, 1) };
          break;
        case 'choice': {
          const etiquetas = Object.keys(q.criteria);
          const o = (bruto ?? {}) as { opcion?: string; confianza?: unknown };
          const elegida = etiquetas.includes(String(o.opcion)) ? String(o.opcion) : etiquetas[0];
          const confidence = clamp(o.confianza, 0, 1);
          const resto = etiquetas.length > 1 ? (1 - confidence) / (etiquetas.length - 1) : 0;
          answers[nombre] = {
            type: 'choice',
            choice: elegida,
            confidence,
            probabilities: Object.fromEntries(etiquetas.map((e) => [e, e === elegida ? confidence : resto])),
          };
          break;
        }
        case 'score': {
          const score = clamp(bruto, 0, q.criteria.length - 1);
          // Aproximación: reparte la probabilidad entre los niveles vecinos al valor devuelto.
          const probabilities = Object.fromEntries(q.criteria.map((_, i) => [i, Math.max(0, 1 - Math.abs(score - i))]));
          answers[nombre] = {
            type: 'score',
            score,
            confidence: Math.max(...Object.values(probabilities)),
            legend: Object.fromEntries(q.criteria.map((d, i) => [i, d])),
            probabilities,
          };
          break;
        }
      }
    }

    return {
      answers: answers as { [K in keyof Q]: ResultFor<Q[K]> },
      respuesta: r.crudo,
      metricas: this.medir(
        'llm',
        r.modelo,
        latenciaMs,
        r.tokensEntrada,
        r.tokensSalida,
        this.config.getOrThrow<number>('LLM_PRICE_INPUT_PER_M'),
        this.config.getOrThrow<number>('LLM_PRICE_OUTPUT_PER_M'),
      ),
    };
  }

  private medir(
    motor: Motor,
    modelo: string,
    latenciaMs: number,
    tin: number | null,
    tout: number | null,
    precioIn: number,
    precioOut: number,
  ): Metricas {
    const costoUsd = tin === null ? null : (tin * precioIn + (tout ?? 0) * precioOut) / 1_000_000;
    return { motor, modelo, latenciaMs, tokensEntrada: tin, tokensSalida: tout, costoUsd };
  }

  /**
   * Petición exacta que saldría hacia cada proveedor para estas preguntas (con la clave enmascarada).
   * No hace ninguna llamada de red: sirve para que los estudiantes vean qué se envía.
   */
  vistaPrevia(state: string, preguntas: Record<string, unknown>) {
    const questions = this.validarPreguntas(preguntas);
    return {
      jev: {
        metodo: 'POST',
        url: JEV_URL,
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer <TYPESAFE_API_KEY>' },
        body: { model: 'jev-latest', state, questions },
      },
      llm: {
        metodo: 'POST',
        url: this.llm.url,
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer <LLM_API_KEY>' },
        body: this.llm.construirBody(state, questions),
      },
    };
  }

  private validarPreguntas(preguntas: Record<string, unknown>): Questions {
    const entradas = Object.entries(preguntas);
    if (entradas.length === 0 || entradas.length > 10) throw new BadRequestException('Envía entre 1 y 10 preguntas.');
    for (const [nombre, q] of entradas) {
      const p = q as { type?: string; criteria?: unknown } | null;
      const valida =
        p?.type === 'noul' ||
        (p?.type === 'choice' && typeof p.criteria === 'object' && p.criteria !== null && !Array.isArray(p.criteria)) ||
        (p?.type === 'score' && Array.isArray(p.criteria) && p.criteria.length >= 2);
      if (!valida) throw new BadRequestException(`La pregunta "${nombre}" no tiene la forma de noul, choice o score.`);
    }
    return preguntas as unknown as Questions;
  }

  /** Estado de configuración para el switch del frontend (nunca expone claves). */
  estado() {
    return {
      jev: { configurado: this.jev.configurado, modelo: 'jev-latest' },
      llm: { configurado: this.llm.configurado, modelo: this.llm.modelo, proveedor: new URL(this.llm.baseUrl).host },
    };
  }
}
