import { parseFiniteNumber } from '../../utils/toNumber'
import { GENRES } from '../../data/genresData'
import type { BookSearchParams } from '../../types/SearchParams'

type ParamKey = keyof BookSearchParams

/**
 * Normaliza texto para comparaciones tolerantes a mayúsculas y tildes.
 *
 * @param value Texto de entrada.
 * @returns Texto normalizado (trim, lowercase, sin diacríticos).
 */
const normalizeText = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const GENRE_QUERY_BY_LABEL: Record<string, string> = Object.fromEntries(
  GENRES.map((genre) => [normalizeText(genre.label), genre.query]),
)

/**
 * Convierte un género en lenguaje natural (ES) a su clave canónica de API.
 *
 * Si no existe mapeo conocido en el catálogo local, conserva el valor original
 * (trim) para no bloquear búsquedas libres.
 *
 * @param value Género introducido por usuario.
 * @returns Valor canónico esperado por Big Book API.
 */
const toCanonicalGenreQuery = (value: string): string => {
  return GENRE_QUERY_BY_LABEL[normalizeText(value)] ?? value.trim()
}

/**
 * Mapa de alias aceptados en chips -> claves oficiales de `BookSearchParams`.
 *
 * Permite sintaxis flexible para usuario final:
 * - ES/EN (`autor`, `author`, `género`, `genre`...)
 * - alias históricos (`min-año`, `max-año`).
 */
const KEY_ALIASES: Record<string, ParamKey> = {
  author: 'authors',
  authors: 'authors',
  autor: 'authors',
  autores: 'authors',
  genre: 'genres',
  genres: 'genres',
  genero: 'genres',
  generos: 'genres',
  'género': 'genres',
  'géneros': 'genres',
  'earliest-publish-year': 'earliestPublishYear',
  'latest-publish-year': 'latestPublishYear',
  'min-año': 'earliestPublishYear',
  'max-año': 'latestPublishYear',
  'min-rating': 'minRating',
  'max-rating': 'maxRating',
}

/**
 * Parsea chips de búsqueda (`clave: valor`) a parámetros tipados de dominio.
 *
 * Reglas:
 * - Ignora chips vacíos o mal formados.
 * - Agrega autores y géneros múltiples (coma-separados) en un único campo.
 * - Convierte numéricos (`año`, `rating`) mediante `parseFiniteNumber`.
 * - No lanza excepciones por entradas inválidas; simplemente descarta.
 *
 * @param chips Lista de chips visibles en la UI.
 * @returns Objeto `BookSearchParams` listo para mapear a API.
 */
export const parseChipsToSearchParams = (chips: string[]): BookSearchParams => {
  const params: BookSearchParams = {}
  const authors: string[] = []
  const genres: string[] = []

  chips.forEach((chip) => {
    const normalized = chip.trim()
    if (!normalized) return

    const separatorIndex = normalized.indexOf(':')
    if (separatorIndex <= 0) {
      return
    }

    const rawKey = normalized.slice(0, separatorIndex).trim().toLowerCase()
    const value = normalized.slice(separatorIndex + 1).trim()
    const key = KEY_ALIASES[rawKey]

    if (!key || !value) {
      return
    }

    switch (key) {
      case 'authors':
        authors.push(value)
        break
      case 'genres':
        value
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
          .forEach((item) => genres.push(toCanonicalGenreQuery(item)))
        break
      case 'earliestPublishYear':
        params.earliestPublishYear = parseFiniteNumber(value)
        break
      case 'latestPublishYear':
        params.latestPublishYear = parseFiniteNumber(value)
        break
      case 'minRating':
        params.minRating = parseFiniteNumber(value)
        break
      case 'maxRating':
        params.maxRating = parseFiniteNumber(value)
        break
      default:
        break
    }
  })

  // Parsea array de autores a string separado por comas, que es lo que espera la API
  if (authors.length > 0) {
    params.authors = authors.join(',')
  }

  // Parsea array de géneros a string separado por comas, que es lo que espera la API
  if (genres.length > 0) {
    params.genres = genres.join(',')
  }

  return params
}
