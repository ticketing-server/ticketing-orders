import { JwtService } from '@ticketing-server/common'
import type { Env } from './config/env.js'
import { OrderController } from './controllers/order.controller.js'
import { OrderRepository } from './repositories/order.repository.js'
import { TicketRepository } from './repositories/ticket.repository.js'
import { OrderService } from './services/order.service.js'

/**
 * Crea el contenedor de dependencias de la aplicación de órdenes.
 *
 * Instancia los repositorios, el servicio de órdenes y el controlador,
 * además de configurar el servicio JWT con las variables de entorno.
 *
 * @param env Configuración de entorno utilizada para crear las dependencias.
 * @returns Contenedor con el controlador de órdenes y el servicio JWT.
 */
export const createContainer = (env: Env) => {
  const orderRepository = new OrderRepository()

  const ticketRepository = new TicketRepository()

  const orderService = new OrderService(
    orderRepository,
    ticketRepository,
    env.ORDER_EXPIRATION_SECONDS,
  )

  const orderController = new OrderController(orderService)

  const jwtService = new JwtService({
    secret: env.JWT_SECRET,
    issuer: env.JWT_ISSUER,
    audience: env.JWT_AUDIENCE,
  })

  return {
    orderController,
    jwtService,
  }
}

export type Container = ReturnType<typeof createContainer>
