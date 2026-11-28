import { Module } from '@nestjs/common';
import { MotorModule } from '../motor/motor.module';
import { SpamController } from './spam.controller';
import { SpamService } from './spam.service';

@Module({
  imports: [MotorModule],
  controllers: [SpamController],
  providers: [SpamService],
})
export class SpamModule {}
