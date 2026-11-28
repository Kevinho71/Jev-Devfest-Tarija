import { Module } from '@nestjs/common';
import { JevModule } from '../jev/jev.module';
import { SpamController } from './spam.controller';
import { SpamService } from './spam.service';

@Module({
  imports: [JevModule],
  controllers: [SpamController],
  providers: [SpamService],
})
export class SpamModule {}
