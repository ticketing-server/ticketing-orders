import { OrderStatus } from './order-status.js'

/**
 * Mapa de las transiciones permitidas para cada estado de un pedido.
 */
const transitions: Record<
  OrderStatus,
  readonly OrderStatus[]
> = {
  [OrderStatus.Created]: [
    OrderStatus.AwaitingPayment,
    OrderStatus.Cancelled,
    OrderStatus.Complete,
  ],
  [OrderStatus.AwaitingPayment]: [
    OrderStatus.Complete,
    OrderStatus.Cancelled,
  ],
  [OrderStatus.Cancelled]: [],
  [OrderStatus.Complete]: [],
}

/**
 * Indica si se permite cambiar un pedido de su estado actual al estado indicado.
 *
 * @param current - Estado actual del pedido.
 * @param next - Estado de destino.
 * @returns `true` si la transición está permitida; de lo contrario, `false`.
 */
export const canTransitionOrder = (
  current: OrderStatus,
  next: OrderStatus,
): boolean => {
  return transitions[current].includes(next)
}
