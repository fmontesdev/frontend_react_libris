import type { ApiBookSearchParams, BookSearchParams } from '../../types/SearchParams'

/**
 * Convierte parámetros de búsqueda de dominio al contrato de Big Book API.
 *
 * Reglas:
 * - Solo emite claves definidas (omitiendo `undefined`).
 * - Traduce nombres internos camelCase a claves kebab-case requeridas por API.
 *
 * @param params Parámetros de búsqueda en formato interno.
 * @returns Objeto compatible con query params del endpoint remoto.
 */
export const mapSearchParamsToApi = (params: BookSearchParams): ApiBookSearchParams => ({
  ...(params.earliestPublishYear !== undefined
    ? { 'earliest-publish-year': params.earliestPublishYear }
    : {}),
  ...(params.latestPublishYear !== undefined ? { 'latest-publish-year': params.latestPublishYear } : {}),
  ...(params.minRating !== undefined ? { 'min-rating': params.minRating } : {}),
  ...(params.maxRating !== undefined ? { 'max-rating': params.maxRating } : {}),
  ...(params.genres ? { genres: params.genres } : {}),
  ...(params.authors ? { authors: params.authors } : {}),
})
