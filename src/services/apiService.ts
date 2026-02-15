import axios, { type AxiosRequestConfig } from 'axios'
import axiosRetry from 'axios-retry'
import { env } from '../config/env'
import { authInterceptor, responseErrorInterceptor } from './apiInterceptors'

/**
 * Cliente HTTP base para Big Book API.
 *
 * Incluye:
 * - URL base y timeout desde configuración de entorno.
 * - Interceptor de autenticación por `api-key` en query params.
 * - Interceptor de normalización de errores.
 */
const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeoutMs,
  headers: {
    Accept: 'application/json',
  },
})

apiClient.interceptors.request.use(authInterceptor)
apiClient.interceptors.response.use((response) => response, responseErrorInterceptor)

axiosRetry(apiClient, {
  retries: 2,
  retryCondition: (error) => axiosRetry.isNetworkOrIdempotentRequestError(error),
  retryDelay: axiosRetry.exponentialDelay,
})

/**
 * Servicio HTTP tipado y centralizado para acceso a recursos remotos.
 */
export const apiService = {
  /**
   * Ejecuta petición GET tipada y devuelve únicamente el `data` de respuesta.
   *
   * @param url Ruta relativa del endpoint.
   * @param config Configuración opcional de Axios (params, signal, headers...).
   * @returns Cuerpo de respuesta tipado como `T`.
   */
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await apiClient.get<T>(url, config)

    return response.data
  },
}

/** Cliente Axios exportado para casos avanzados (testing/extensiones). */
export { apiClient }
