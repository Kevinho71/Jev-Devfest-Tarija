// EJERCICIO 3 — Priorizador de incidencias — ¡casi autónomo!
// Reutiliza la estructura del ejercicio 2. Tú decides las opciones y las reglas.
//
// Pregunta (en una sola llamada a this.ia.preguntar(motor, reporte, { ... })):
//   1. Equipo responsable   -> choice (ej. backend, frontend, infraestructura, datos)
//   2. Severidad            -> score  (ej. 'cosmético', 'afecta a algunos', 'afecta a todos')
//   3. ¿Bloquea producción? -> noul
//
// Luego, en código, calcula la prioridad 'P1' | 'P2' | 'P3' | 'P4' y la acción a tomar.
// Pista: si bloquea producción (noul > 0.7) o la severidad es muy alta -> P1.
// Devuelve { resultado: { ... }, metricas, respuesta } (metricas y respuesta vienen de this.ia.preguntar).
import { Injectable, NotImplementedException } from '@nestjs/common';
// import { choice, noul, score } from '@typesafe-ai/sdk';
import { MotorService } from '../motor/motor.service';
import { ConMetricas, Motor } from '../motor/motor.types';
import { ResultadoIncidencia } from './interfaces/resultado-incidencia.interface';

@Injectable()
export class IncidenciasService {
  constructor(private readonly ia: MotorService) {}

  async priorizarIncidencia(reporte: string, motor: Motor): Promise<ConMetricas<ResultadoIncidencia>> {
    void this.ia; void reporte; void motor;
    throw new NotImplementedException('Ejercicio 3 pendiente: completa IncidenciasService.priorizarIncidencia()');
  }
}
