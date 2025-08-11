import type { WeatherDataSuccess } from './types';

const humanReadableDate = (date: string): string => {
  const dateObj = new Date(date);

  return dateObj.toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });
};

export const getArgValue = (key: string): string | undefined => {
  const prefix = `--${key}=`;
  const arg = process.argv.slice(2).find(arg => arg.startsWith(prefix));

  if (arg) {
    const value = arg.slice(prefix.length);

    return value;
  }

  return undefined;
};

export const displayWeatherData = (data: WeatherDataSuccess): void => {
  const table: { date: string; min: number; max: number }[] = [];
  data.time.forEach((date, index) => {
    table.push({
      date: humanReadableDate(date),
      min: data.temperature_2m_min[index],
      max: data.temperature_2m_max[index],
    });
  });
  console.table(table);
};

export const error = (message: string): void => {
  console.error(`\x1b[41m ${message} \x1b[0m`);
};