import { describe, expect, it } from 'vitest'
import { mapBookDetailResponse, mapSearchBooksResponse } from '../services/book/bookMappers'

/**
 * Suite de pruebas de mapeadores de libros
 *
 * Objetivo:
 * - Verificar que los datos crudos de la API se transforman al formato interno esperado
 * - Confirmar que campos opcionales (como description) se manejan sin romper la app
 */
describe('bookMappers', () => {
  /**
   * Listado de búsqueda con toda la estructura y campos clave presentes
   *
   * Validamos que:
   * - mapSearchBooksResponse asigna correctamente. Conserva la estructura anidada de books
   * - Los campos principales (id, title, image, authors, genres, rating) se mapean correctamente
   */
  it('Mapea listado de búsqueda de libros', () => {
    // Arrange: simulamos payload de búsqueda de la API
    const rows = mapSearchBooksResponse({
      available: 1,
      number: 1,
      offset: 0,
      books: [
        [
          {
            id: 10,
            title: 'The Hobbit',
            image: 'https://books.example.com/the-hobbit.jpg',
            authors: [{ id: 1, name: 'J. R. R. Tolkien' }],
            genres: ['fiction'],
            rating: { average: 0.9 },
          },
        ],
      ],
    })

    // Assert: comprobamos estructura y contenido mapeado
    expect(rows.books).toHaveLength(1)
    expect(rows.books[0][0]).toEqual({
      id: 10,
      title: 'The Hobbit',
      image: 'https://books.example.com/the-hobbit.jpg',
      authors: [{ id: 1, name: 'J. R. R. Tolkien' }],
      genres: ['fiction'],
      rating: { average: 0.9 },
    })
  })

  /**
   * Detalle de libro con todos los campos clave presentes
   *
   * Validamos que mapBookDetailResponse asigna correctamente
   * campos de detalle usados en la UI (título, fecha, descripción...)
   */
  it('mapea detalle desde payload plano', () => {
    // Arrange + Act: ejecutamos mapper sobre un detalle completo
    const row = mapBookDetailResponse({
      id: 12,
      title: 'Neuromancer',
      image: 'https://books.example.com/neuromancer.jpg',
      identifiers: {
        open_library_id: 'OL123W',
        isbn_10: '1234567890',
        isbn_13: '1234567890123',
      },
      authors: [{ id: 2, name: 'William Gibson' }],
      publish_date: 1984,
      number_of_pages: 320,
      description: 'Cyberpunk novel',
      rating: { average: 0.88 },
    })

    // Assert: verificamos valores relevantes para renderizado
    expect(row.title).toBe('Neuromancer')
    expect(row.publish_date).toBe(1984)
    expect(row.description).toBe('Cyberpunk novel')
  })
})
