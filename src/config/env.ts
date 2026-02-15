import { parseFiniteNumber } from '../utils/toNumber'

/**
 * Resolución centralizada de variables de entorno de runtime.
 *
 * Reglas:
 * - Aplica valores por defecto seguros para desarrollo local.
 * - Valida y sanea timeout numérico para evitar valores inválidos.
 */
const timeoutValue = parseFiniteNumber(import.meta.env.VITE_BIG_BOOK_API_TIMEOUT_MS)

/**
 * Configuración efectiva de entorno usada por infraestructura HTTP.
 */
export const env = {
  apiBaseUrl: import.meta.env.VITE_BIG_BOOK_API_BASE_URL ?? 'https://api.bigbookapi.com',
  apiKey: import.meta.env.VITE_BIG_BOOK_API_KEY ?? 'demo-key',
  apiTimeoutMs: timeoutValue && timeoutValue > 0 ? timeoutValue : 10000,
}
