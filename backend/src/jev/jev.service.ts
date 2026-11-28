// Ya está listo: envuelve el SDK oficial de TypeSafe para inyectarlo en tus servicios.
//   constructor(private readonly jev: JevService) {}
//   const { answers } = await this.jev.client.systemOne({ state, questions });
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeSafeClient } from '@typesafe-ai/sdk';

@Injectable()
export class JevService {
  readonly client: TypeSafeClient;

  constructor(config: ConfigService) {
    this.client = new TypeSafeClient({ apiKey: config.getOrThrow<string>('TYPESAFE_API_KEY') });
  }
}
