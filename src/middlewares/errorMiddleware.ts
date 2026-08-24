import type { AppError } from '@/shared/appError.js';
import { logger } from '@/shared/logger';
import type { NextFunction, Request, Response } from 'express';

export function errorMiddleware(err: AppError, req: Request, res: Response, next: NextFunction) {
  const status = err.status || 500;
  const message = err.message || 'Внутренняя ошибка сервера';

  logger.error({
    method: req.method,
    url: req.originalUrl,
    status,
    message,
  });

  res.locals.errorLogged = true;
  res.status(status).json({ error: { message, status } });
}
