import type { DailyForecast } from "../types/weather";
import { ForecastCard } from "./ForecastCard";
import styles from "./ForecastList.module.css";

interface Props {
    daily: DailyForecast;
}
export const ForecastList = ({ daily }: Props) => {
  return (
    <div>
      <h3 className={styles.title}>Próximos 7 días</h3>
      <div className={styles.grid}>
        {daily.time.map((date, index) => (
          <ForecastCard
            key={date}
            date={date}
            maxTemp={daily.temperature_2m_max[index]}
            minTemp={daily.temperature_2m_min[index]}
            weathercode={daily.weathercode[index]}
          />
        ))}
      </div>
    </div>
  );
};



















