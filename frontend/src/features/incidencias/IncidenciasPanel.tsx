import { Analizador } from '@/components/Analizador';
import { MetricBar } from '@/components/MetricBar';
import { Veredicto } from '@/components/Veredicto';
import { Badge } from '@/components/ui/badge';
import type { Preguntas } from '@/lib/api';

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

// Las mismas preguntas que usa backend/src/incidencias/incidencias.service.ts, en formato JSON, para la vista "Ver request".
const PREGUNTAS: Preguntas = {
  equipo: {
    type: 'choice',
    instructions: '¿Qué equipo debería resolver esta incidencia?',
    criteria: {
      backend: 'APIs, servidores, lógica de negocio.',
      frontend: 'Interfaz web o móvil, visualización.',
      infraestructura: 'Servidores caídos, redes, despliegues, bases de datos.',
      datos: 'Reportes, pipelines, calidad de datos.',
    },
  },
  severidad: {
    type: 'score',
    instructions: '¿Qué tan grave es la incidencia?',
    criteria: ['Cosmético, casi nadie lo nota', 'Afecta a algunos usuarios', 'Afecta a todos los usuarios'],
  },
  bloqueaProduccion: { type: 'noul', instructions: '¿La incidencia impide que producción funcione?' },
};

const TONO = { P1: 'yellow', P2: 'lilac', P3: 'mist', P4: 'mist' } as const;

export function IncidenciasPanel() {
  return (
    <Analizador<ResultadoIncidencia>
      titulo="Priorizador de incidencias."
      descripcion="Equipo responsable, severidad y si bloquea producción."
      endpoint="incidencias"
      placeholder="Describe la incidencia…"
      ejemplos={EJEMPLOS}
      preguntas={PREGUNTAS}
      renderResultado={(r) => (
        <>
          <Veredicto tono={TONO[r.prioridad]} etiqueta="Prioridad según tu código" titular={r.prioridad} detalle={r.accion} />
          <Badge variant="outline">equipo: {r.equipo}</Badge>
          <div className="space-y-3">
            <MetricBar label="Severidad" value={r.severidad} max={2} indicatorClassName="bg-lilac" />
            <MetricBar
              label="Bloquea prod."
              value={r.bloqueaProduccion}
              display={`${(r.bloqueaProduccion * 100).toFixed(0)}%`}
              indicatorClassName="bg-primary"
            />
          </div>
        </>
      )}
    />
  );
}
