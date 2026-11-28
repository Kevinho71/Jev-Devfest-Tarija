import { Analizador } from '@/components/Analizador';
import { MetricBar } from '@/components/MetricBar';
import { Badge } from '@/components/ui/badge';

// Debe coincidir con backend/src/incidencias/interfaces/resultado-incidencia.interface.ts
interface ResultadoIncidencia {
  equipo: string;
  severidad: number;
  bloqueaProduccion: number;
  prioridad: 'P1' | 'P2' | 'P3' | 'P4';
  accion: string;
}

const EJEMPLOS = [
  'El servidor de la base de datos principal está caído, nadie puede iniciar sesión ni comprar.',
  "El botón 'Guardar' del perfil se ve gris en lugar de azul en Safari.",
  'El reporte mensual de ventas muestra cifras duplicadas desde el último pipeline.',
  'La API de pagos responde con error 500 para algunos usuarios en horas pico.',
];

const VARIANTE = { P1: 'destructive', P2: 'warning', P3: 'default', P4: 'success' } as const;

export function IncidenciasPanel() {
  return (
    <Analizador<ResultadoIncidencia>
      titulo="Priorizador de incidencias"
      descripcion="Equipo responsable, severidad y bloqueo de producción."
      endpoint="incidencias"
      placeholder="Describe la incidencia…"
      ejemplos={EJEMPLOS}
      renderResultado={(r) => (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={VARIANTE[r.prioridad]} className="text-base">
              {r.prioridad} · {r.accion}
            </Badge>
            <Badge variant="outline">Equipo: {r.equipo}</Badge>
          </div>
          <MetricBar label="Severidad" value={r.severidad} max={2} indicatorClassName="bg-warning" />
          <MetricBar
            label="Bloquea producción"
            value={r.bloqueaProduccion}
            display={`${(r.bloqueaProduccion * 100).toFixed(0)}%`}
            indicatorClassName="bg-destructive"
          />
        </>
      )}
    />
  );
}
