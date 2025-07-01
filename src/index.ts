
import { getWeatherData } from './api';
import { displayWeatherData, getArgValue } from './utils';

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
    console.error('Please provide a correct city using --city=<cityName>');
    process.exit(1);
  }

  const forecastDays = getArgValue('forecastDays');
  if (forecastDays && isNaN(Number(forecastDays))) {
    console.error('\x1b[41m Forecast days must be a number \x1b[0m');
    process.exit(1);
  }

  const weatherData = await getWeatherData(city, forecastDays);
  if ('error' in weatherData) {
    console.error('\x1b[41m An error occurred while fetching the weather data \x1b[0m');
    console.error(`\x1b[41m ${weatherData.reason ?? 'Unknown error'} \x1b[0m`);
    process.exit(1);
  }

  console.log(`Weather forecast for \x1b[35m ${weatherData.city}, ${weatherData.country} \x1b[0m`);

  displayWeatherData(weatherData);
};

(async () => {
  await main();
})();