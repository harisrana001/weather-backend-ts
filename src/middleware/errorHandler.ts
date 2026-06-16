import { Request, Response, NextFunction } from 'express';
import { AppError, ValidationError } from '../utils/errors';
import { error as sendError } from '../utils/response';
import config from '../config/env';

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
  console.error(`[${req.method}] ${req.originalUrl} —`, err.message);

  if (err instanceof ValidationError) {
    sendError(res, err.message, err.statusCode, err.errors);
    return;
  }

  if (err instanceof AppError) {
    sendError(res, err.message, err.statusCode);
    return;
  }

  const message = config.nodeEnv === 'development' ? err.message : 'Something went wrong';
  sendError(res, message, 500);
}
