// Cliente genérico para CUALQUIER proveedor compatible con OpenAI (/chat/completions):
// Gemini (Google AI Studio), OpenAI, Groq, OpenRouter, Ollama... Se configura solo con variables de entorno.
// Hace lo mismo que Jev, pero a la manera de un LLM: pide un JSON por prompt y lo parsea.
import { BadGatewayException, BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Question, Questions } from '@typesafe-ai/sdk';

export interface RespuestaLlm {
  /** Objeto JSON ya parseado, con una clave por pregunta. */
  json: Record<string, unknown>;
  modelo: string;
  tokensEntrada: number | null;
  tokensSalida: number | null;
  /** Cuerpo completo de la respuesta del proveedor. */
  crudo: unknown;
}

const texto = (v: unknown): string => (typeof v === 'string' ? v : JSON.stringify(v ?? ''));

@Injectable()
export class LlmService {
  constructor(private readonly config: ConfigService) {}

  get configurado(): boolean {
    return Boolean(this.config.get<string>('LLM_API_KEY'));
  }

  get modelo(): string {
    return this.config.getOrThrow<string>('LLM_MODEL');
  }

  get baseUrl(): string {
    return this.config.getOrThrow<string>('LLM_BASE_URL');
  }

  get url(): string {
    return `${this.baseUrl}/chat/completions`;
  }

  /** Cuerpo exacto de la petición al LLM (también lo usa la vista previa del frontend). */
  construirBody(state: string, questions: Questions) {
    return {
      model: this.modelo,
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: this.instrucciones(questions) },
        { role: 'user', content: state },
      ],
    };
  }

  async preguntar(state: string, questions: Questions): Promise<RespuestaLlm> {
    const apiKey = this.config.get<string>('LLM_API_KEY');
    if (!apiKey) throw new BadRequestException('Falta LLM_API_KEY en backend/.env para usar el LLM.');

    let res: Response;
    try {
      res = await fetch(this.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify(this.construirBody(state, questions)),
        signal: AbortSignal.timeout(60_000),
      });
    } catch (e) {
      throw new BadGatewayException(`No se pudo contactar al LLM (${this.baseUrl}): ${(e as Error).message}`);
    }

    const cuerpo = (await res.json().catch(() => null)) as {
      choices?: { message?: { content?: string } }[];
      usage?: { prompt_tokens?: number; completion_tokens?: number };
      model?: string;
      error?: { message?: string } | { message?: string }[];
    } | null;

    if (!res.ok) {
      const err = Array.isArray(cuerpo?.error) ? cuerpo?.error[0] : cuerpo?.error;
      throw new BadGatewayException(`El LLM respondió ${res.status}: ${err?.message ?? 'error sin detalle'}`);
    }

    const contenido = cuerpo?.choices?.[0]?.message?.content ?? '';
    let json: Record<string, unknown>;
    try {
      // Algunos modelos envuelven el JSON en un bloque de código markdown.
      json = JSON.parse(contenido.replace(/^```(?:json)?\s*|\s*```$/g, '').trim());
    } catch {
      throw new BadGatewayException(`El LLM no devolvió un JSON válido: ${contenido.slice(0, 200)}`);
    }

    return {
      json,
      crudo: cuerpo,
      modelo: cuerpo?.model ?? this.modelo,
      tokensEntrada: cuerpo?.usage?.prompt_tokens ?? null,
      tokensSalida: cuerpo?.usage?.completion_tokens ?? null,
    };
  }

  /** Convierte las preguntas (las mismas que recibe Jev) en instrucciones para un LLM conversacional. */
  private instrucciones(questions: Questions): string {
    const lineas = Object.entries(questions).map(([nombre, q]) => `- "${nombre}": ${this.describir(q)}`);
    return [
      'Eres un clasificador. Analiza el mensaje del usuario y responde SOLO con un objeto JSON válido,',
      'sin texto adicional, con exactamente estas claves:',
      ...lineas,
    ].join('\n');
  }

  private describir(q: Question): string {
    const pregunta = q.instructions ? `Pregunta: ${texto(q.instructions)} ` : '';
    switch (q.type) {
      case 'noul':
        return `${pregunta}Valor: número entre 0 y 1 con la probabilidad de que la respuesta sea SÍ.`;
      case 'choice': {
        const opciones = Object.entries(q.criteria)
          .map(([k, d]) => `${k}${d ? ` (${texto(d)})` : ''}`)
          .join('; ');
        return `${pregunta}Valor: {"opcion": una de [${Object.keys(q.criteria).join(', ')}], "confianza": número entre 0 y 1}. Opciones: ${opciones}.`;
      }
      case 'score': {
        const niveles = q.criteria.map((d, i) => `${i}=${texto(d)}`).join('; ');
        return `${pregunta}Valor: número decimal entre 0 y ${q.criteria.length - 1}, puede quedar entre niveles. Niveles: ${niveles}.`;
      }
      default:
        throw new BadRequestException(`Este taller no soporta preguntas de tipo "${q.type}" en el LLM.`);
    }
  }
}
