import { OpenApiGeneratorV31 } from '@asteasolutions/zod-to-openapi'
import { createOpenApiRegistry } from './openapi.registry.js'
import { registerOrderDocumentation } from './order.openapi.js'

/**
 * Genera la especificación OpenAPI 3.1 del
 * microservicio de órdenes.
 *
 * @returns Documento OpenAPI generado.
 */
export const generateOpenApiDocument = () => {
  const registry = createOpenApiRegistry()

  registerOrderDocumentation(registry)

  const generator = new OpenApiGeneratorV31(
    registry.definitions,
  )

  return generator.generateDocument({
    openapi: '3.1.0',
    info: {
      title: 'Ticketing Orders API',
      version: '1.0.0',
      description:
        'Microservicio responsable de la creación, consulta, reserva y cancelación de órdenes de Ticketing Platform.',
      license: {
        name: 'ISC',
        identifier: 'ISC',
      },
    },
    servers: [
      {
        url: 'http://localhost:3002',
        description: 'Entorno de desarrollo local',
      },
    ],
    tags: [
      {
        name: 'Orders',
        description: 'Operaciones de gestión de órdenes.',
      },
    ],
  })
}
