// EJERCICIO 1 — Detector de spam
// Objetivo: una pregunta Noul sobre el mensaje + una regla de umbral en código.
//
// Recuerda: Noul devuelve la probabilidad de "sí" (0 a 1).
//   answers.esSpam.noul  ->  0.97 = casi seguro spam,  0.03 = casi seguro legítimo
//
// `motor` es el switch del frontend ('jev' | 'llm'): this.ia.preguntar() lo resuelve por ti
// y devuelve también las métricas (latencia, tokens, costo) que el frontend muestra.
import { Injectable, NotImplementedException } from '@nestjs/common';
// import { noul } from '@typesafe-ai/sdk';
import { MotorService } from '../motor/motor.service';
import { ConMetricas, Motor } from '../motor/motor.types';
import { ResultadoSpam } from './interfaces/resultado-spam.interface';

/** TODO 1: elige tu umbral. ¿Qué pasa si lo bajas? ¿Y si lo subes? */
const UMBRAL_SPAM = 0.8;

@Injectable()
export class SpamService {
  constructor(private readonly ia: MotorService) {}

  async detectarSpam(mensaje: string, motor: Motor): Promise<ConMetricas<ResultadoSpam>> {
    // TODO 2: llama a this.ia.preguntar(motor, mensaje, { ... }) con UNA pregunta noul:
    //   const { answers, metricas, respuesta } = await this.ia.preguntar(motor, mensaje, {
    //     esSpam: noul('¿Este mensaje es spam, publicidad no deseada o un intento de estafa?'),
    //   });
    //
    // TODO 3: lee answers.esSpam.noul, bloquea si probabilidad >= UMBRAL_SPAM y devuelve
    //   { resultado: { probabilidad, bloqueado, umbral: UMBRAL_SPAM }, metricas, respuesta }
    void this.ia; void mensaje; void motor; void UMBRAL_SPAM;
    throw new NotImplementedException('Ejercicio 1 pendiente: completa SpamService.detectarSpam()');
  }
}
