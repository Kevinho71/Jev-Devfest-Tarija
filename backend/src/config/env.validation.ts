export interface Env {
  TYPESAFE_API_KEY?: string;
  LLM_API_KEY?: string;
  LLM_BASE_URL: string;
  LLM_MODEL: string;
  LLM_PRICE_INPUT_PER_M: number;
  LLM_PRICE_OUTPUT_PER_M: number;
  JEV_PRICE_INPUT_PER_M: number;
  PORT: number;
  CORS_ORIGIN: string;
}

const PLACEHOLDER = /^(pega-|tu-clave)/;

function clave(valor: unknown): string | undefined {
  const v = String(valor ?? '').trim();
  return v && !PLACEHOLDER.test(v) ? v : undefined;
}

function numero(valor: unknown, porDefecto: number, nombre: string): number {
  if (valor === undefined || String(valor).trim() === '') return porDefecto;
  const n = Number(valor);
  if (!Number.isFinite(n) || n < 0) throw new Error(`${nombre} debe ser un número >= 0`);
  return n;
}

/** Valida el entorno al arrancar: hace falta al menos una clave (Jev o LLM). */
export function validateEnv(config: Record<string, unknown>): Env {
  const jev = clave(config.TYPESAFE_API_KEY);
  const llm = clave(config.LLM_API_KEY);
  if (!jev && !llm) {
    throw new Error(
      'Falta una clave. Copia backend/.env.example a backend/.env y pega TYPESAFE_API_KEY (Jev) y/o LLM_API_KEY (Gemini u otro proveedor).',
    );
  }
  const puerto = Number(config.PORT);
  if (!Number.isInteger(puerto) || puerto <= 0) {
    throw new Error('Falta PORT (puerto del backend) en backend/.env. Mira backend/.env.example.');
  }
  const origen = String(config.CORS_ORIGIN ?? '').trim();
  if (!origen) {
    throw new Error('Falta CORS_ORIGIN (URL del frontend) en backend/.env. Mira backend/.env.example.');
  }
  return {
    TYPESAFE_API_KEY: jev,
    LLM_API_KEY: llm,
    // Por defecto: Gemini en Google AI Studio, por su endpoint compatible con OpenAI.
    LLM_BASE_URL: String(config.LLM_BASE_URL ?? 'https://generativelanguage.googleapis.com/v1beta/openai').replace(/\/+$/, ''),
    LLM_MODEL: String(config.LLM_MODEL ?? 'gemini-3.5-flash-lite'),
    LLM_PRICE_INPUT_PER_M: numero(config.LLM_PRICE_INPUT_PER_M, 0.3, 'LLM_PRICE_INPUT_PER_M'),
    LLM_PRICE_OUTPUT_PER_M: numero(config.LLM_PRICE_OUTPUT_PER_M, 2.5, 'LLM_PRICE_OUTPUT_PER_M'),
    JEV_PRICE_INPUT_PER_M: numero(config.JEV_PRICE_INPUT_PER_M, 0.042, 'JEV_PRICE_INPUT_PER_M'),
    PORT: puerto,
    CORS_ORIGIN: origen,
  };
}
