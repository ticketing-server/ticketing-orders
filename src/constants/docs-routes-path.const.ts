import { GENERAL_ROUTES_PATH } from './general-routes-path.const.js'

/**
 * Rutas utilizadas para exponer la documentación de la API de órdenes.
 */
export const DOCS_ROUTES_PATH = {
  /** Ruta de la interfaz visual de la documentación. */
  UI: `${GENERAL_ROUTES_PATH.ORDERS}/docs`,

  /** Ruta del archivo JSON con la especificación OpenAPI. */
  OPENAPI: `${GENERAL_ROUTES_PATH.ORDERS}/openapi.json`,
} as const
