import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi'
import { errorResponseSchema } from '../schemas/order.schema.js'

/**
 * Registra el esquema estándar de errores y construye
 * las respuestas HTTP reutilizables.
 */
export const registerErrorDocumentation = (
  registry: OpenAPIRegistry,
) => {
  const ErrorResponse = registry.register(
    'ErrorResponse',
    errorResponseSchema,
  )

  const createErrorResponse = (description: string) => ({
    description,
    content: {
      'application/json': {
        schema: ErrorResponse,
      },
    },
  })

  return {
    400: createErrorResponse('Solicitud inválida.'),
    401: createErrorResponse('Usuario no autenticado.'),
    403: createErrorResponse('Solicitud no permitida.'),
    404: createErrorResponse(
      'El recurso solicitado no existe.',
    ),
    409: createErrorResponse(
      'Conflicto con el estado actual del recurso.',
    ),
    429: createErrorResponse(
      'Límite de solicitudes excedido.',
    ),
    500: createErrorResponse(
      'Error interno del servidor.',
    ),
    503: createErrorResponse(
      'Servicio temporalmente no disponible.',
    ),
  }
}
