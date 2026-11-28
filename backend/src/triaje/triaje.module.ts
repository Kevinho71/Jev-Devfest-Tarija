import { Module } from '@nestjs/common';
import { MotorModule } from '../motor/motor.module';
import { TriajeController } from './triaje.controller';
import { TriajeService } from './triaje.service';

@Module({
  imports: [MotorModule],
  controllers: [TriajeController],
  providers: [TriajeService],
})
export class TriajeModule {}
