import type { HydratedDocument } from 'mongoose'
import { Schema, model } from 'mongoose'
import type { Ticket } from '../interfaces/ticket.interface.js'

/**
 * Esquema de Mongoose utilizado para representar los tickets almacenados.
 *
 * Cada ticket tiene un identificador propio, un título, un precio expresado
 * en céntimos y un número de versión para controlar cambios concurrentes.
 */
const ticketSchema = new Schema<Ticket>(
  {
    _id: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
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
 * {@link Ticket}.
 */
export type TicketDocument =
  HydratedDocument<Ticket>

/** Modelo de Mongoose para crear y consultar documentos de tickets. */
export const TicketModel = model('Ticket', ticketSchema)
