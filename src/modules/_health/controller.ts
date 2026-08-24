import type { NextFunction, Request, Response } from 'express';
import { healthService } from './service.js';

export class HealthController {
  getHealth(req: Request, res: Response, next: NextFunction) {
    try {
      const result = healthService.getStatus();
      res.status(200).json({ data: result });
    } catch (error) {
      next(error);
    }
  }
}
export const healthController = new HealthController();
