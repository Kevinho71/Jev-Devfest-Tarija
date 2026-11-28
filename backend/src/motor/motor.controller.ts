import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { MotorService } from './motor.service';
import { VistaPreviaDto } from './vista-previa.dto';

@Controller('motores')
export class MotorController {
  constructor(private readonly motor: MotorService) {}

  /** Qué motores tienen clave configurada y con qué modelo. */
  @Get()
  estado() {
    return this.motor.estado();
  }

  /** Cómo se vería la petición a Jev y al LLM para unas preguntas dadas. No llama a ningún proveedor. */
  @Post('vista-previa')
  @HttpCode(200)
  vistaPrevia(@Body() dto: VistaPreviaDto) {
    return this.motor.vistaPrevia(dto.state, dto.questions);
  }
}
