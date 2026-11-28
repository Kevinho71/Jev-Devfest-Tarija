export interface Env {
  TYPESAFE_API_KEY: string;
  PORT: number;
  CORS_ORIGIN: string;
}

/** Valida las variables de entorno al arrancar: falla rápido si falta la clave. */
export function validateEnv(config: Record<string, unknown>): Env {
  const apiKey = String(config.TYPESAFE_API_KEY ?? '').trim();
  if (!apiKey || apiKey === 'pega-aqui-tu-clave') {
    throw new Error(
      'Falta TYPESAFE_API_KEY. Copia backend/.env.example a backend/.env y pega la clave entregada en el taller.',
    );
  }
  return {
    TYPESAFE_API_KEY: apiKey,
    PORT: Number(config.PORT ?? 3000),
    CORS_ORIGIN: String(config.CORS_ORIGIN ?? 'http://localhost:5173'),
  };
}
