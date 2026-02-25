import { useState, useCallback, useEffect } from "react";
import { getCoordinates, getWeather } from "../services/weatherService";
import type { WeatherData } from "../types/weather";

const LAST_CITY_KEY = "weather_last_city";

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(async (city: string) => {
    if (!city.trim()) {
      setError("Ingresa una Ciudad Válida");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const location = await getCoordinates(city);
      const weather = await getWeather(location.latitude, location.longitude);

      setWeatherData({
        city: location.name,
        country: location.country,
        current: weather.current_weather,
        daily: weather.daily,
      });

      localStorage.setItem(LAST_CITY_KEY, city);

    } catch (err) {
      const message = err instanceof Error ? err.message : "Ocurrió un error, vuelva más tarde";
      setError(message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const lastCity = localStorage.getItem(LAST_CITY_KEY);
    if (lastCity) {
      fetchWeather(lastCity);
    }
  }, [fetchWeather]);

  return { weatherData, loading, error, fetchWeather };
};