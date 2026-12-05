import { BadRequestError, errorHandler, NotFoundError } from '@ticketing-server/common'
import cookieSession from 'cookie-session'
import type { ErrorRequestHandler } from 'express'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import helmet from 'helmet'
import type { Env } from './config/env.js'
import { GENERAL_ROUTES_PATH } from './constants/general-routes-path.const.js'
import type { Container } from './container.js'
import { configureSwagger } from './docs/swagger.js'
import { currentUser } from './middlewares/current-use.middleware.js'
import { validateOrigin } from './middlewares/validate-origin.middleware.js'
import { createHealthRouter } from './routes/health.route.js'
import { createOrderRouter } from './routes/order.route.js'

/** Crea la aplicación HTTP con sus dependencias y configuración validadas. */
export const createApp = (env: Env, container: Container) => {
  const app = express()

  app.disable('x-powered-by')

  if (env.TRUST_PROXY) {
    app.set('trust proxy', 1)
  }

  app.use(helmet())
  app.use(express.json({ limit: '100kb' }))
  app.use(
    cookieSession({
      name: 'session',
      signed: false,
      httpOnly: true,
      secure: env.COOKIE_SECURE,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 1000,
    }),
  )

  app.use(GENERAL_ROUTES_PATH.HEALTH, createHealthRouter())

  app.use(
    GENERAL_ROUTES_PATH.ORDERS,
    rateLimit({
      windowMs: 60 * 1000,
      limit: 100,
      standardHeaders: 'draft-8',
      legacyHeaders: false,
      message: { errors: [{ message: 'Too many requests' }] },
    }),
  )

  if (env.NODE_ENV === 'development') {
    configureSwagger(app)
  }

  app.use(
    GENERAL_ROUTES_PATH.ORDERS,
    createOrderRouter(
      container.orderController,
      currentUser(container.jwtService),
      validateOrigin(env),
    ),
  )

  app.use(() => {
    throw new NotFoundError()
  })

  const jsonErrorHandler: ErrorRequestHandler = (error: unknown, _req, _res, next) => {
    if (error instanceof SyntaxError && 'type' in error && error.type === 'entity.parse.failed') {
      next(new BadRequestError('Invalid JSON body'))
      return
    }

    next(error)
  }

  app.use(jsonErrorHandler)
  app.use(errorHandler)

  return app
}
