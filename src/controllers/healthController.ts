import { Request, Response } from 'express';
import { getCacheStats } from '../services/weatherService';
import { success } from '../utils/response';

export async function healthCheck(req: Request, res: Response): Promise<void> {
  success(res, {
    status: 'ok',
    uptime: Math.floor(process.uptime()),
    cache: getCacheStats(),
  });
}
