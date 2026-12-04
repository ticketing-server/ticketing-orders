import type { OrderStatus } from '../domain/order-status.js'
import type {
  CreateOrderDto,
} from '../dto/order.dto.js'
import type { OrderDto } from '../types/order-dto.type.js'

/**
 * Contrato para las operaciones de consulta y modificación de pedidos.
 */
export interface IOrderRepository {
  /**
   * Crea un pedido.
   * @param input Datos del pedido que se va a crear.
   * @returns El pedido creado.
   */
  create(input: CreateOrderDto): Promise<OrderDto>

  /**
   * Busca un pedido por su identificador.
   * @param id Identificador del pedido.
   * @returns El pedido encontrado o `null` si no existe.
   */
  findById(id: string): Promise<OrderDto | null>

  /**
   * Busca los pedidos asociados a un usuario.
   * @param userId Identificador del usuario.
   * @returns Los pedidos del usuario; la lista estará vacía si no tiene pedidos.
   */
  findByUserId(userId: string): Promise<OrderDto[]>

  /**
   * Comprueba si un ticket está reservado.
   * @param ticketId Identificador del ticket.
   * @returns `true` si está reservado; de lo contrario, `false`.
   */
  isTicketReserved(ticketId: string): Promise<boolean>

  /**
   * Actualiza el estado del pedido si coincide la versión esperada.
   * @param id Identificador del pedido.
   * @param status Nuevo estado del pedido.
   * @param expectedVersion Versión actual esperada del pedido.
   * @returns El pedido actualizado o `null` si no existe o su versión ha cambiado.
   */
  updateStatus(
    id: string,
    status: OrderStatus,
    expectedVersion: number,
  ): Promise<OrderDto | null>
}
