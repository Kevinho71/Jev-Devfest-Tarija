export type Prioridad = 'P1' | 'P2' | 'P3' | 'P4';

export interface ResultadoIncidencia {
  equipo: string;
  /** 0 = cosmético ... 2 = afecta a todos. */
  severidad: number;
  /** P(sí) de que bloquee producción (0 a 1). */
  bloqueaProduccion: number;
  prioridad: Prioridad;
  /** Ej.: 'Despertar al on-call ahora', 'Siguiente sprint'. */
  accion: string;
}
