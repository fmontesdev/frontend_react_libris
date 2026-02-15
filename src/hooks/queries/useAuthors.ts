import { useQuery } from '@tanstack/react-query'
import { bookService } from '../../services/book/bookService'

/**
 * Hook de consulta para la sección de autores en Home.
 *
 * @param name Término de búsqueda de autor (opcional).
 * @param number Límite de autores a recuperar.
 * @param offset Desplazamiento para paginación/ventanas.
 * @returns Resultado tipado de autores + metadatos de estado.
 *
 * Nota:
 * - Si `name` viene vacío, usa `'a'` como semilla para asegurar resultados.
 */
export const useAuthors = (name?: string, number = 48, offset = 0) => {
  const normalizedName = name?.trim() || 'a'

  return useQuery({
    queryKey: ['authors', normalizedName, number, offset],
    enabled: normalizedName.length > 0,
    queryFn: ({ signal }) => bookService.searchAuthors(normalizedName, number, offset, signal),
    staleTime: 1000 * 60 * 1440, // 24 horas
    gcTime: 1000 * 60 * 1800, // 30 horas
    retry: 1,
  })
}
