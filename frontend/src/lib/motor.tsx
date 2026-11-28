import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { obtenerMotores, type EstadoMotores, type Metricas, type Motor } from '@/lib/api';

export interface Registro extends Metricas {
  id: number;
  ejercicio: string;
}

interface MotorContexto {
  motor: Motor;
  setMotor: (m: Motor) => void;
  estado: EstadoMotores | null;
  registros: Registro[];
  registrar: (ejercicio: string, m: Metricas) => void;
  limpiar: () => void;
}

const Contexto = createContext<MotorContexto | null>(null);

/** Guarda el motor elegido en el switch (compartido por los 3 ejercicios) y el historial de consultas. */
export function MotorProvider({ children }: { children: ReactNode }) {
  const [motor, setMotor] = useState<Motor>('jev');
  const [estado, setEstado] = useState<EstadoMotores | null>(null);
  const [registros, setRegistros] = useState<Registro[]>([]);

  useEffect(() => {
    obtenerMotores()
      .then((e) => {
        setEstado(e);
        // Si solo hay clave del LLM, arranca con el LLM seleccionado.
        if (!e.jev.configurado && e.llm.configurado) setMotor('llm');
      })
      .catch(() => setEstado(null));
  }, []);

  const registrar = useCallback((ejercicio: string, m: Metricas) => {
    setRegistros((prev) => [...prev, { ...m, ejercicio, id: prev.length + 1 }]);
  }, []);
  const limpiar = useCallback(() => setRegistros([]), []);

  const valor = useMemo(
    () => ({ motor, setMotor, estado, registros, registrar, limpiar }),
    [motor, estado, registros, registrar, limpiar],
  );
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useMotor(): MotorContexto {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error('useMotor debe usarse dentro de <MotorProvider>');
  return ctx;
}
