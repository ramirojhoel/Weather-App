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
├── components/   → Componentes de UI reutilizables
├── hooks/        → Custom hooks (useWeather)
├── services/     → Llamada a la API externa
├── types/        → Interfaces de TypeScript
└── utils/        → Funciones auxiliares

## 🔧 Decisiones técnicas 🔧 ## 

- **React + TypeScript**: tipado Estricto para evitar errores en tiempo de desarrollo.
- **CSS Modules**: estilos encapsulados por componente, sin conflictos de nombres.
- **Custom Hook-(useWeather)**: separa la lógica de negocio de la UI.
- **Open-Meteo API**: API gratuita sin necesidad de API key.
- **localStorage**: persiste la última ciudad para mejorar la experiencia del usuario.

## 🌐 APIs utilizadas 🌐 ## 

- Geocodificación: https://geocoding-api.open-meteo.com
- Clima: https://api.open-meteo.com


## Creado por **ramirojhoel** — [GitHub](https://github.com/ramirojhoel). ##
