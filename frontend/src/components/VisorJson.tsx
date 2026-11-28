import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NOMBRE_MOTOR, type Motor } from '@/lib/api';
import { cn } from '@/lib/utils';

interface VisorJsonProps {
  motor: Motor;
  /** Línea junto a la etiqueta del motor (p. ej. "POST https://..." o el modelo). */
  subtitulo?: string;
  /** Texto a mostrar; si es undefined se muestra "Generando…". */
  contenido?: string;
  /** Texto que copia el botón (por defecto, el contenido). */
  copiable?: string;
  error?: string | null;
  className?: string;
}

/** Caja con cabecera (motor + botón Copiar) y un bloque de JSON con scroll. La usan la request y la respuesta. */
export function VisorJson({ motor, subtitulo, contenido, copiable, error, className }: VisorJsonProps) {
  const [copiado, setCopiado] = useState(false);
  useEffect(() => setCopiado(false), [contenido]);

  async function copiar() {
    await navigator.clipboard.writeText(copiable ?? contenido ?? '');
    setCopiado(true);
  }

  return (
    <div className={cn('flex min-h-24 flex-1 flex-col overflow-hidden rounded-2xl border border-input bg-background', className)}>
      <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-2">
        <span className={cn('eyebrow rounded-full px-3 py-1 text-primary-foreground', motor === 'jev' ? 'bg-primary' : 'bg-lilac')}>
          {NOMBRE_MOTOR[motor]}
        </span>
        {subtitulo && (
          <span className="min-w-0 truncate font-mono text-xs text-muted-foreground" title={subtitulo}>
            {subtitulo}
          </span>
        )}
        <Button variant="ghost" size="sm" className="ml-auto" onClick={copiar} disabled={contenido === undefined}>
          {copiado ? <Check /> : <Copy />} {copiado ? 'Copiado' : 'Copiar'}
        </Button>
      </div>
      {error ? (
        <p className="p-4 text-sm text-primary">{error}</p>
      ) : (
        <pre className="min-h-0 flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed">
          <code>{contenido ?? 'Generando…'}</code>
        </pre>
      )}
    </div>
  );
}
