import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AnalizarTextoDto } from '../common/dto/analizar-texto.dto';
import { IncidenciasService } from './incidencias.service';
import { ResultadoIncidencia } from './interfaces/resultado-incidencia.interface';

@Controller('incidencias')
export class IncidenciasController {
  constructor(private readonly incidencias: IncidenciasService) {}

  @Post()
  @HttpCode(200)
  analizar(@Body() dto: AnalizarTextoDto): Promise<ResultadoIncidencia> {
    return this.incidencias.priorizarIncidencia(dto.texto);
  }
}
