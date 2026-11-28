import { Analizador } from '@/components/Analizador';
import { MetricBar } from '@/components/MetricBar';
import { Veredicto } from '@/components/Veredicto';
import { Badge } from '@/components/ui/badge';
import type { Preguntas } from '@/lib/api';

// Debe coincidir con backend/src/triaje/interfaces/resultado-triaje.interface.ts
interface ResultadoTriaje {
  categoria: string;
  confianza: number;
  urgencia: number;
  molestia: number;
  destino: string;
  prioridad: 'alta' | 'media' | 'baja';
}

const EJEMPLOS = [
  'Me cobraron dos veces la suscripción este mes. Necesito el reembolso, por favor.',
  '¡¡LLEVO 3 DÍAS SIN PODER ENTRAR Y NADIE ME RESPONDE!! Es INACEPTABLE, mañana tengo una presentación.',
  'Hola, quisiera saber los precios del plan empresarial para 50 personas.',
  'La app se cierra sola cuando intento subir una foto. Cuando puedan, gracias.',
];

// Las mismas preguntas que usa backend/src/triaje/triaje.service.ts, en formato JSON, para la vista "Ver request".
const PREGUNTAS: Preguntas = {
  categoria: {
    type: 'choice',
    instructions: '¿De qué trata el mensaje del cliente?',
    criteria: {
      facturacion: 'Cobros, facturas, reembolsos o pagos.',
      soporte_tecnico: 'Algo no funciona, errores, fallas del producto.',
      ventas: 'Quiere comprar, precios, planes o demostraciones.',
      otro: 'Cualquier otro tema.',
    },
  },
  urgencia: { type: 'score', instructions: '¿Qué tan urgente es el mensaje?', criteria: ['Puede esperar', 'Esta semana', 'Hoy mismo'] },
  molestia: { type: 'score', instructions: '¿Qué tan molesto está el cliente?', criteria: ['Tranquilo', 'Preocupado', 'Muy enojado'] },
};

const TONO_PRIORIDAD = { alta: 'yellow', media: 'lilac', baja: 'mist' } as const;

export function TriajePanel() {
  return (
    <Analizador<ResultadoTriaje>
      titulo="Triaje de mensajes."
      descripcion="Tres preguntas en una sola llamada: categoría, urgencia y molestia."
      endpoint="triaje"
      placeholder="Pega el mensaje de un cliente…"
      ejemplos={EJEMPLOS}
      preguntas={PREGUNTAS}
      renderResultado={(r) => (
        <>
          <Veredicto tono={TONO_PRIORIDAD[r.prioridad]} etiqueta={`Prioridad ${r.prioridad} · enviar a`} titular={r.destino} />
          <Badge variant="outline">categoría: {r.categoria}</Badge>
          <div className="space-y-3">
            <MetricBar label="Confianza" value={r.confianza} display={`${(r.confianza * 100).toFixed(0)}%`} />
            <MetricBar label="Urgencia" value={r.urgencia} max={2} indicatorClassName="bg-lilac" />
            <MetricBar label="Molestia" value={r.molestia} max={2} indicatorClassName="bg-mist" />
          </div>
        </>
      )}
    />
  );
}
