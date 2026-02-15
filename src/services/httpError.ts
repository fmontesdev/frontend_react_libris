/**
 * Error de dominio para capa HTTP.
 *
 * Encapsula mensaje legible y código de estado para tratamiento consistente
 * en hooks y componentes.
 */
export class HttpError extends Error {
  status: number

  /**
   * @param message Mensaje normalizado para UI/log.
   * @param status Código HTTP asociado (0 para red/timeout).
   */
  constructor(message: string, status: number) {
    super(message)
    this.name = 'HttpError'
    this.status = status
  }
}

/**
 * Convierte errores desconocidos a un mensaje presentable en interfaz.
 *
 * @param error Error arbitrario capturado en flujo async.
 * @returns Mensaje seguro y legible para mostrar al usuario.
 */
export const toErrorMessage = (error: unknown): string => {
  if (error instanceof HttpError) {
    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Error inesperado de red.'
}
