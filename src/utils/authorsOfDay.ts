const AUTHOR_ALPHABET = 'abcdefghijklmnñopqrstuvwxyz'.split('')

/**
 * Genera una clave numérica estable por día en UTC.
 *
 * @param date Fecha base.
 * @returns Entero con formato `yyyymmdd`.
 */
const getDayKey = (date: Date): number => {
  const day = date.getUTCDate()
  const month = date.getUTCMonth() + 1
  const year = date.getUTCFullYear()

  return year * 10000 + month * 100 + day
}

/**
 * Calcula una semilla diaria de búsqueda de autores.
 *
 * Estrategia:
 * - Determinística por fecha UTC.
 * - Reparte uniformemente sobre un alfabeto fijo.
 *
 * @param date Fecha opcional (útil para tests).
 * @returns Letra diaria para consulta de autores.
 */
export const getDailyAuthorSearchTerm = (date = new Date()): string => {
  const dayKey = getDayKey(date)
  const index = dayKey % AUTHOR_ALPHABET.length

  return AUTHOR_ALPHABET[index]
}
