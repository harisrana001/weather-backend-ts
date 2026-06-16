import { Request, Response } from 'express';
import * as weatherService from '../services/weatherService';
import { success } from '../utils/response';

export async function getWeather(req: Request, res: Response): Promise<void> {
  const { data, fromCache } = await weatherService.getWeather(req.query.q as string);
  success(res, data, { fromCache });
}

export async function searchCities(req: Request, res: Response): Promise<void> {
  const { data, fromCache } = await weatherService.searchCities(req.query.q as string);
  success(res, data, { fromCache });
}
