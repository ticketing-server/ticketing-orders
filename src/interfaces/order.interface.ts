import type { OrderStatus } from "../domain/order-status.js"

/**
 * Representa una orden creada por un usuario para adquirir un ticket.
 */
export interface Order {
  /** Identificador único del usuario que realizó la orden. */
  userId: string
  /** Identificador único del ticket asociado a la orden. */
  ticketId: string
  /** Título del ticket asociado a la orden. */
  ticketTitle: string
  /** Versión del ticket registrada al crear la orden. */
  ticketVersion: number
  /** Precio del ticket expresado en centavos. */
  priceInCents: number
  /** Estado actual de la orden. */
  status: OrderStatus
  /** Fecha y hora en que expira la orden. */
  expiresAt: Date
  /** Versión actual de la orden para control de concurrencia. */
  version: number
  /** Fecha y hora en que se creó la orden. */
  createdAt: Date
  /** Fecha y hora de la última actualización de la orden. */
  updatedAt: Date
}
