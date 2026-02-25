import { useWeather } from "./hooks/useWeather";
import { SearchBar } from "./components/SearchBar";
import { WeatherCard } from "./components/WeatherCard";
import { ForecastList } from "./components/ForecastList";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { ErrorMessage } from "./components/ErrorMessage";
import styles from "./App.module.css";


function App () {
  const { weatherData, loading, error, fetchWeather} = useWeather();

  return(
    <div className={styles.container}>
      <h1 className={styles.title}>🌤️ Weather App</h1>

      <SearchBar onSearch={fetchWeather} />

      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}

      {weatherData && !loading && (
        <>
          <WeatherCard data={weatherData} />
          <ForecastList daily={weatherData.daily} />
        </>
      )}
    </div>
  );
}

export default App;