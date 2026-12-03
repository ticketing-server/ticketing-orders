import type { HydratedDocument } from 'mongoose'
import { Schema, model } from 'mongoose'
import type { TicketProjection } from '../interfaces/ticket-projection.interface.js'

/**
 * Esquema de Mongoose utilizado para representar los tickets almacenados.
 *
 * Cada ticket tiene un identificador propio, un título, un precio expresado
 * en céntimos y un número de versión para controlar cambios concurrentes.
 */
const ticketSchema = new Schema<TicketProjection>(
  {
    /** Identificador único del ticket. */
    _id: {
      type: String,
      required: true,
    },
    /** Título visible del ticket. */
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    /** Precio del ticket en céntimos, como entero seguro. */
    priceInCents: {
      type: Number,
      required: true,
      min: 1,
      max: 10_000_000,
      validate: {
        validator: Number.isSafeInteger,
        message: 'El precio debe ser un número entero',
      },
    },
    /** Versión del ticket utilizada para el control de concurrencia. */
    version: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isSafeInteger,
    },
  },
  {
    collection: 'tickets',
    versionKey: false,
  },
)

/**
 * Documento de Mongoose hidratado con los datos definidos por
 * {@link TicketProjection}.
 */
export type TicketDocument =
  HydratedDocument<TicketProjection>

/** Modelo de Mongoose para crear y consultar documentos de tickets. */
export const Ticket = model('Ticket', ticketSchema)
