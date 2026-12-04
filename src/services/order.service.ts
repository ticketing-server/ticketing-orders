import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from '@ticketing-server/common'
import { canTransitionOrder } from '../domain/order-state-machine.js'
import { OrderStatus } from '../domain/order-status.js'
import type { IOrderRepository } from '../interfaces/order-repository.interface.js'
import type { ITicketRepository } from '../interfaces/ticket-repository.interface.js'
import {
  orderIdSchema,
  ticketIdSchema,
  type CreateOrderInput,
} from '../schemas/order.schema.js'
import type { OrderDto } from '../types/order-dto.type.js'

/**
 * Servicio de aplicación encargado de crear y gestionar órdenes de compra.
 *
 * Coordina la validación de tickets, la reserva de órdenes y las reglas de
 * transición de estado de una orden.
 */
export class OrderService {
  /**
   * Crea una nueva instancia del servicio de órdenes.
   *
   * @param orderRepository Repositorio utilizado para consultar y modificar órdenes.
   * @param ticketRepository Repositorio utilizado para consultar tickets.
   * @param expirationSeconds Tiempo de expiración de una orden, expresado en segundos.
   * @param now Función utilizada para obtener la marca de tiempo actual.
   */
  constructor(
    private readonly orderRepository: IOrderRepository,
    private readonly ticketRepository: ITicketRepository,
    private readonly expirationSeconds: number,
    private readonly now: () => number = Date.now,
  ) {}

  /**
   * Crea una orden a partir de un ticket disponible.
   *
   * @param input Datos necesarios para crear la orden.
   * @param userId Identificador del usuario que realiza la creación.
   * @returns La orden creada.
   * @throws {BadRequestError} Si el identificador del ticket no es válido.
   * @throws {NotFoundError} Si el ticket no existe.
   * @throws {ConflictError} Si el ticket ya está reservado.
   */
  async create(
    input: CreateOrderInput,
    userId: string,
  ): Promise<OrderDto> {
    const result = ticketIdSchema.safeParse(input.ticketId)

    if (!result.success) {
      throw new BadRequestError('ID de ticket inválido')
    }

    const ticket = await this.ticketRepository.findById(
      result.data,
    )

    if (!ticket) {
      throw new NotFoundError('Ticket no encontrado')
    }

    const isReserved =
      await this.orderRepository.isTicketReserved(ticket.id)

    if (isReserved) {
      throw new ConflictError('El ticket ya está reservado')
    }

    const expiresAt = new Date(
      this.now() + this.expirationSeconds * 1000,
    )

    return this.orderRepository.create({
      userId,
      ticketId: ticket.id,
      ticketTitle: ticket.title,
      ticketVersion: ticket.version,
      priceInCents: ticket.priceInCents,
      status: OrderStatus.Created,
      expiresAt,
    })
  }

  /**
   * Obtiene todas las órdenes asociadas a un usuario.
   *
   * @param userId Identificador del usuario propietario de las órdenes.
   * @returns Una lista con las órdenes del usuario.
   */
  async findAll(userId: string): Promise<OrderDto[]> {
    return this.orderRepository.findByUserId(userId)
  }

  /**
   * Busca una orden por su identificador y verifica que pertenezca al usuario.
   *
   * @param id Identificador de la orden que se desea consultar.
   * @param userId Identificador del usuario propietario de la orden.
   * @returns La orden encontrada.
   * @throws {BadRequestError} Si el identificador de la orden no es válido.
   * @throws {NotFoundError} Si la orden no existe.
   * @throws {ForbiddenError} Si la orden pertenece a otro usuario.
   */
  async findById(
    id: string,
    userId: string,
  ): Promise<OrderDto> {
    const result = orderIdSchema.safeParse(id)

    if (!result.success) {
      throw new BadRequestError('ID de orden inválido')
    }

    const order = await this.orderRepository.findById(
      result.data,
    )

    if (!order) {
      throw new NotFoundError('Orden no encontrada')
    }

    if (order.userId !== userId) {
      throw new ForbiddenError(
        'No eres el propietario de esta orden',
      )
    }

    return order
  }

  /**
   * Cancela una orden si su estado permite realizar la transición.
   *
   * @param id Identificador de la orden que se desea cancelar.
   * @param userId Identificador del usuario propietario de la orden.
   * @returns La orden cancelada, o la orden actual si ya estaba cancelada.
   * @throws {ConflictError} Si la orden no puede cancelarse o fue modificada por otra solicitud.
   */
  async cancel(
    id: string,
    userId: string,
  ): Promise<OrderDto> {
    const order = await this.findById(id, userId)

    if (order.status === OrderStatus.Cancelled) {
      return order
    }

    if (
      !canTransitionOrder(
        order.status,
        OrderStatus.Cancelled,
      )
    ) {
      throw new ConflictError(
        'La orden no puede ser cancelada',
      )
    }

    const cancelledOrder =
      await this.orderRepository.updateStatus(
        order.id,
        OrderStatus.Cancelled,
        order.version,
      )

    if (!cancelledOrder) {
      throw new ConflictError(
        'La orden fue modificada por otra solicitud',
      )
    }

    return cancelledOrder
  }
}
