/**
 * Nombre del parámetro utilizado para identificar una orden por su ID.
 */
export const ORDER_ID_PARAM = 'id'

/**
 * Rutas disponibles para las operaciones relacionadas con las órdenes.
 */
export const ORDER_ROUTES_PATH = {
  /** Ruta raíz de las órdenes. */
  ROOT: '/',
  /** Ruta que identifica una orden mediante su ID. */
  BY_ID: `/:${ORDER_ID_PARAM}`,
} as const
