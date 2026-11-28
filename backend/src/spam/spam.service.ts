// SOLUCIÓN Ejercicio 1 (el original con TODO está en plantillas/spam.service.ts)
import { Injectable } from '@nestjs/common';
import { noul } from '@typesafe-ai/sdk';
import { MotorService } from '../motor/motor.service';
import { ConMetricas, Motor } from '../motor/motor.types';
import { ResultadoSpam } from './interfaces/resultado-spam.interface';

const UMBRAL_SPAM = 0.8;

@Injectable()
export class SpamService {
  constructor(private readonly ia: MotorService) {}

  /** `motor` es el switch: 'jev' o 'llm'. Las preguntas son las mismas; cambia quién las responde. */
  async detectarSpam(mensaje: string, motor: Motor): Promise<ConMetricas<ResultadoSpam>> {
    const { answers, metricas, respuesta } = await this.ia.preguntar(motor, mensaje, {
      esSpam: noul('¿Este mensaje es spam, publicidad no deseada o un intento de estafa?'),
    });

    const probabilidad = answers.esSpam.noul;
    return {
      resultado: { probabilidad, bloqueado: probabilidad >= UMBRAL_SPAM, umbral: UMBRAL_SPAM },
      metricas,
      respuesta,
    };
  }
}
