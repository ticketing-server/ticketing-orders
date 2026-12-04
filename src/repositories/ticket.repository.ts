import { toTicketDto } from '../mappers/ticket.mapper.js'

import type { TicketDto } from '../dto/ticket.dto.js'
import type { ITicketRepository } from '../interfaces/ticket-repository.interface.js'
import { TicketModel } from '../models/ticket.model.js'

/**
 * Implementación del repositorio de tickets usando MongoDB.
 */
export class TicketRepository
  implements ITicketRepository
{
  async findById(id: string): Promise<TicketDto | null> {
    const ticket = await TicketModel.findById(id)

    return ticket ? toTicketDto(ticket) : null
  }
}
