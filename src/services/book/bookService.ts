import { apiService } from '../apiService'
import {
  mapAuthorsResponse,
  mapBookDetailResponse,
  mapSearchBooksResponse,
  mapSimilarBooksResponse,
} from './bookMappers'
import { mapSearchParamsToApi } from '../searchParams/searchParamsMapper'
import type { Book } from '../../types/Book'
import type { BookSearchParams } from '../../types/SearchParams'
import type { AuthorsResponse, SearchBooksResponse, SimilarBooksResponse } from '../../types/Book'

/**
 * Fachada de acceso a Big Book API para el dominio de libros.
 *
 * Responsabilidades:
 * - Invocar endpoints remotos mediante `apiService`.
 * - Traducir la respuesta externa al modelo interno mediante mappers.
 * - Exponer una API estable y tipada para la capa de hooks/UI.
 */
export const bookService = {
  /**
   * Recupera el detalle completo de un libro por identificador.
   *
   * @param bookId Identificador único del libro en Big Book API.
   * @param signal Señal opcional para cancelación (AbortController).
   * @returns Libro validado y normalizado al tipo `Book`.
   */
  async getBookById(bookId: string, signal?: AbortSignal): Promise<Book> {
    const data = await apiService.get<unknown>(`/${bookId}`, { signal })
    return mapBookDetailResponse(data)
  },

  /**
   * Ejecuta una búsqueda de libros con filtros y paginación.
   *
   * Flujo:
   * 1) Convierte parámetros de dominio al formato de API.
   * 2) Añade parámetros de paginación (`number`, `offset`).
   * 3) Mapea la respuesta al contrato interno de listado.
   *
   * @param params Filtros de búsqueda en formato de dominio.
   * @param pagination Paginación de consulta (tamaño y desplazamiento).
   * @param signal Señal opcional para cancelación de request.
   * @returns Respuesta de búsqueda validada (`SearchBooksResponse`).
   */
  async searchBooksByParams(
    params: BookSearchParams,
    pagination: { number: number; offset: number },
    signal?: AbortSignal,
  ): Promise<SearchBooksResponse> {
    const data = await apiService.get<unknown>('/search-books', {
      params: {
        ...mapSearchParamsToApi(params),
        number: pagination.number,
        offset: pagination.offset,
      },
      signal,
    })

    return mapSearchBooksResponse(data)
  },

  /**
   * Busca autores por nombre.
   *
   * Notas de implementación:
   * - Normaliza entrada para evitar espacios residuales.
   * - Si no se recibe nombre, consulta con cadena vacía (comportamiento API).
   *
   * @param name Texto libre de búsqueda de autor.
   * @param number Tamaño de página solicitado a la API.
   * @param offset Desplazamiento para paginación.
   * @param signal Señal opcional para cancelar la petición.
   * @returns Colección de autores mapeada (`AuthorsResponse`).
   */
  async searchAuthors(name?: string, number = 100, offset = 0, signal?: AbortSignal): Promise<AuthorsResponse> {
    const normalizedName = name?.trim() || ''

    const data = await apiService.get<unknown>('/search-authors', {
      params: { name: normalizedName, number, offset },
      signal,
    })

    return mapAuthorsResponse(data)
  },

  /**
   * Obtiene recomendaciones de libros similares a partir de un libro base.
   *
   * @param bookId Identificador del libro semilla.
   * @param number Número máximo de recomendaciones.
   * @param signal Señal opcional para cancelación.
   * @returns Respuesta tipada de libros similares.
   */
  async getSimilarBooks(bookId: string, number = 8, signal?: AbortSignal): Promise<SimilarBooksResponse> {
    const data = await apiService.get<unknown>(`/${bookId}/similar`, {
      params: { number },
      signal,
    })

    return mapSimilarBooksResponse(data)
  },
}
