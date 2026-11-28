// EJERCICIO 3 — Priorizador de incidencias (15 min) — ¡casi autónomo!
// Reutiliza la estructura del ejercicio 2. Tú decides las opciones y las reglas.
//
// Pregunta a Jev (en una sola llamada):
//   1. Equipo responsable   -> choice (ej. backend, frontend, infraestructura, datos)
//   2. Severidad            -> score  (ej. 'cosmético', 'afecta a algunos', 'afecta a todos')
//   3. ¿Bloquea producción? -> noul
//
// Luego, en código, calcula la prioridad 'P1' | 'P2' | 'P3' | 'P4' y la acción a tomar.
// Pista: si bloquea producción (noul > 0.7) o la severidad es muy alta -> P1.
import { Injectable, NotImplementedException } from '@nestjs/common';
// import { choice, noul, score } from '@typesafe-ai/sdk';
import { JevService } from '../jev/jev.service';
import { ResultadoIncidencia } from './interfaces/resultado-incidencia.interface';

@Injectable()
export class IncidenciasService {
  constructor(private readonly jev: JevService) {}

  async priorizarIncidencia(reporte: string): Promise<ResultadoIncidencia> {
    void this.jev; void reporte;
    throw new NotImplementedException('Ejercicio 3 pendiente: completa IncidenciasService.priorizarIncidencia()');
  }
}
