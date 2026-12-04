import {
  BadRequestError,
  NotAuthorizedError,
} from '@ticketing-server/common'
import type { RequestHandler } from 'express'
import { Router } from 'express'
import { ORDER_ROUTES_PATH } from '../constants/order-routes-path.const.js'
import type { OrderController } from '../controllers/order.controller.js'
import { createOrderSchema } from '../schemas/order.schema.js'

/**
 * Verifica que exista un usuario autenticado en la solicitud.
 *
 * @param req Solicitud entrante que contiene el usuario autenticado.
 * @param _res Respuesta de Express; no se utiliza en este middleware.
 * @param next Función para continuar con el siguiente middleware.
 * @throws {NotAuthorizedError} Cuando no existe un usuario autenticado.
 */
const requireAuth: RequestHandler = (req, _res, next) => {
  if (!req.currentUser) {
    throw new NotAuthorizedError()
  }

  next()
}

/**
 * Valida y normaliza los datos recibidos para crear una orden.
 *
 * @param req Solicitud entrante cuyo cuerpo será reemplazado por los datos validados.
 * @param _res Respuesta de Express; no se utiliza en este middleware.
 * @param next Función para continuar con el siguiente middleware.
 * @throws {BadRequestError} Cuando el cuerpo no cumple con el esquema de creación.
 */
const validateCreateOrder: RequestHandler = (
  req,
  _res,
  next,
) => {
  const result = createOrderSchema.safeParse(req.body)

  if (!result.success) {
    throw new BadRequestError(
      result.error.issues
        .map((issue) => issue.message)
        .join(', '),
    )
  }

  req.body = result.data

  next()
}

/**
 * Crea y configura el enrutador HTTP para gestionar las órdenes.
 *
 * Aplica autenticación a todas las rutas, valida el origen y los datos
 * necesarios, y delega cada operación al controlador proporcionado.
 *
 * @param orderController Controlador que gestiona las operaciones de órdenes.
 * @param currentUser Middleware que obtiene y asigna el usuario autenticado.
 * @param validateOrigin Middleware que valida el origen de la solicitud.
 * @returns Enrutador de Express configurado con las rutas de órdenes.
 */
export const createOrderRouter = (
  orderController: OrderController,
  currentUser: RequestHandler,
  validateOrigin: RequestHandler,
): Router => {
  const router = Router()

  router.use(currentUser, requireAuth)

  router.post(
    ORDER_ROUTES_PATH.ROOT,
    validateOrigin,
    validateCreateOrder,
    orderController.createOrder,
  )

  router.get(
    ORDER_ROUTES_PATH.ROOT,
    orderController.getOrders,
  )

  router.get(
    ORDER_ROUTES_PATH.BY_ID,
    orderController.getOrder,
  )

  router.delete<{ id: string }>(
    ORDER_ROUTES_PATH.BY_ID,
    validateOrigin,
    orderController.cancelOrder,
  )

  return router
}
