import { useState } from "react";
import styles from "./SearchBar.module.css";

interface Props {
  onSearch: (city: string) => void;
  initialValue?: string;
}

export const SearchBar = ({ onSearch, initialValue = "" }: Props) => {
  const [city, setCity] = useState(initialValue);

  const handleSubmit = () => {
    if (city.trim()) onSearch(city.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        type="text"
        placeholder="Buscar Ciudad......."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className={styles.button} onClick={handleSubmit}>
        Buscar
      </button>
    </div>
  );
};