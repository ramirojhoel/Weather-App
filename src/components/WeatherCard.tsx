import type { WeatherData } from "../types/weather";
import { getWeatherDescription } from "../utils/weatherUtils";
import styles from "./WeatherCard.module.css";

interface Props {
  data: WeatherData;
}

export const WeatherCard = ({ data }: Props) => {
  return (
    <div className={styles.card}>
      <h2 className={styles.city}>{data.city}, {data.country}</h2>
      <p className={styles.description}>{getWeatherDescription(data.current.weathercode)}</p>
      <p className={styles.temp}>{data.current.temperature}°C</p>
      <p className={styles.wind}>💨 Viento: {data.current.windspeed} km/h</p>
    </div>
  );
};