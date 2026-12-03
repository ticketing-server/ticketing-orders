/**
 * Representa la proyección de un ticket utilizada por el sistema de órdenes.
 */
export interface TicketProjection {
  /** Identificador único del ticket. */
  _id: string
  /** Título del ticket. */
  title: string
  /** Precio del ticket expresado en céntimos. */
  priceInCents: number
  /** Versión actual del ticket. */
  version: number
}
