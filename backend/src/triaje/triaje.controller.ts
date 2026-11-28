import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AnalizarTextoDto } from '../common/dto/analizar-texto.dto';
import { ConMetricas } from '../motor/motor.types';
import { ResultadoTriaje } from './interfaces/resultado-triaje.interface';
import { TriajeService } from './triaje.service';

@Controller('triaje')
export class TriajeController {
  constructor(private readonly triaje: TriajeService) {}

  @Post()
  @HttpCode(200)
  analizar(@Body() dto: AnalizarTextoDto): Promise<ConMetricas<ResultadoTriaje>> {
    return this.triaje.triarMensaje(dto.texto, dto.motor);
  }
}
