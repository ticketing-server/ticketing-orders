import {
  validateRequest
} from '@ticketing-server/common'
import type { RequestHandler } from 'express'
import { Router } from 'express'
import { ORDER_ROUTES_PATH } from '../constants/order-routes-path.const.js'
import type { OrderController } from '../controllers/order.controller.js'
import { requireAuth } from '../middlewares/require-auth.middleware.js'
import { createOrderSchema } from '../schemas/order.schema.js'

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
    validateRequest(createOrderSchema),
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
