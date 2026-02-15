import { useQuery } from '@tanstack/react-query'
import { bookService } from '../../services/book/bookService'
import { mapSearchParamsToApi } from '../../services/searchParams/searchParamsMapper'
import type { BookSearchParams } from '../../types/SearchParams'

/** Parámetros de entrada del hook de búsqueda con paginación. */
type UseSearchBooksParams = {
  params: BookSearchParams
  pagination: {
    number: number
    offset: number
  }
}

/**
 * Hook de consulta para búsqueda de libros.
 *
 * Características:
 * - Usa parámetros de dominio para ejecutar la búsqueda.
 * - Incluye filtros y paginación en `queryKey` para cacheado correcto.
 * - Hereda estrategia de reintento/caducidad específica de listado.
 *
 * @param input Objeto de entrada del hook.
 * @param input.params Filtros de búsqueda en formato interno.
 * @param input.pagination Paginación activa (número por página y offset).
 * @returns Resultado de `useQuery` con estado/data/error.
 */
export const useSearchBooks = ({ params, pagination }: UseSearchBooksParams) => {
  const apiParams = mapSearchParamsToApi(params)

  return useQuery({
    queryKey: ['books-search', apiParams, pagination],
    queryFn: ({ signal }) => bookService.searchBooksByParams(params, pagination, signal),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    retry: 1,
  })
}
