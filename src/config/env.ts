import dotenv from 'dotenv';
dotenv.config();

const config = {
  port: parseInt(process.env.PORT ?? '3000', 10),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  cacheTtl: parseInt(process.env.CACHE_TTL_SECONDS ?? '600', 10),
  forecastApiUrl: process.env.FORECAST_API_URL ?? 'https://api.open-meteo.com/v1',
  geocodingApiUrl: process.env.GEOCODING_API_URL ?? 'https://geocoding-api.open-meteo.com/v1',
};

export default config;