##🌤️App Weather🌤️ ##

Aplicación web de pronóstico del tiempo desarrollada con React y TypeScript.

## 💽⬆️ Pasos para Ejecutar la Aplicacion del pronostico del tiempo💽⬆️ ##

1. Clonar el repositorio.
2. Instalar las dependencias:
   npm install
3. Iniciar el servidor de Desarrollo:
   npm run dev
4. Abrir en tu navegador favorito : http://localhost:5173

## ✅ Funcionalidades ✅ ## 

- Búsqueda de ciudades por nombre.
- Clima actual: temperatura, viento y descripción.
- Pronóstico de los próximos 7 días.
- Manejo de estados: carga, error y éxito.
- Persistencia de la última ciudad buscada (localStorage).
- Diseño responsive.

## 🏗️ Estructuracion del proyecto 🏗️ ##

src/
├── components/   → Componentes de UI reutilizables.
├── hooks/        → Custom hooks (useWeather).
├── services/     → Llamada a la API externa.
├── types/        → Interfaces de TypeScript.
└── utils/        → Funciones auxiliares.

## 🔧 Decisiones técnicas 🔧 ## 

- **React + TypeScript**: tipado Estricto para evitar errores en tiempo de desarrollo.
- **CSS Modules**: estilos encapsulados por componente, sin conflictos de nombres.
- **Custom Hook-(useWeather)**: separa la lógica de negocio de la UI.
- **Open-Meteo API**: API gratuita sin necesidad de API key.
- **localStorage**: persiste la última ciudad para mejorar la experiencia del usuario.

## 🌐 APIs utilizadas 🌐 ## 

- Geocodificación: https://geocoding-api.open-meteo.com
- Clima: https://api.open-meteo.com

## 📋 Flujo de la aplicación ## 📋

1. El usuario escribe el nombre de una ciudad en el Buscador.
2. Al hacer click en "Buscar" o presionar Enter, se llamara al `fetchWeather` en el hook `useWeather`.
3. El hook activara el estado de carga (`loading: true`).
4. Se llama a `getCoordinates` que consultara la API de geocodificación para obtener la Latitud y Longitud.
5. Con las coordenadas, se llama a `getWeather` que consulta la API de clima.
6. Los datos se muestran en `WeatherCard` y `ForecastList`.
7. La ciudad se guarda en `localStorage` para la próxima visita.
8. Si ocurre un Error, se muestra un mensaje en `ErrorMessage`.


## Creado por **ramirojhoel** — [GitHub](https://github.com/ramirojhoel). ##
