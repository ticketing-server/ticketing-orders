import { NotAuthorizedError } from '@ticketing-server/common'
import type { RequestHandler } from 'express'
import type {
  CreateOrderInput,
  OrderResponse,
} from '../schemas/order.schema.js'
import type { OrderService } from '../services/order.service.js'
import type { OrderParams } from '../types/order-params.type.js'

/**
 * Controlador encargado de gestionar las operaciones relacionadas con pedidos.
 */
export class OrderController {
  /**
   * Crea una instancia del controlador de pedidos.
   *
   * @param orderService Servicio utilizado para procesar los pedidos.
   */
  constructor(
    private readonly orderService: OrderService,
  ) {}

  /**
   * Crea un nuevo pedido para el usuario autenticado.
   *
   * @param req Solicitud HTTP que contiene los datos del pedido.
   * @param res Respuesta HTTP utilizada para devolver el pedido creado.
   * @throws NotAuthorizedError Si no existe un usuario autenticado.
   */
  createOrder: RequestHandler<
    Record<string, never>,
    OrderResponse,
    CreateOrderInput
  > = async (req, res) => {
    if (!req.currentUser) {
      throw new NotAuthorizedError()
    }

    const order = await this.orderService.create(
      req.body,
      req.currentUser.id,
    )

    res.status(201).json(order)
  }

  /**
   * Obtiene todos los pedidos asociados al usuario autenticado.
   *
   * @param req Solicitud HTTP que contiene la identidad del usuario.
   * @param res Respuesta HTTP utilizada para devolver los pedidos.
   * @throws NotAuthorizedError Si no existe un usuario autenticado.
   */
  getOrders: RequestHandler = async (req, res) => {
    if (!req.currentUser) {
      throw new NotAuthorizedError()
    }

    const orders = await this.orderService.findAll(
      req.currentUser.id,
    )

    res.status(200).json(orders)
  }

  /**
   * Obtiene un pedido específico del usuario autenticado.
   *
   * @param req Solicitud HTTP que contiene el identificador del pedido.
   * @param res Respuesta HTTP utilizada para devolver el pedido encontrado.
   * @throws NotAuthorizedError Si no existe un usuario autenticado.
   */
  getOrder: RequestHandler<
    OrderParams,
    OrderResponse
  > = async (req, res) => {
    if (!req.currentUser) {
      throw new NotAuthorizedError()
    }

    const order = await this.orderService.findById(
      req.params.id,
      req.currentUser.id,
    )

    res.status(200).json(order)
  }

  /**
   * Cancela un pedido perteneciente al usuario autenticado.
   *
   * @param req Solicitud HTTP que contiene el identificador del pedido.
   * @param res Respuesta HTTP utilizada para devolver el pedido cancelado.
   * @throws NotAuthorizedError Si no existe un usuario autenticado.
   */
  cancelOrder: RequestHandler<
    OrderParams,
    OrderResponse
  > = async (req, res) => {
    if (!req.currentUser) {
      throw new NotAuthorizedError()
    }

    const order = await this.orderService.cancel(
      req.params.id,
      req.currentUser.id,
    )

    res.status(200).json(order)
  }
}
