export interface GeoLocation {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}
export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  weathercode: number;
}

export interface DailyForecast {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
}

export interface WeatherApiResponse {
  current_weather: CurrentWeather;
  daily: DailyForecast;
}

export interface WeatherData {
  city: string;
  country: string;
  current: CurrentWeather;
  daily: DailyForecast;
}