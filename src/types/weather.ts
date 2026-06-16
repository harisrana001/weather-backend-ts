export interface WeatherLocation {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  localtime: string;
}

export interface WeatherCondition {
  text: string;
  icon: string;
}

export interface CurrentWeather {
  tempC: number;
  tempF: number;
  feelsLikeC: number;
  feelsLikeF: number;
  humidity: number;
  windKph: number;
  windDir: string;
  isDay: boolean;
  condition: WeatherCondition;
}

export interface ForecastDay {
  date: string;
  maxTempC: number;
  minTempC: number;
  avgHumidity: number;
  rainChance: number;
  condition: WeatherCondition;
  sunrise: string;
  sunset: string;
}

export interface WeatherResponse {
  location: WeatherLocation;
  current: CurrentWeather;
  forecast: ForecastDay[];
  fetchedAt: string;
}

export interface CitySearchResult {
  id: number;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
}

export interface ServiceResult<T> {
  data: T;
  fromCache: boolean;
}
