import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface MetricBarProps {
  label: string;
  value: number;
  /** Valor máximo de la escala (1 para probabilidades, 2 para scores de 3 niveles). */
  max?: number;
  /** Texto a la derecha; por defecto, el valor con 2 decimales. */
  display?: string;
  /** Marca vertical opcional (p. ej. el umbral de la regla). */
  threshold?: number;
  indicatorClassName?: string;
}

export function MetricBar({ label, value, max = 1, display, threshold, indicatorClassName }: MetricBarProps) {
  const pct = (n: number) => Math.min(100, Math.max(0, (n / max) * 100));
  return (
    <div className="grid grid-cols-[minmax(7rem,10rem)_1fr_4.5rem] items-center gap-4">
      <span className="eyebrow text-muted-foreground">{label}</span>
      <div className="relative">
        <Progress value={pct(value)} indicatorClassName={cn(indicatorClassName)} />
        {threshold !== undefined && (
          <span
            className="absolute -top-1.5 h-6 w-0.5 rounded bg-foreground"
            style={{ left: `${pct(threshold)}%` }}
            title={`Umbral ${threshold}`}
          />
        )}
      </div>
      <span className="text-right font-mono text-sm tabular-nums">{display ?? value.toFixed(2)}</span>
    </div>
  );
}
