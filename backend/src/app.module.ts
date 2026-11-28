import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateEnv } from './config/env.validation';
import { JevModule } from './jev/jev.module';
import { SpamModule } from './spam/spam.module';
import { TriajeModule } from './triaje/triaje.module';
import { IncidenciasModule } from './incidencias/incidencias.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    JevModule,
    SpamModule,
    TriajeModule,
    IncidenciasModule,
  ],
})
export class AppModule {}
