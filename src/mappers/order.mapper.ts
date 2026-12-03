import type { OrderDocument } from '../models/order.model.js'
import type { OrderDto } from '../types/order-dto.type.js'

/**
 * Convierte un documento de orden en su representación DTO de respuesta.
 *
 * @param order - Documento de la orden que se desea transformar.
 * @returns DTO de la orden con los identificadores y fechas en formato de texto,
 * y el precio expresado en unidades monetarias.
 */
export const toOrderResponse = (
  order: OrderDocument,
): OrderDto => {
  return {
    id: order._id.toString(),
    userId: order.userId,
    status: order.status,
    expiresAt: order.expiresAt.toISOString(),
    version: order.version,
    ticket: {
      id: order.ticketId,
      title: order.ticketTitle,
      price: order.priceInCents / 100,
    },
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
  }
}
