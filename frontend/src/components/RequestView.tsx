import { useEffect, useState } from 'react';
import { VisorJson } from '@/components/VisorJson';
import { obtenerVistaPrevia, type Preguntas, type VistaPrevia } from '@/lib/api';
import { useMotor } from '@/lib/motor';

/** JSON legible: los saltos de línea de los textos largos (el prompt del LLM) se muestran como líneas reales. */
function paraMostrar(body: unknown): string {
  return JSON.stringify(body, null, 2).replace(/\\n/g, '\n        ');
}

/**
 * Ocupa el mismo espacio que el cuadro de texto del mensaje y muestra los parámetros que viajan
 * en la petición con ESE mensaje: cambia con el ejemplo elegido, con lo que escribas y con el motor.
 */
export function RequestView({ preguntas, state }: { preguntas: Preguntas; state: string }) {
  const { motor } = useMotor();
  const [datos, setDatos] = useState<VistaPrevia | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Pide al backend la petición exacta; con una pequeña espera para no llamar en cada tecla.
  useEffect(() => {
    let vigente = true;
    const t = setTimeout(() => {
      obtenerVistaPrevia(state, preguntas)
        .then((d) => {
          if (!vigente) return;
          setDatos(d);
          setError(null);
        })
        .catch((e) => vigente && setError(e instanceof Error ? e.message : 'No se pudo generar la vista previa'));
    }, 250);
    return () => {
      vigente = false;
      clearTimeout(t);
    };
  }, [state, preguntas]);

  const peticion = datos?.[motor];
  return (
    <VisorJson
      motor={motor}
      subtitulo={peticion ? `${peticion.metodo} ${peticion.url}` : undefined}
      contenido={peticion ? paraMostrar(peticion.body) : undefined}
      copiable={peticion ? JSON.stringify(peticion.body, null, 2) : undefined}
      error={error}
    />
  );
}
