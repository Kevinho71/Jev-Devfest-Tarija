import { formatearCosto, formatearLatencia, NOMBRE_MOTOR, type Metricas } from '@/lib/api';
import { cn } from '@/lib/utils';

function Loseta({ etiqueta, valor, className }: { etiqueta: string; valor: string; className: string }) {
  return (
    <div className={cn('rounded-xl px-3 py-3 text-primary-foreground', className)}>
      <p className="display text-2xl">{valor}</p>
      <p className="mt-1 text-xs leading-tight font-medium opacity-75">{etiqueta}</p>
    </div>
  );
}

/** Latencia, costo y tokens de la consulta que acaba de hacer el estudiante. */
export function MetricasConsulta({ m }: { m: Metricas }) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        <span className={cn('eyebrow rounded-full px-3 py-1 text-primary-foreground', m.motor === 'jev' ? 'bg-primary' : 'bg-lilac')}>
          {NOMBRE_MOTOR[m.motor]}
        </span>
        <span className="font-mono text-xs text-muted-foreground">{m.modelo}</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5 xl:grid-cols-4">
        <Loseta etiqueta="latencia" valor={formatearLatencia(m.latenciaMs)} className="bg-lilac" />
        <Loseta etiqueta="costo de la consulta" valor={formatearCosto(m.costoUsd)} className="bg-primary" />
        <Loseta etiqueta="tokens de entrada" valor={m.tokensEntrada?.toString() ?? '—'} className="bg-mist" />
        <Loseta etiqueta="tokens de salida" valor={m.tokensSalida?.toString() ?? '—'} className="bg-mist" />
      </div>
    </div>
  );
}
