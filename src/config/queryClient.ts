import { QueryClient } from '@tanstack/react-query'

/**
 * Cliente global de React Query.
 *
 * Política por defecto:
 * - `staleTime`: 5 minutos sin refetch automático por obsolescencia.
 * - `gcTime`: 30 minutos de retención en caché sin uso.
 * - `refetchOnWindowFocus`: desactivado para evitar saltos de UI al volver a la pestaña.
 * - `retry`: un único reintento para errores transitorios.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutos antes de considerar la data como "stale"
      gcTime: 1000 * 60 * 30, // 30 minutos antes de liberar la cache
      refetchOnWindowFocus: false,
      retry: 1, // Reintentar una vez en caso de error
    },
  },
})
