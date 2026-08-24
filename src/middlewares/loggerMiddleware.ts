import { logger } from '@/shared/logger';
import type { NextFunction, Request, Response } from 'express';

export function loggerMiddleware(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();

  res.on('finish', () => {
    if (res.locals.errorLogged) return;
    const duration = Date.now() - start;
    logger.info(``, {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration,
    });
  });

  next();
}
