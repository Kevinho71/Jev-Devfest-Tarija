import { useState, type ReactNode } from 'react';
import { Braces, Code2, LayoutDashboard, Loader2, MessageSquareText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { MetricasConsulta } from '@/components/MetricasConsulta';
import { MotorSwitch } from '@/components/MotorSwitch';
import { RequestView } from '@/components/RequestView';
import { VisorJson } from '@/components/VisorJson';
import { analizar, ApiError, NOMBRE_MOTOR, type ConMetricas, type Motor, type Preguntas } from '@/lib/api';
import { useMotor } from '@/lib/motor';

interface AnalizadorProps<T> {
  titulo: string;
  descripcion: string;
  /** Segmento de la ruta del backend: /api/<endpoint> */
  endpoint: string;
  placeholder: string;
  ejemplos: string[];
  /** Las preguntas del ejercicio con forma de SDK (solo para la vista "Ver request"; las reales están en el backend). */
  preguntas: Preguntas;
  renderResultado: (resultado: T, motor: Motor) => ReactNode;
}

/**
 * Dos paneles lado a lado (entrada | resultado) que caben en una sola pantalla.
 * Los 3 ejercicios lo comparten: texto -> POST al backend -> resultado + métricas.
 */
export function Analizador<T>({ titulo, descripcion, endpoint, placeholder, ejemplos, preguntas, renderResultado }: AnalizadorProps<T>) {
  const { motor, registrar } = useMotor();
  const [texto, setTexto] = useState('');
  const [verCodigo, setVerCodigo] = useState(false);
  const [verJson, setVerJson] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [respuesta, setRespuesta] = useState<(ConMetricas<T> & { motor: Motor }) | null>(null);
  const [error, setError] = useState<ApiError | Error | null>(null);

  async function enviar() {
    setCargando(true);
    setError(null);
    try {
      const r = await analizar<T>(endpoint, texto.trim(), motor);
      setRespuesta({ ...r, motor });
      registrar(titulo, r.metricas);
    } catch (e) {
      setRespuesta(null);
      setError(e instanceof Error ? e : new Error('Error inesperado'));
    } finally {
      setCargando(false);
    }
  }

  const pendiente = error instanceof ApiError && error.status === 501;

  return (
    <div className="grid h-full min-h-0 gap-4 lg:grid-cols-2">
      {/* Entrada */}
      <Card className="min-h-0 gap-4 py-5">
        <CardHeader className="px-6">
          <CardTitle className="text-4xl">{titulo}</CardTitle>
          <CardDescription className="text-sm">{descripcion}</CardDescription>
        </CardHeader>
        <CardContent className="flex min-h-0 flex-1 flex-col gap-4 px-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <MotorSwitch />
            <Button variant={verCodigo ? 'default' : 'outline'} size="sm" onClick={() => setVerCodigo((v) => !v)}>
              {verCodigo ? <MessageSquareText /> : <Code2 />} {verCodigo ? 'Ver mensaje' : 'Ver request'}
            </Button>
          </div>
          {/* Mismo espacio: el mensaje o la request que viajaría con ese mensaje */}
          {verCodigo ? (
            <RequestView preguntas={preguntas} state={texto.trim() || ejemplos[0]} />
          ) : (
            <Textarea
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder={placeholder}
              maxLength={2000}
              className="min-h-24 flex-1 resize-none"
            />
          )}
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-1 text-muted-foreground">Ejemplos</span>
            {ejemplos.map((ej, i) => (
              <Button key={i} variant={texto === ej ? 'default' : 'outline'} size="sm" onClick={() => setTexto(ej)}>
                {i + 1}
              </Button>
            ))}
            <Button className="ml-auto" onClick={enviar} disabled={cargando || !texto.trim()}>
              {cargando && <Loader2 className="animate-spin" />}
              Preguntar a {NOMBRE_MOTOR[motor]}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resultado */}
      <Card className="min-h-0 gap-4 py-5">
        <CardContent className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-muted-foreground">Resultado</p>
            {respuesta && (
              <Button variant={verJson ? 'default' : 'outline'} size="sm" onClick={() => setVerJson((v) => !v)}>
                {verJson ? <LayoutDashboard /> : <Braces />} {verJson ? 'Ver resultado' : 'Ver JSON'}
              </Button>
            )}
          </div>
          {error && (
            <div className="rounded-2xl border border-primary p-5">
              <p className="eyebrow text-primary">{pendiente ? 'Ejercicio pendiente' : 'Error'}</p>
              <p className="mt-2 text-base">{error.message}</p>
            </div>
          )}
          {respuesta && (
            <>
              {verJson ? (
                <VisorJson
                  motor={respuesta.motor}
                  subtitulo="respuesta del proveedor, sin transformar"
                  contenido={JSON.stringify(respuesta.respuesta, null, 2)}
                />
              ) : (
                renderResultado(respuesta.resultado, respuesta.motor)
              )}
              <MetricasConsulta m={respuesta.metricas} />
            </>
          )}
          {!respuesta && !error && (
            <div className="grid flex-1 place-items-center text-center">
              <p className="display max-w-xs text-3xl text-muted-foreground">
                Aquí aparece lo que <span className="text-primary">decide</span> tu código.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
