/**
 * Representa los datos de transferencia de un ticket.
 */
export interface TicketDto {
  /** Identificador único del ticket. */
  id: string
  /** Título del ticket. */
  title: string
  /** Precio del ticket expresado en centavos. */
  priceInCents: number
  /** Versión actual del ticket. */
  version: number
}
