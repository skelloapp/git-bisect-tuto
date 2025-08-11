import type { WeatherData } from './types';
import { error } from './utils';

const getLocationData = async (city: string): Promise<{ latitude: number; longitude: number; country: string }> => {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
  const response = await fetch(url);
  const data = await response.json();
  if(!data.results || data.results.length === 0) {
    error(`No results found for city: ${city}`);
    process.exit(1);
  }
  const { latitude, longitude, country } = data.results[0];

  return { latitude, longitude, country };
};

export const getWeatherData = async (city: string, forecastDays = '7'): Promise<WeatherData> => {
  const { latitude, longitude, country } = await getLocationData(city);
  const queryParams = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    daily: 'temperature_2m_max,temperature_2m_min',
    forecast_days: forecastDays,
  });
  const url = `https://api.open-meteo.com/v1/forecast?${queryParams}`;
  const responses = await fetch(url);
  const data = await responses.json();

  if (data.error) {
    return { error: true, reason: data.reason ?? 'Unknown reason' };
  }

  return { ...data.daily, city, country };
};