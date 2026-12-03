import type { TicketDto } from '../dto/ticket.dto.js'
import type { TicketDocument } from '../models/ticket.model.js'

/**
 * Convierte un documento de ticket en su representación DTO.
 *
 * @param ticket Documento de ticket que se transformará.
 * @returns Un objeto {@link TicketDto} con los datos visibles del ticket.
 */
export const toTicketDto = (
  ticket: TicketDocument,
): TicketDto => {
  return {
    id: ticket._id,
    title: ticket.title,
    priceInCents: ticket.priceInCents,
    version: ticket.version,
  }
}
