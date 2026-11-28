import { Module } from '@nestjs/common';
import { JevModule } from '../jev/jev.module';
import { TriajeController } from './triaje.controller';
import { TriajeService } from './triaje.service';

@Module({
  imports: [JevModule],
  controllers: [TriajeController],
  providers: [TriajeService],
})
export class TriajeModule {}
