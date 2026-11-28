// SOLUCIÓN Ejercicio 3 (el original con TODO está en plantillas/incidencias.service.ts)
import { Injectable } from '@nestjs/common';
import { choice, noul, score } from '@typesafe-ai/sdk';
import { MotorService } from '../motor/motor.service';
import { ConMetricas, Motor } from '../motor/motor.types';
import { Prioridad, ResultadoIncidencia } from './interfaces/resultado-incidencia.interface';

@Injectable()
export class IncidenciasService {
  constructor(private readonly ia: MotorService) {}

  async priorizarIncidencia(reporte: string, motor: Motor): Promise<ConMetricas<ResultadoIncidencia>> {
    const { answers, metricas, respuesta } = await this.ia.preguntar(motor, reporte, {
      equipo: choice('¿Qué equipo debería resolver esta incidencia?', {
        backend: 'APIs, servidores, lógica de negocio.',
        frontend: 'Interfaz web o móvil, visualización.',
        infraestructura: 'Servidores caídos, redes, despliegues, bases de datos.',
        datos: 'Reportes, pipelines, calidad de datos.',
      }),
      severidad: score('¿Qué tan grave es la incidencia?', [
        'Cosmético, casi nadie lo nota',
        'Afecta a algunos usuarios',
        'Afecta a todos los usuarios',
      ]),
      bloqueaProduccion: noul('¿La incidencia impide que producción funcione?'),
    });

    const severidad = answers.severidad.score;
    const bloqueaProduccion = answers.bloqueaProduccion.noul;
    const [prioridad, accion] = this.clasificar(severidad, bloqueaProduccion);

    return {
      resultado: { equipo: answers.equipo.choice, severidad, bloqueaProduccion, prioridad, accion },
      metricas,
      respuesta,
    };
  }

  private clasificar(severidad: number, bloqueaProduccion: number): [Prioridad, string] {
    if (bloqueaProduccion > 0.7 || severidad > 1.6) return ['P1', 'Despertar al on-call ahora'];
    if (severidad > 1.0) return ['P2', 'Resolver hoy'];
    if (severidad > 0.4) return ['P3', 'Siguiente sprint'];
    return ['P4', 'Backlog'];
  }
}
