import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import type { PropsWithChildren } from 'react'
import { queryClient } from '../../config/queryClient'

/**
 * Proveedor de estado remoto basado en React Query con persistencia local.
 *
 * Objetivo:
 * - Mantener caché de queries entre recargas de página.
 * - Rehidratar estado de datos para mejorar percepción de rendimiento.
 *
 * Implementación:
 * - `createAsyncStoragePersister` requiere interfaz asíncrona;
 *   por ello se adapta `localStorage` (sincrónico) a promesas.
 */
const asyncStorage =
  typeof window !== 'undefined'
    ? {
        getItem: (key: string) => Promise.resolve(window.localStorage.getItem(key)),
        setItem: (key: string, value: string) => {
          window.localStorage.setItem(key, value)
          return Promise.resolve()
        },
        removeItem: (key: string) => {
          window.localStorage.removeItem(key)
          return Promise.resolve()
        },
      }
    : undefined

const persister = createAsyncStoragePersister({
  storage: asyncStorage,
})

/**
 * Wrapper de alto nivel para habilitar cache persistente de React Query.
 */
export const QueryProvider = ({ children }: PropsWithChildren) => (
  <PersistQueryClientProvider
    client={queryClient}
    persistOptions={{
      persister,
      buster: 'libris-cache-v2', // Cambia este valor para invalidar el cache persistente
      maxAge: 1000 * 60 * 60, // 1 hora de validez para el cache persistente
    }}
  >
    {children}
  </PersistQueryClientProvider>
)
