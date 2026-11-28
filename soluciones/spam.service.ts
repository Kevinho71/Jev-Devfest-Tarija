// SOLUCIÓN Ejercicio 1 — copiar sobre backend/src/spam/spam.service.ts
import { Injectable } from '@nestjs/common';
import { noul } from '@typesafe-ai/sdk';
import { JevService } from '../jev/jev.service';
import { ResultadoSpam } from './interfaces/resultado-spam.interface';

const UMBRAL_SPAM = 0.8;

@Injectable()
export class SpamService {
  constructor(private readonly jev: JevService) {}

  async detectarSpam(mensaje: string): Promise<ResultadoSpam> {
    const { answers } = await this.jev.client.systemOne({
      state: mensaje,
      questions: {
        esSpam: noul('¿Este mensaje es spam, publicidad no deseada o un intento de estafa?'),
      },
    });

    const probabilidad = answers.esSpam.noul;
    return { probabilidad, bloqueado: probabilidad >= UMBRAL_SPAM, umbral: UMBRAL_SPAM };
  }
}
