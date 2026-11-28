import { Analizador } from '@/components/Analizador';
import { MetricBar } from '@/components/MetricBar';
import { Veredicto } from '@/components/Veredicto';
import { NOMBRE_MOTOR, type Preguntas } from '@/lib/api';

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

// Las mismas preguntas que usa backend/src/spam/spam.service.ts, en formato JSON, para la vista "Ver request".
const PREGUNTAS: Preguntas = {
  esSpam: { type: 'noul', instructions: '¿Este mensaje es spam, publicidad no deseada o un intento de estafa?' },
};

export function SpamPanel() {
  return (
    <Analizador<ResultadoSpam>
      titulo="Detector de spam."
      descripcion="Una pregunta Noul y una regla de umbral en tu código."
      endpoint="spam"
      placeholder="Pega un mensaje sospechoso…"
      ejemplos={EJEMPLOS}
      preguntas={PREGUNTAS}
      renderResultado={(r, motor) => (
        <>
          <Veredicto
            tono={r.bloqueado ? 'yellow' : 'mist'}
            etiqueta="Decisión de tu código"
            titular={r.bloqueado ? 'Bloqueado' : 'Permitido'}
            detalle={`Umbral de tu regla: ${r.umbral}. ${NOMBRE_MOTOR[motor]} da la probabilidad; la decisión la toma tu código.`}
          />
          <MetricBar
            label={`P(spam) · ${NOMBRE_MOTOR[motor]}`}
            value={r.probabilidad}
            display={`${(r.probabilidad * 100).toFixed(1)}%`}
            threshold={r.umbral}
            indicatorClassName={r.bloqueado ? 'bg-primary' : 'bg-mist'}
          />
        </>
      )}
    />
  );
}
