import { WeatherResponse, ForecastDay, CitySearchResult } from '../types/weather';


function wmoToCondition(code: number, isDay: boolean): { text: string; icon: string } {
  const conditions: Record<number, string> = {
    0: 'Clear',
    1: 'Mostly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
    45: 'Foggy', 48: 'Icy Fog',
    51: 'Light Drizzle', 53: 'Drizzle', 55: 'Heavy Drizzle',
    61: 'Light Rain', 63: 'Rain', 65: 'Heavy Rain',
    71: 'Light Snow', 73: 'Snow', 75: 'Heavy Snow',
    77: 'Snow Grains',
    80: 'Light Showers', 81: 'Showers', 82: 'Heavy Showers',
    85: 'Snow Showers', 86: 'Heavy Snow Showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with Hail', 99: 'Thunderstorm with Heavy Hail',
  };

  const text = conditions[code] ?? 'Unknown';

  
  const icon = `https://openweathermap.org/img/wn/${wmoToOwmIcon(code, isDay)}@2x.png`;

  return { text, icon };
}

function wmoToOwmIcon(code: number, isDay: boolean): string {
  const day = isDay ? 'd' : 'n';
  if (code === 0) return `01${day}`;
  if (code <= 2) return `02${day}`;
  if (code === 3) return `04${day}`;
  if (code <= 48) return `50${day}`;
  if (code <= 55) return `09${day}`;
  if (code <= 65) return `10${day}`;
  if (code <= 77) return `13${day}`;
  if (code <= 82) return `09${day}`;
  if (code <= 86) return `13${day}`;
  return `11${day}`;
}

function celsiusToFahrenheit(c: number): number {
  return Math.round((c * 9) / 5 + 32);
}

function windDegToDir(deg: number): string {
  const dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
}

export function normaliseForecast(raw: any): WeatherResponse {
  const location = raw._location;
  const current = raw.current;
  const daily = raw.daily;
  const isDay = current.is_day === 1;

  return {
    location: {
      name: location.name,
      region: location.region,
      country: location.country,
      lat: location.lat,
      lon: location.lon,
      localtime: location.localtime,
    },
    current: {
      tempC: Math.round(current.temperature_2m),
      tempF: celsiusToFahrenheit(current.temperature_2m),
      feelsLikeC: Math.round(current.apparent_temperature),
      feelsLikeF: celsiusToFahrenheit(current.apparent_temperature),
      humidity: current.relative_humidity_2m,
      windKph: Math.round(current.wind_speed_10m),
      windDir: windDegToDir(current.wind_direction_10m),
      isDay,
      condition: wmoToCondition(current.weather_code, isDay),
    },
    forecast: daily.time.map((date: string, i: number): ForecastDay => ({
      date,
      maxTempC: Math.round(daily.temperature_2m_max[i]),
      minTempC: Math.round(daily.temperature_2m_min[i]),
      avgHumidity: 0, // Open-Meteo doesn't provide daily avg humidity on free tier
      rainChance: daily.precipitation_probability_max[i] ?? 0,
      condition: wmoToCondition(daily.weather_code[i], true),
      sunrise: daily.sunrise[i]?.slice(11, 16) ?? '',
      sunset: daily.sunset[i]?.slice(11, 16) ?? '',
    })),
    fetchedAt: new Date().toISOString(),
  };
}

export function normaliseSearch(raw: any[]): CitySearchResult[] {
  return raw.map((item, index): CitySearchResult => ({
    id: item.id ?? index,
    name: item.name,
    region: item.admin1 ?? '',
    country: item.country ?? '',
    lat: item.latitude,
    lon: item.longitude,
  }));
}