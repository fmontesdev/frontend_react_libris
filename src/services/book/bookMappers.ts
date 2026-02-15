import {
  authorsResponseSchema,
  bookSchema,
  searchBooksResponseSchema,
  similarBooksResponseSchema,
} from '../../schemas/book.schema'
import type {
  AuthorsResponse,
  Book,
  SearchBooksResponse,
  SimilarBooksResponse,
} from '../../types/Book'

/**
 * Valida y mapea la respuesta cruda de detalle de libro al modelo de dominio `Book`.
 *
 * @param json Payload sin tipar recibido desde la API.
 * @returns Entidad `Book` validada por esquema.
 * @throws Error de validación si el payload no cumple `bookSchema`.
 */
export const mapBookDetailResponse = (json: unknown): Book => bookSchema.parse(json)

/**
 * Valida y mapea la respuesta cruda de búsqueda paginada de libros.
 *
 * @param json Payload sin tipar de `/search-books`.
 * @returns Respuesta de listado (`SearchBooksResponse`) validada.
 * @throws Error de validación si la estructura no coincide con el esquema.
 */
export const mapSearchBooksResponse = (json: unknown): SearchBooksResponse =>
  searchBooksResponseSchema.parse(json)

/**
 * Valida y mapea la respuesta de recomendaciones de libros similares.
 *
 * @param json Payload de `/:id/similar`.
 * @returns Colección tipada de similares (`SimilarBooksResponse`).
 */
export const mapSimilarBooksResponse = (json: unknown): SimilarBooksResponse =>
  similarBooksResponseSchema.parse(json)

/**
 * Valida y mapea la respuesta de búsqueda de autores.
 *
 * @param json Payload sin tipar de `/search-authors`.
 * @returns Resultado tipado de autores (`AuthorsResponse`).
 */
export const mapAuthorsResponse = (json: unknown): AuthorsResponse => authorsResponseSchema.parse(json)
