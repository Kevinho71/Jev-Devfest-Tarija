export type Motor = 'jev' | 'llm';

// Debe coincidir con backend/src/motor/motor.types.ts
export interface Metricas {
  motor: Motor;
  modelo: string;
  latenciaMs: number;
  tokensEntrada: number | null;
  tokensSalida: number | null;
  costoUsd: number | null;
}

export interface ConMetricas<T> {
  resultado: T;
  metricas: Metricas;
  /** Respuesta del proveedor tal cual (Jev o LLM). */
  respuesta: unknown;
}

export interface EstadoMotores {
  jev: { configurado: boolean; modelo: string };
  llm: { configurado: boolean; modelo: string; proveedor: string };
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function leer<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    // Nest devuelve { message: string | string[] }
    const msg = Array.isArray(data?.message) ? data.message.join(', ') : (data?.message ?? 'Error inesperado');
    throw new ApiError(msg, res.status);
  }
  return data as T;
}

/** POST { texto, motor } al backend NestJS: devuelve el resultado tipado y las métricas de la consulta. */
export async function analizar<T>(endpoint: string, texto: string, motor: Motor): Promise<ConMetricas<T>> {
  const res = await fetch(`/api/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ texto, motor }),
  });
  return leer<ConMetricas<T>>(res);
}

export async function obtenerMotores(): Promise<EstadoMotores> {
  return leer<EstadoMotores>(await fetch('/api/motores'));
}

export const NOMBRE_MOTOR: Record<Motor, string> = { jev: 'Jev', llm: 'LLM' };

export function formatearLatencia(ms: number): string {
  return ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${ms} ms`;
}

/** Los costos por consulta son minúsculos: se muestran con más decimales. */
export function formatearCosto(usd: number | null): string {
  if (usd === null) return 'sin dato';
  if (usd === 0) return '$0';
  return `$${usd < 0.01 ? usd.toFixed(6) : usd.toFixed(4)}`;
}

/** Pregunta con la forma del SDK de Jev (type, instructions, criteria). */
export type Preguntas = Record<string, { type: 'noul' | 'choice' | 'score'; instructions?: string; criteria?: unknown }>;

export interface PeticionHttp {
  metodo: string;
  url: string;
  headers: Record<string, string>;
  body: unknown;
}

export interface VistaPrevia {
  jev: PeticionHttp;
  llm: PeticionHttp;
}

/** Cómo se vería la petición a cada motor. El backend la construye con el mismo código que usa de verdad. */
export async function obtenerVistaPrevia(state: string, questions: Preguntas): Promise<VistaPrevia> {
  const res = await fetch('/api/motores/vista-previa', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ state, questions }),
  });
  return leer<VistaPrevia>(res);
}
