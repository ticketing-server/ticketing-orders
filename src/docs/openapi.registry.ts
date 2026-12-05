import {
  extendZodWithOpenApi,
  OpenAPIRegistry,
} from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'

extendZodWithOpenApi(z)

/**
 * Crea y configura el registro OpenAPI del
 * microservicio de órdenes.
 *
 * @returns Registro OpenAPI configurado.
 */
export const createOpenApiRegistry = (): OpenAPIRegistry => {
  const registry = new OpenAPIRegistry()

  registry.registerComponent('securitySchemes', 'cookieAuth', {
    type: 'apiKey',
    in: 'cookie',
    name: 'session',
  })

  return registry
}
