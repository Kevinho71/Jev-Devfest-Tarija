export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/** POST { texto } al backend NestJS y devuelve el resultado tipado. */
export async function analizar<T>(endpoint: string, texto: string): Promise<T> {
  const res = await fetch(`/api/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ texto }),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    // Nest devuelve { message: string | string[] }
    const msg = Array.isArray(data?.message) ? data.message.join(', ') : (data?.message ?? 'Error inesperado');
    throw new ApiError(msg, res.status);
  }
  return data as T;
}
