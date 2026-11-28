import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AnalizarTextoDto } from '../common/dto/analizar-texto.dto';
import { ResultadoSpam } from './interfaces/resultado-spam.interface';
import { SpamService } from './spam.service';

@Controller('spam')
export class SpamController {
  constructor(private readonly spam: SpamService) {}

  @Post()
  @HttpCode(200)
  analizar(@Body() dto: AnalizarTextoDto): Promise<ResultadoSpam> {
    return this.spam.detectarSpam(dto.texto);
  }
}
