import { useState, type ReactNode } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { analizar, ApiError } from '@/lib/api';

interface AnalizadorProps<T> {
  titulo: string;
  descripcion: string;
  /** Segmento de la ruta del backend: /api/<endpoint> */
  endpoint: string;
  placeholder: string;
  ejemplos: string[];
  renderResultado: (resultado: T) => ReactNode;
}

/** Tarjeta reutilizable: texto -> POST al backend -> resultado. Los 3 ejercicios la comparten. */
export function Analizador<T>({ titulo, descripcion, endpoint, placeholder, ejemplos, renderResultado }: AnalizadorProps<T>) {
  const [texto, setTexto] = useState('');
  const [cargando, setCargando] = useState(false);
  const [resultado, setResultado] = useState<T | null>(null);
  const [error, setError] = useState<ApiError | Error | null>(null);

  async function enviar() {
    setCargando(true);
    setError(null);
    try {
      setResultado(await analizar<T>(endpoint, texto.trim()));
    } catch (e) {
      setResultado(null);
      setError(e instanceof Error ? e : new Error('Error inesperado'));
    } finally {
      setCargando(false);
    }
  }

  const pendiente = error instanceof ApiError && error.status === 501;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">{titulo}</CardTitle>
        <CardDescription>{descripcion}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={placeholder} maxLength={2000} />
        <div className="flex flex-wrap gap-2">
          {ejemplos.map((ej, i) => (
            <Button key={i} variant="outline" size="sm" onClick={() => setTexto(ej)}>
              Ejemplo {i + 1}
            </Button>
          ))}
        </div>
        <Button onClick={enviar} disabled={cargando || !texto.trim()}>
          {cargando ? <Loader2 className="animate-spin" /> : <Sparkles />}
          Preguntar a Jev
        </Button>

        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm">
            {pendiente ? <Badge variant="warning">Ejercicio pendiente</Badge> : <Badge variant="destructive">Error</Badge>}
            <p className="mt-2">{error.message}</p>
          </div>
        )}
        {resultado && <div className="space-y-4 pt-2">{renderResultado(resultado)}</div>}
      </CardContent>
    </Card>
  );
}
