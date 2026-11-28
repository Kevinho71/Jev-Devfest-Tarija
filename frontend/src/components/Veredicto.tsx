import { cn } from '@/lib/utils';

const TONOS = {
  yellow: 'bg-primary',
  lilac: 'bg-lilac',
  mist: 'bg-mist',
} as const;

interface VeredictoProps {
  tono: keyof typeof TONOS;
  /** Etiqueta pequeña sobre el titular. */
  etiqueta: string;
  titular: string;
  detalle?: string;
}

/** La decisión que toma TU código, en un bloque de color sólido. */
export function Veredicto({ tono, etiqueta, titular, detalle }: VeredictoProps) {
  return (
    <div className={cn('rounded-2xl px-5 py-4 text-primary-foreground', TONOS[tono])}>
      <p className="eyebrow opacity-70">{etiqueta}</p>
      <p className="display mt-1 text-4xl">{titular}</p>
      {detalle && <p className="mt-1 text-sm leading-snug font-medium opacity-80">{detalle}</p>}
    </div>
  );
}
