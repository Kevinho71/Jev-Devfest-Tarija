import { Analizador } from '@/components/Analizador';
import { MetricBar } from '@/components/MetricBar';
import { Badge } from '@/components/ui/badge';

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

const VARIANTE_PRIORIDAD = { alta: 'destructive', media: 'warning', baja: 'success' } as const;

export function TriajePanel() {
  return (
    <Analizador<ResultadoTriaje>
      titulo="Triaje de mensajes de clientes"
      descripcion="Tres preguntas en una sola llamada: categoría, urgencia y molestia."
      endpoint="triaje"
      placeholder="Pega el mensaje de un cliente…"
      ejemplos={EJEMPLOS}
      renderResultado={(r) => (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={r.destino.startsWith('Gerencia') ? 'destructive' : 'default'} className="text-base">
              ➡️ {r.destino}
            </Badge>
            <Badge variant={VARIANTE_PRIORIDAD[r.prioridad]}>Prioridad {r.prioridad}</Badge>
            <Badge variant="outline">{r.categoria}</Badge>
          </div>
          <MetricBar label="Confianza categoría" value={r.confianza} display={`${(r.confianza * 100).toFixed(0)}%`} />
          <MetricBar label="Urgencia" value={r.urgencia} max={2} indicatorClassName="bg-warning" />
          <MetricBar label="Molestia" value={r.molestia} max={2} indicatorClassName="bg-destructive" />
        </>
      )}
    />
  );
}
