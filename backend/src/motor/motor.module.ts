import { Module } from '@nestjs/common';
import { JevModule } from '../jev/jev.module';
import { LlmService } from './llm.service';
import { MotorController } from './motor.controller';
import { MotorService } from './motor.service';

@Module({
  imports: [JevModule],
  controllers: [MotorController],
  providers: [LlmService, MotorService],
  exports: [MotorService],
})
export class MotorModule {}
