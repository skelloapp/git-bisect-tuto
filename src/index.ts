
import { getWeatherData } from './api';
import { displayWeatherData, error, getArgValue } from './utils';

const main = async () => {
  console.log(`
\x1b[34m
 ▄▄▄▄▄▄▄▄▄▄▄  ▄    ▄  ▄▄▄▄▄▄▄▄▄▄▄  ▄            ▄            ▄▄▄▄▄▄▄▄▄▄▄ 
▐░░░░░░░░░░░▌▐░▌  ▐░▌▐░░░░░░░░░░░▌▐░▌          ▐░▌          ▐░░░░░░░░░░░▌
▐░█▀▀▀▀▀▀▀▀▀ ▐░▌ ▐░▌ ▐░█▀▀▀▀▀▀▀▀▀ ▐░▌          ▐░▌          ▐░█▀▀▀▀▀▀▀█░▌
▐░▌          ▐░▌▐░▌  ▐░▌          ▐░▌          ▐░▌          ▐░▌       ▐░▌
▐░█▄▄▄▄▄▄▄▄▄ ▐░▌░▌   ▐░█▄▄▄▄▄▄▄▄▄ ▐░▌          ▐░▌          ▐░▌       ▐░▌
▐░░░░░░░░░░░▌▐░░▌    ▐░░░░░░░░░░░▌▐░▌          ▐░▌          ▐░▌       ▐░▌
 ▀▀▀▀▀▀▀▀▀█░▌▐░▌░▌   ▐░█▀▀▀▀▀▀▀▀▀ ▐░▌          ▐░▌          ▐░▌       ▐░▌
          ▐░▌▐░▌▐░▌  ▐░▌          ▐░▌          ▐░▌          ▐░▌       ▐░▌
 ▄▄▄▄▄▄▄▄▄█░▌▐░▌ ▐░▌ ▐░█▄▄▄▄▄▄▄▄▄ ▐░█▄▄▄▄▄▄▄▄▄ ▐░█▄▄▄▄▄▄▄▄▄ ▐░█▄▄▄▄▄▄▄█░▌
▐░░░░░░░░░░░▌▐░▌  ▐░▌▐░░░░░░░░░░░▌▐░░░░░░░░░░░▌▐░░░░░░░░░░░▌▐░░░░░░░░░░░▌
 ▀▀▀▀▀▀▀▀▀▀▀  ▀    ▀  ▀▀▀▀▀▀▀▀▀▀▀  ▀▀▀▀▀▀▀▀▀▀▀  ▀▀▀▀▀▀▀▀▀▀▀  ▀▀▀▀▀▀▀▀▀▀▀                         
\x1b[0m
  `);
  const city = getArgValue('city');
  if (!city) {
    error('Please provide a correct city using --city=<cityName>');
    process.exit(1);
  }

  const forecastDays = getArgValue('forecastDays');
  if (forecastDays && isNaN(Number(forecastDays))) {
    error('Forecast days must be a number');
    process.exit(1);
  }

  const weatherData = await getWeatherData(city, forecastDays);
  if ('error' in weatherData) {
    error('An error occurred while fetching the weather data');
    error(`${weatherData.reason ?? 'Unknown error'}`);
    process.exit(1);
  }

  console.log(`Weather forecast for \x1b[35m ${weatherData.city}, ${weatherData.country} \x1b[0m`);

  displayWeatherData(weatherData);
};

(async () => {
  await main();
})();