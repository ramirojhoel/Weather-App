import type { GeoLocation, WeatherApiResponse } from "../types/weather";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export const getCoordinates = async (city: string): Promise<GeoLocation> => {
  const cityName = city.split(",")[0].trim(); 
  const response = await fetch(`${GEO_URL}?name=${cityName}&count=1`);
  const data = await response.json();

  if (!data.results || data.results.length === 0) {

    throw new Error("!!La Ciudad no ha sido Encontrada!!");
  }

  return data.results[0];
};

export const getWeather = async (lat: number, lon: number): Promise<WeatherApiResponse> => {
  const response = await fetch(
    `${WEATHER_URL}?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto&forecast_days=7`
  );

  if (!response.ok) {
    throw new Error("Información meteorológica no disponible");
  }

  return response.json();
};