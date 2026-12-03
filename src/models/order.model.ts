import type { HydratedDocument } from 'mongoose'
import { Schema, model } from 'mongoose'
import {
  OrderStatus,
  RESERVED_ORDER_STATUSES,
} from '../domain/order-status.js'
import type { Order } from '../interfaces/order.interface.js'

/**
 * Esquema de Mongoose que representa una orden de compra de una entrada.
 *
 * Las fechas de creación y actualización se generan automáticamente.
 * El control de concurrencia optimista usa la clave `version` para evitar
 * modificaciones simultáneas basadas en versiones obsoletas.
 *
 * @remarks
 * Los identificadores, el título, la versión y el precio de la entrada,
 * así como la fecha de expiración, son inmutables después de creada la orden.
 */
const orderSchema = new Schema<Order>(
  {
    userId: {
      type: String,
      required: true,
      immutable: true,
    },
    ticketId: {
      type: String,
      required: true,
      immutable: true,
    },
    ticketTitle: {
      type: String,
      required: true,
      immutable: true,
      maxlength: 150,
    },
    ticketVersion: {
      type: Number,
      required: true,
      immutable: true,
      min: 0,
      validate: Number.isSafeInteger,
    },
    priceInCents: {
      type: Number,
      required: true,
      immutable: true,
      min: 1,
      max: 10_000_000,
      validate: Number.isSafeInteger,
    },
    status: {
      type: String,
      required: true,
      enum: Object.values(OrderStatus),
      default: OrderStatus.Created,
    },
    expiresAt: {
      type: Date,
      required: true,
      immutable: true,
    },
  },
  {
    collection: 'orders',
    timestamps: true,
    versionKey: 'version',
    optimisticConcurrency: true,
  },
)

/**
 * Índice compuesto para consultar las órdenes de un usuario ordenadas por
 * fecha de creación descendente.
 */
orderSchema.index(
  { userId: 1, createdAt: -1 },
)

/**
 * Impide que una entrada tenga más de una orden activa en los estados reservados.
 * El índice único solo incluye las órdenes cuyo estado aparece en
 * {@link RESERVED_ORDER_STATUSES}.
 */
orderSchema.index(
  { ticketId: 1 },
  {
    name: 'unique_reserved_ticket',
    unique: true,
    partialFilterExpression: {
      status: {
        $in: [...RESERVED_ORDER_STATUSES],
      },
    },
  },
)

/**
 * Índice compuesto para buscar órdenes por estado y localizar las que han expirado.
 */
orderSchema.index({
  status: 1,
  expiresAt: 1,
})

/** Documento hidratado de una orden de compra. */
export type OrderDocument = HydratedDocument<Order>

/** Modelo de Mongoose utilizado para crear y consultar documentos de órdenes. */
export const OrderModel = model('Order', orderSchema)
