import cache from '../config/cache';
import { fetchForecast, fetchSearch } from './weatherApiClient';
import { normaliseForecast, normaliseSearch } from './normaliser';
import { WeatherResponse, CitySearchResult, ServiceResult } from '../types/weather';

export async function getWeather(query: string): Promise<ServiceResult<WeatherResponse>> {
  const key = `weather:${query.toLowerCase().trim()}`;
  const cached = cache.get<WeatherResponse>(key);

  if (cached) {
    return { data: cached, fromCache: true };
  }

  const raw = await fetchForecast(query);
  const data = normaliseForecast(raw);
  cache.set(key, data);

  return { data, fromCache: false };
}

export async function searchCities(query: string): Promise<ServiceResult<CitySearchResult[]>> {
  const key = `search:${query.toLowerCase().trim()}`;
  const cached = cache.get<CitySearchResult[]>(key);

  if (cached) {
    return { data: cached, fromCache: true };
  }

  const raw = await fetchSearch(query);
  const data = normaliseSearch(raw);
  cache.set(key, data, 120);

  return { data, fromCache: false };
}

export function getCacheStats() {
  return cache.getStats();
}
