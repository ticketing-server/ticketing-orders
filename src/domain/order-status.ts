/** Estados posibles de una orden. */
export const OrderStatus = {
  /** Orden creada pero no pagada aún. */
  Created: 'created',
  /** Orden cancelada. */
  Cancelled: 'cancelled',
  /** Orden esperando pago. */
  AwaitingPayment: 'awaiting:payment',
  /** Orden completada. */
  Complete: 'complete',
} as const

/** Unión de los valores válidos de {@link OrderStatus}. */
export type OrderStatus =
  (typeof OrderStatus)[keyof typeof OrderStatus]

/**
 * Estados que reservan inventario mientras la orden se procesa.
 */
export const RESERVED_ORDER_STATUSES = [
  OrderStatus.Created,
  OrderStatus.AwaitingPayment,
  OrderStatus.Complete,
] as const
