# Weather Info by Leo_Frixi

Aplicación web desarrollada con **React** y **Vite** para consultar el pronóstico meteorológico por ciudad usando la API de **OpenWeatherMap**.

## Tecnologías utilizadas:

- React (`useState`, `useEffect`)
- Vite
- CSS3
- OpenWeatherMap API (5 day / 3 hour forecast)

## Instalación y uso:

1. Clona el repositorio e instala las dependencias:
   git clone [https://github.com/LunayGModder145/weather-info-frixi.git](https://github.com/LunayGModder145/weather-info-frixi.git)
   cd weather-info-frixi
   npm install

2. Crea un archivo .env en la raíz del proyecto a partir de .env_example y añade tu API key de OpenWeatherMap incluyendo lo siguiente:

VITE_WEATHER_API_KEY=tu_api_key_aqui

3. Inicia el servidor de desarrollo con este comando:

npm run dev