export type Categoria = 'facturacion' | 'soporte_tecnico' | 'ventas' | 'otro';

export type Destino =
  | 'Equipo de Facturación'
  | 'Soporte Técnico'
  | 'Ventas'
  | 'Atención general'
  | 'Gerencia (escalado)';

export interface ResultadoTriaje {
  categoria: Categoria;
  /** Confianza de Jev en la categoría (0 a 1). */
  confianza: number;
  /** 0 = puede esperar ... 2 = hoy mismo. */
  urgencia: number;
  /** 0 = tranquilo ... 2 = muy enojado. */
  molestia: number;
  destino: Destino;
  prioridad: 'alta' | 'media' | 'baja';
}
