// SOLUCIÓN Ejercicio 3 — copiar sobre backend/src/incidencias/incidencias.service.ts
import { Injectable } from '@nestjs/common';
import { choice, noul, score } from '@typesafe-ai/sdk';
import { JevService } from '../jev/jev.service';
import { Prioridad, ResultadoIncidencia } from './interfaces/resultado-incidencia.interface';

@Injectable()
export class IncidenciasService {
  constructor(private readonly jev: JevService) {}

  async priorizarIncidencia(reporte: string): Promise<ResultadoIncidencia> {
    const { answers } = await this.jev.client.systemOne({
      state: reporte,
      questions: {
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
      },
    });

    const severidad = answers.severidad.score;
    const bloqueaProduccion = answers.bloqueaProduccion.noul;
    const [prioridad, accion] = this.clasificar(severidad, bloqueaProduccion);

    return { equipo: answers.equipo.choice, severidad, bloqueaProduccion, prioridad, accion };
  }

  private clasificar(severidad: number, bloqueaProduccion: number): [Prioridad, string] {
    if (bloqueaProduccion > 0.7 || severidad > 1.6) return ['P1', 'Despertar al on-call ahora'];
    if (severidad > 1.0) return ['P2', 'Resolver hoy'];
    if (severidad > 0.4) return ['P3', 'Siguiente sprint'];
    return ['P4', 'Backlog'];
  }
}
