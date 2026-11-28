export const MOTORES = ['jev', 'llm'] as const;
export type Motor = (typeof MOTORES)[number];

/** Medidas de UNA consulta: lo que permite comparar Jev contra un LLM. */
export interface Metricas {
  motor: Motor;
  modelo: string;
  /** Tiempo total de la petición HTTP, medido en el backend. */
  latenciaMs: number;
  tokensEntrada: number | null;
  tokensSalida: number | null;
  /** Costo en USD según el precio por millón de tokens configurado; null si el proveedor no informó tokens. */
  costoUsd: number | null;
}

/** Lo que devuelve cada endpoint: el resultado del ejercicio + las métricas de la consulta. */
export interface ConMetricas<T> {
  resultado: T;
  metricas: Metricas;
  /** La respuesta tal como la devolvió el proveedor (Jev: answers + usage; LLM: el cuerpo de chat/completions). */
  respuesta: unknown;
}
