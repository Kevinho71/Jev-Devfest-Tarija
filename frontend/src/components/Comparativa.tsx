import { Button } from '@/components/ui/button';
import { formatearCosto, formatearLatencia, NOMBRE_MOTOR, type Motor } from '@/lib/api';
import { useMotor, type Registro } from '@/lib/motor';
import { cn } from '@/lib/utils';

function resumen(rs: Registro[]) {
  if (rs.length === 0) return null;
  const conCosto = rs.filter((r) => r.costoUsd !== null);
  return {
    n: rs.length,
    latencia: Math.round(rs.reduce((s, r) => s + r.latenciaMs, 0) / rs.length),
    costo: conCosto.length ? conCosto.reduce((s, r) => s + (r.costoUsd ?? 0), 0) / conCosto.length : null,
  };
}

/** Franja inferior: promedios de TUS consultas de esta sesión, Jev frente al LLM. Siempre ocupa el mismo alto. */
export function Comparativa() {
  const { registros, limpiar } = useMotor();
  const filas = (['jev', 'llm'] as Motor[]).map((m) => ({ m, r: resumen(registros.filter((x) => x.motor === m)) }));
  const jev = filas[0].r;
  const llm = filas[1].r;

  return (
    <footer className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-border px-5 py-3 sm:px-8">
      <span className="eyebrow text-muted-foreground">Esta sesión</span>

      {registros.length === 0 ? (
        <p className="text-sm text-muted-foreground">Haz la misma consulta con cada motor para compararlos.</p>
      ) : (
        <>
          {filas.map(({ m, r }) => (
            <div key={m} className="flex items-center gap-2.5">
              <span className={cn('size-3 rounded-full', m === 'jev' ? 'bg-primary' : 'bg-lilac')} />
              <span className="display text-xl">{NOMBRE_MOTOR[m]}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {r
                  ? `${r.n} ${r.n === 1 ? 'consulta' : 'consultas'} · ${formatearLatencia(r.latencia)} · ${formatearCosto(r.costo)}`
                  : 'sin consultas'}
              </span>
            </div>
          ))}
          {jev && llm && (
            <p className="text-sm">
              Jev:{' '}
              <strong className="text-primary">
                {jev.latencia < llm.latencia
                  ? `${(llm.latencia / jev.latencia).toFixed(1)}x más rápido`
                  : `${(jev.latencia / llm.latencia).toFixed(1)}x más lento`}
              </strong>
              {jev.costo !== null && llm.costo !== null && jev.costo > 0 && (
                <>
                  {' · '}
                  <strong className="text-lilac">
                    {llm.costo > jev.costo ? `${(llm.costo / jev.costo).toFixed(1)}x más barato` : `${(jev.costo / llm.costo).toFixed(1)}x más caro`}
                  </strong>
                </>
              )}
            </p>
          )}
          <Button variant="outline" size="sm" className="ml-auto" onClick={limpiar}>
            Borrar historial
          </Button>
        </>
      )}
    </footer>
  );
}
