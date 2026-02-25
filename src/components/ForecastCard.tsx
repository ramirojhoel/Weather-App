import { getWeatherDescription } from "../utils/weatherUtils";
import styles from "./ForecastCard.module.css";

interface Props {
    date: string;
    minTemp: number;
    maxTemp: number;
    weathercode: number;
}

export const ForecastCard = ({ date, maxTemp, minTemp, weathercode }: Props) => {
    const formattedDate = new Date(date).toLocaleDateString("es-ES", 
    {
        weekday: "short",
        day: "numeric",
        month:"short",
       
    });

    return (
      <div className={styles.card}>
        <p className={styles.date}>{formattedDate}</p>
        <p className={styles.icon}>{getWeatherDescription(weathercode).split(" ")[0]}</p>
        <p className={styles.max}>↑{maxTemp}°C</p>
        <p className={styles.min}>↓{minTemp}°C</p>
      </div>  
    );
};