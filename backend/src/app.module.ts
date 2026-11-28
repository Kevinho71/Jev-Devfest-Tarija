import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateEnv } from './config/env.validation';
import { MotorModule } from './motor/motor.module';
import { SpamModule } from './spam/spam.module';
import { TriajeModule } from './triaje/triaje.module';
import { IncidenciasModule } from './incidencias/incidencias.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    MotorModule,
    SpamModule,
    TriajeModule,
    IncidenciasModule,
  ],
})
export class AppModule {}
