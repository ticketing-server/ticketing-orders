import type { TicketDto } from '../dto/ticket.dto.js'

/**
 * Define las operaciones disponibles para consultar tickets.
 */
export interface ITicketRepository {
  /**
   * Busca un ticket por su identificador.
   *
   * @param id Identificador del ticket.
   * @returns El ticket encontrado o `null` si no existe.
   */
  findById(id: string): Promise<TicketDto | null>
}
