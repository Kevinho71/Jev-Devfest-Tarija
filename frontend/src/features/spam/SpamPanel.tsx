import { Analizador } from '@/components/Analizador';
import { MetricBar } from '@/components/MetricBar';
import { Badge } from '@/components/ui/badge';

// Debe coincidir con backend/src/spam/interfaces/resultado-spam.interface.ts
interface ResultadoSpam {
  probabilidad: number;
  bloqueado: boolean;
  umbral: number;
}

const EJEMPLOS = [
  '¡GANASTE un iPhone 15! Haz clic aquí y reclama tu premio antes de que expire: bit.ly/premio-ya',
  'Hola Sara, ¿confirmamos la reunión de mañana a las 10:00 para revisar el avance del proyecto?',
  'Su cuenta bancaria fue suspendida. Verifique sus datos urgentemente en el siguiente enlace.',
  'Te paso el link del repositorio para el taller del sábado.',
];

export function SpamPanel() {
  return (
    <Analizador<ResultadoSpam>
      titulo="Detector de spam"
      descripcion="Una pregunta Noul + una regla de umbral en tu código."
      endpoint="spam"
      placeholder="Pega un mensaje sospechoso…"
      ejemplos={EJEMPLOS}
      renderResultado={(r) => (
        <>
          <Badge variant={r.bloqueado ? 'destructive' : 'success'} className="text-base">
            {r.bloqueado ? '🚫 Bloqueado' : '✅ Permitido'}
          </Badge>
          <MetricBar
            label="P(spam) según Jev"
            value={r.probabilidad}
            display={`${(r.probabilidad * 100).toFixed(1)}%`}
            threshold={r.umbral}
            indicatorClassName={r.bloqueado ? 'bg-destructive' : 'bg-success'}
          />
          <p className="text-sm text-muted-foreground">
            Umbral de tu regla: {r.umbral} (marca amarilla). Jev da la probabilidad; la decisión la toma tu código.
          </p>
        </>
      )}
    />
  );
}
