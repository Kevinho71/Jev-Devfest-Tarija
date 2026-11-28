export interface ResultadoSpam {
  /** P(spam) entregada por Jev (0 a 1). */
  probabilidad: number;
  /** Decisión tomada por TU código. */
  bloqueado: boolean;
  umbral: number;
}
