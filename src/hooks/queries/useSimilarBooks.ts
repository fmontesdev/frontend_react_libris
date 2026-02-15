import { useQuery } from '@tanstack/react-query'
import { bookService } from '../../services/book/bookService'

/**
 * Hook de consulta para recomendaciones de libros similares.
 *
 * @param bookId ID del libro base o `null`.
 * @param number Máximo de recomendaciones a solicitar.
 * @returns Resultado de query con `similar_books` y estado asociado.
 */
export const useSimilarBooks = (bookId: string | null, number = 8) =>
  useQuery({
    queryKey: ['book-similar', bookId, number],
    enabled: Boolean(bookId),
    queryFn: ({ signal }) => bookService.getSimilarBooks(bookId as string, number, signal),
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
    retry: 1,
  })
