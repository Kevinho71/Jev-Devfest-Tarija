// EJERCICIO 1 — Detector de spam (15 min)
// Objetivo: una pregunta Noul sobre el mensaje + una regla de umbral en código.
//
// Recuerda: Noul devuelve la probabilidad de "sí" (0 a 1).
//   answers.esSpam.noul  ->  0.97 = casi seguro spam,  0.03 = casi seguro legítimo
import { Injectable, NotImplementedException } from '@nestjs/common';
// import { noul } from '@typesafe-ai/sdk';
import { JevService } from '../jev/jev.service';
import { ResultadoSpam } from './interfaces/resultado-spam.interface';

/** TODO 1: elige tu umbral. ¿Qué pasa si lo bajas? ¿Y si lo subes? */
const UMBRAL_SPAM = 0.8;

@Injectable()
export class SpamService {
  constructor(private readonly jev: JevService) {}

  async detectarSpam(mensaje: string): Promise<ResultadoSpam> {
    // TODO 2: llama a this.jev.client.systemOne({ state, questions }) con UNA pregunta noul:
    //   state:     el mensaje
    //   questions: { esSpam: noul('¿Este mensaje es spam, publicidad no deseada o un intento de estafa?') }
    //
    // TODO 3: lee answers.esSpam.noul y bloquea si probabilidad >= UMBRAL_SPAM
    void this.jev; void mensaje; void UMBRAL_SPAM;
    throw new NotImplementedException('Ejercicio 1 pendiente: completa SpamService.detectarSpam()');
  }
}
