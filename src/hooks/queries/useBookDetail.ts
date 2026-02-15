import { useQuery } from '@tanstack/react-query'
import { bookService } from '../../services/book/bookService'

/**
 * Hook de consulta para detalle de libro.
 *
 * @param bookId ID del libro o `null` si no está disponible.
 * @returns Estado y datos del detalle bajo clave de caché por `bookId`.
 *
 * Nota:
 * - Se desactiva automáticamente (`enabled=false`) cuando `bookId` es null.
 */
export const useBookDetail = (bookId: string | null) => {
  return useQuery({
    queryKey: ['book-detail', bookId],
    enabled: Boolean(bookId),
    queryFn: ({ signal }) => bookService.getBookById(bookId as string, signal),
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
    retry: 1,
  })
}
