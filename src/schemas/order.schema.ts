import { z } from 'zod'
import { OrderStatus } from '../domain/order-status.js'

/**
 * Valida y normaliza el identificador hexadecimal de una orden.
 *
 * @remarks Convierte el identificador a minúsculas después de validarlo.
 */
export const orderIdSchema = z
  .string()
  .regex(
    /^[a-fA-F0-9]{24}$/,
    'El ID de la orden es inválido',
  )
  .transform((value) => value.toLowerCase())

/**
 * Valida y normaliza el identificador hexadecimal de un ticket.
 *
 * @remarks Convierte el identificador a minúsculas después de validarlo.
 */
export const ticketIdSchema = z
  .string()
  .regex(
    /^[a-fA-F0-9]{24}$/,
    'El ID del ticket es inválido',
  )
  .transform((value) => value.toLowerCase())

/** Esquema que valida los estados admitidos de una orden. */
export const orderStatusSchema = z.enum(OrderStatus)

/** Esquema de entrada utilizado para crear una orden. */
export const createOrderSchema = z.strictObject({
  ticketId: ticketIdSchema,
})

/** Esquema que representa los datos del ticket asociados a una orden. */
export const orderTicketSchema = z.object({
  id: ticketIdSchema,
  title: z.string().min(1).max(150),
  price: z.number().positive().max(100_000).multipleOf(0.01),
})

/** Esquema de respuesta que representa una orden completa. */
export const orderResponseSchema = z.object({
  id: orderIdSchema,
  userId: z.string().min(1),
  status: orderStatusSchema,
  expiresAt: z.iso.datetime(),
  version: z.number().int().nonnegative(),
  ticket: orderTicketSchema,
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
})

export const errorResponseSchema = z.object({
  errors: z.array(
    z.object({
      message: z.string(),
      field: z.string().optional(),
    }),
  ),
})

/** Datos validados necesarios para crear una orden. */
export type CreateOrderInput =
  z.infer<typeof createOrderSchema>

/** Datos validados devueltos al consultar una orden. */
export type OrderResponse =
  z.infer<typeof orderResponseSchema>
