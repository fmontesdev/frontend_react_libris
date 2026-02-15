import type { AxiosError, InternalAxiosRequestConfig } from 'axios'
import { env } from '../config/env'
import { HttpError } from './httpError'

/**
 * Traduce códigos HTTP a mensajes legibles para la capa de presentación.
 *
 * @param status Código de estado HTTP.
 * @returns Mensaje normalizado orientado a usuario.
 */
const buildMessageFromStatus = (status: number): string => {
  if (status === 401 || status === 403) {
    return 'No autorizado: revisa la API Key.'
  }

  if (status === 404) {
    return 'Recurso no encontrado.'
  }

  if (status >= 500) {
    return 'Error del servidor de la API.'
  }

  return `Error HTTP ${status}.`
}

/**
 * Interceptor de request: inyecta `api-key` en query params de forma transparente.
 *
 * @param config Configuración mutable de la request saliente.
 * @returns Configuración enriquecida con credenciales API.
 */
export const authInterceptor = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  config.headers = config.headers ?? {}
  config.params = config.params ?? {}

  if (env.apiKey) {
    config.params['api-key'] = env.apiKey
  }

  return config
}

/**
 * Interceptor de errores de respuesta.
 *
 * Estrategia:
 * - Sin `response` => error de red/timeout.
 * - Con `response` => error HTTP normalizado por status.
 *
 * @param error Error original de Axios.
 * @throws HttpError siempre, para un manejo homogéneo aguas arriba.
 */
export const responseErrorInterceptor = (error: AxiosError): never => {
  if (!error.response) {
    throw new HttpError('Sin conexión o tiempo de espera agotado.', 0)
  }

  throw new HttpError(buildMessageFromStatus(error.response.status), error.response.status)
}
