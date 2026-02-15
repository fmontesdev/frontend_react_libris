/**
 * Parámetros de búsqueda en formato de dominio interno.
 */
export interface BookSearchParams {
  earliestPublishYear?: number
  latestPublishYear?: number
  minRating?: number
  maxRating?: number
  genres?: string
  authors?: string
}

/**
 * Parámetros de búsqueda en contrato externo de Big Book API.
 */
export interface ApiBookSearchParams {
  'earliest-publish-year'?: number
  'latest-publish-year'?: number
  'min-rating'?: number
  'max-rating'?: number
  genres?: string
  authors?: string
}
