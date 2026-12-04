import { ConflictError } from '@ticketing-server/common'
import {
  RESERVED_ORDER_STATUSES,
  type OrderStatus,
} from '../domain/order-status.js'
import type { CreateOrderDto } from '../dto/order.dto.js'
import type { IOrderRepository } from '../interfaces/order-repository.interface.js'
import { toOrderResponse } from '../mappers/order.mapper.js'
import { OrderModel } from '../models/order.model.js'
import type { OrderDto } from '../types/order-dto.type.js'

/**
 * Implementación del repositorio de órdenes utilizando Mongoose.
 */
export class OrderRepository
  implements IOrderRepository
{
  async create(input: CreateOrderDto): Promise<OrderDto> {
    try {
      const order = await OrderModel.create(input)

      return toOrderResponse(order)
    } catch (error: unknown) {
      const reservedTicket = error instanceof Error &&
        'code' in error &&
        error.code === 11000 &&
        'keyPattern' in error &&
        typeof error.keyPattern === 'object' &&
        error.keyPattern !== null &&
        'ticketId' in error.keyPattern

      if (reservedTicket) {
        throw new ConflictError(
          'El ticket ya está reservado',
        )
      }

      throw error
    }
  }

  async findById(id: string): Promise<OrderDto | null> {
    const order = await OrderModel.findById(id)

    return order ? toOrderResponse(order) : null
  }

  async findByUserId(userId: string): Promise<OrderDto[]> {
    const orders = await OrderModel.find({ userId })
      .sort({ createdAt: -1 })

    return orders.map(toOrderResponse)
  }

  async isTicketReserved(
    ticketId: string,
  ): Promise<boolean> {
    const order = await OrderModel.exists({
      ticketId,
      status: {
        $in: [...RESERVED_ORDER_STATUSES],
      },
    })

    return order !== null
  }

  async updateStatus(
    id: string,
    status: OrderStatus,
    expectedVersion: number,
  ): Promise<OrderDto | null> {
    const order = await OrderModel.findOneAndUpdate(
      {
        _id: id,
        version: expectedVersion,
      },
      {
        $set: { status },
        $inc: { version: 1 },
      },
      {
        new: true,
        runValidators: true,
      },
    )

    return order ? toOrderResponse(order) : null
  }
}
