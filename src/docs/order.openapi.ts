import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'
import { GENERAL_ROUTES_PATH } from '../constants/general-routes-path.const.js'
import {
  ORDER_ID_PARAM,
  ORDER_ROUTES_PATH,
} from '../constants/order-routes-path.const.js'
import {
  createOrderSchema,
  orderIdSchema,
  orderResponseSchema,
} from '../schemas/order.schema.js'
import { registerErrorDocumentation } from './error.openapi.js'

/**
 * Registra los esquemas y las operaciones HTTP
 * del microservicio de órdenes.
 *
 * @param registry Registro OpenAPI del microservicio.
 */
export function registerOrderDocumentation(
  registry: OpenAPIRegistry,
): void {
  const Order = registry.register(
    'Order',
    orderResponseSchema,
  )

  const CreateOrder = registry.register(
    'CreateOrder',
    createOrderSchema,
  )

  const errorResponses = registerErrorDocumentation(registry)

  const jsonContent = (schema: z.ZodType) => ({
    'application/json': { schema },
  })

  const body = (schema: z.ZodType) => ({
    required: true,
    content: jsonContent(schema),
  })

  const params = z.object({
    [ORDER_ID_PARAM]: orderIdSchema,
  })

  const collectionPath = `${GENERAL_ROUTES_PATH.ORDERS}${
    ORDER_ROUTES_PATH.ROOT === '/'
      ? ''
      : ORDER_ROUTES_PATH.ROOT
  }`

  const orderPath = `${GENERAL_ROUTES_PATH.ORDERS}${ORDER_ROUTES_PATH.BY_ID.replace(
    /:([a-zA-Z0-9_]+)/g,
    '{$1}',
  )}`

  // POST /api/orders
  registry.registerPath({
    method: 'post',
    path: collectionPath,
    operationId: 'createOrder',
    tags: ['Orders'],
    summary: 'Crear una orden',
    description:
      'Crea una orden asociada al usuario autenticado y reserva el ticket solicitado durante un período determinado.',
    security: [{ cookieAuth: [] }],
    request: {
      body: body(CreateOrder),
    },
    responses: {
      201: {
        description: 'Orden creada correctamente.',
        content: jsonContent(Order),
      },
      400: errorResponses[400],
      401: errorResponses[401],
      403: errorResponses[403],
      404: errorResponses[404],
      409: errorResponses[409],
      429: errorResponses[429],
      500: errorResponses[500],
    },
  })

  // GET /api/orders
  registry.registerPath({
    method: 'get',
    path: collectionPath,
    operationId: 'getOrders',
    tags: ['Orders'],
    summary: 'Consultar todas las órdenes',
    description:
      'Devuelve las órdenes pertenecientes al usuario autenticado.',
    security: [{ cookieAuth: [] }],
    responses: {
      200: {
        description: 'Lista de órdenes del usuario.',
        content: jsonContent(z.array(Order)),
      },
      401: errorResponses[401],
      429: errorResponses[429],
      500: errorResponses[500],
    },
  })

  // GET /api/orders/:id
  registry.registerPath({
    method: 'get',
    path: orderPath,
    operationId: 'getOrder',
    tags: ['Orders'],
    summary: 'Consultar una orden por ID',
    description:
      'Busca una orden por su identificador único. Solo el propietario puede consultarla.',
    security: [{ cookieAuth: [] }],
    request: {
      params,
    },
    responses: {
      200: {
        description: 'Orden encontrada.',
        content: jsonContent(Order),
      },
      400: errorResponses[400],
      401: errorResponses[401],
      403: errorResponses[403],
      404: errorResponses[404],
      429: errorResponses[429],
      500: errorResponses[500],
    },
  })

  // DELETE /api/orders/:id
  registry.registerPath({
    method: 'delete',
    path: orderPath,
    operationId: 'cancelOrder',
    tags: ['Orders'],
    summary: 'Cancelar una orden',
    description:
      'Cancela una orden perteneciente al usuario autenticado, siempre que su estado permita la cancelación. La orden no se elimina físicamente.',
    security: [{ cookieAuth: [] }],
    request: {
      params,
    },
    responses: {
      200: {
        description: 'Orden cancelada correctamente.',
        content: jsonContent(Order),
      },
      400: errorResponses[400],
      401: errorResponses[401],
      403: errorResponses[403],
      404: errorResponses[404],
      409: errorResponses[409],
      429: errorResponses[429],
      500: errorResponses[500],
    },
  })
}
