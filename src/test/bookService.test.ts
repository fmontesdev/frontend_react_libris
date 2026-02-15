import { describe, expect, it } from 'vitest'
import { bookService } from '../services/book/bookService'

/**
 * Suite de pruebas del servicio de libros
 *
 * Objetivo:
 * - Comprobar integración del servicio con la capa HTTP mockeada (MSW)
 * - Verificar que las respuestas se mapean bien
 */
describe('bookService', () => {
  /**
   * Búsqueda por parámetros
   *
   * Esperamos que:
   * - El servicio recupere resultados del endpoint de búsqueda
   * - El resultado esté ya mapeado al modelo interno consumido por la UI
   */
  it('Obtiene listado con API key y mapea entidades', async () => {
    // Arrange + Act: ejecutamos búsqueda con filtros y paginación
    const data = await bookService.searchBooksByParams(
      { authors: 'Frank Herbert' },
      { number: 15, offset: 0 },
    )

    // Assert: validamos contenido principal del primer resultado
    expect(data.books).toHaveLength(1)
    expect(data.books[0][0].title).toBe('Dune')
    expect(data.books[0][0].authors[0]).toEqual({ id: 10, name: 'Frank Herbert' })
  })

  /**
   * Libros similares
   *
   * Esperamos que el endpoint de similares responda correctamente
   * y que el servicio entregue la colección en el formato esperado
   */
  it('Obtiene libros similares para un id', async () => {
    // Arrange + Act
    const rows = await bookService.getSimilarBooks('1')

    // Assert
    expect(rows.similar_books).toHaveLength(1)
    expect(rows.similar_books[0].title).toBe('Children of Dune')
  })
})
