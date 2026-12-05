import { NotAuthorizedError } from "@ticketing-server/common"
import type { RequestHandler } from "express"

/**
 * Verifica que exista un usuario autenticado en la solicitud.
 *
 * @param req Solicitud entrante que contiene el usuario autenticado.
 * @param _res Respuesta de Express; no se utiliza en este middleware.
 * @param next Función para continuar con el siguiente middleware.
 * @throws {NotAuthorizedError} Cuando no existe un usuario autenticado.
 */
export const requireAuth: RequestHandler = (req, _res, next) => {
  if (!req.currentUser) {
    throw new NotAuthorizedError()
  }

  next()
}
