/**
 * Convierte un valor arbitrario a número finito.
 *
 * @param value Valor potencialmente numérico.
 * @returns Número válido o `undefined` si NaN/Infinity/no numérico.
 */
export const parseFiniteNumber = (value: unknown): number | undefined => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : undefined
}
