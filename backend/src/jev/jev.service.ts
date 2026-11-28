// Ya está listo: envuelve el SDK oficial de TypeSafe.
// Tus servicios NO lo usan directamente: llaman a MotorService, que elige Jev o el LLM según el switch.
import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeSafeClient } from '@typesafe-ai/sdk';

@Injectable()
export class JevService {
  private instancia?: TypeSafeClient;

  constructor(private readonly config: ConfigService) {}

  get configurado(): boolean {
    return Boolean(this.config.get<string>('TYPESAFE_API_KEY'));
  }

  /** Cliente creado al primer uso, para poder arrancar el proyecto solo con la clave del LLM. */
  get client(): TypeSafeClient {
    const apiKey = this.config.get<string>('TYPESAFE_API_KEY');
    if (!apiKey) {
      throw new BadRequestException('Falta TYPESAFE_API_KEY en backend/.env para usar Jev.');
    }
    return (this.instancia ??= new TypeSafeClient({ apiKey }));
  }
}
