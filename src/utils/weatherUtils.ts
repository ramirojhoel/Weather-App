export const getWeatherDescription = (code: number): string => {
  if (code === 0) return "☀️ Despejado!";
  if (code <= 2) return "🌤️ Parcialmente Nublado!";
  if (code === 3) return "☁️ Nublado!";
  if (code <= 49) return "🌫️ Niebla!";
  if (code <= 59) return "🌦️ Llovizna!";
  if (code <= 69) return "🌧️ Lluvia!";
  if (code <= 79) return "🌨️ Nieve!";
  if (code <= 84) return "🌧️ Lluvia Intensa!";
  if (code <= 99) return "⛈️ Tormenta!";
  return "🌡️ Desconocido";
};