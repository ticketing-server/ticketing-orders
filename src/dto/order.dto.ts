import type { OrderStatus } from '../domain/order-status.js'

/**
 * Datos necesarios para crear una orden de compra.
 */
export interface CreateOrderDto {
  /** Identificador único del usuario que crea la orden. */
  userId: string
  /** Identificador único del ticket asociado a la orden. */
  ticketId: string
  /** Título del ticket reservado. */
  ticketTitle: string
  /** Versión del ticket utilizada al crear la orden. */
  ticketVersion: number
  /** Precio del ticket expresado en centavos. */
  priceInCents: number
  /** Estado actual de la orden. */
  status: OrderStatus
  /** Fecha y hora en que expira la orden. */
  expiresAt: Date
}
