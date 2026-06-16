import axios from 'axios';
import { NotFoundError, UpstreamError } from '../utils/errors';
import config from '../config/env'

const forecastClient = axios.create({
  baseURL: config.forecastApiUrl,
  timeout: 8000,
});

const geoClient = axios.create({
  baseURL: config.geocodingApiUrl,
  timeout: 8000,
});

function parseCoords(query: string): { lat: number; lon: number } | null {
  const parts = query.split(',');
  if (parts.length !== 2) return null;
  const lat = parseFloat(parts[0].trim());
  const lon = parseFloat(parts[1].trim());
  if (isNaN(lat) || isNaN(lon)) return null;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
  return { lat, lon };
}

export async function resolveLocation(query: string): Promise<{
  lat: number;
  lon: number;
  name: string;
  region: string;
  country: string;
  localtime: string;
}> {
  const localtime = new Date().toISOString().slice(0, 16).replace('T', ' ');

  
  const coords = parseCoords(query);
  if (coords) {
    
    return {
      lat: coords.lat,
      lon: coords.lon,
      name: `${coords.lat.toFixed(4)}, ${coords.lon.toFixed(4)}`,
      region: '',
      country: '',
      localtime,
    };
  }

  try {
    const res = await geoClient.get('/search', {
      params: { name: query, count: 1, language: 'en', format: 'json' },
    });

    if (!res.data.results?.length) {
      throw new NotFoundError(`City not found: "${query}"`);
    }

    const r = res.data.results[0];
    return {
      lat: r.latitude,
      lon: r.longitude,
      name: r.name,
      region: r.admin1 ?? '',
      country: r.country ?? '',
      localtime,
    };
  } catch (err) {
    if (err instanceof NotFoundError) throw err;
    throw new UpstreamError('Could not resolve location', 503);
  }
}

export async function fetchForecast(query: string): Promise<object> {
  try {
    const location = await resolveLocation(query);

    const res = await forecastClient.get('/forecast', {
      params: {
        latitude: location.lat,
        longitude: location.lon,
        current: [
          'temperature_2m',
          'apparent_temperature',
          'relative_humidity_2m',
          'wind_speed_10m',
          'wind_direction_10m',
          'is_day',
          'weather_code',
        ].join(','),
        daily: [
          'weather_code',
          'temperature_2m_max',
          'temperature_2m_min',
          'precipitation_probability_max',
          'sunrise',
          'sunset',
        ].join(','),
        forecast_days: 5,
        timezone: 'auto',
      },
    });

    return { ...res.data, _location: location };
  } catch (err) {
    if (err instanceof NotFoundError || err instanceof UpstreamError) throw err;
    throw new UpstreamError('Could not reach Open-Meteo', 503);
  }
}

export async function fetchSearch(query: string): Promise<object[]> {
  try {
    const res = await geoClient.get('/search', {
      params: { name: query, count: 10, language: 'en', format: 'json' },
    });

    if (!res.data.results?.length) return [];
    return res.data.results;
  } catch {
    throw new UpstreamError('Could not reach geocoding API', 503);
  }
}