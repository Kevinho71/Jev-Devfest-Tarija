import { cn } from '@/lib/utils';
import { useMotor } from '@/lib/motor';

/** Switch Jev <-> LLM. Se aplica a los tres ejercicios. Jev = amarillo, LLM = lila (igual en las métricas). */
export function MotorSwitch() {
  const { motor, setMotor, estado } = useMotor();
  const esLlm = motor === 'llm';
  const sinClave = estado && !estado[motor].configurado;

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center gap-3">
        <span className="eyebrow mr-1 text-muted-foreground">Motor</span>
        <span className={cn('display text-2xl transition-opacity', esLlm && 'opacity-40')}>Jev</span>
        <button
          type="button"
          role="switch"
          aria-checked={esLlm}
          aria-label="Cambiar entre Jev y el LLM"
          onClick={() => setMotor(esLlm ? 'jev' : 'llm')}
          className="relative h-8 w-16 shrink-0 cursor-pointer rounded-full border border-input bg-background transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <span
            className={cn(
              'absolute top-0.5 left-0.5 size-6 rounded-full transition-all duration-300',
              esLlm ? 'translate-x-8 bg-lilac' : 'bg-primary',
            )}
          />
        </button>
        <span className={cn('display text-2xl transition-opacity', !esLlm && 'opacity-40')}>LLM</span>
        {estado && <span className="font-mono text-xs text-muted-foreground">{estado[motor].modelo}</span>}
      </div>
      {sinClave && (
        <p className="text-sm text-primary">
          Falta la clave de {motor === 'jev' ? 'Jev (TYPESAFE_API_KEY)' : 'el LLM (LLM_API_KEY)'} en backend/.env.
        </p>
      )}
    </div>
  );
}
