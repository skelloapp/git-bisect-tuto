export interface WeatherDataSuccess {
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  time: string[];
  city: string;
  country: string;
}

interface WeatherDataError {
  error: true;
  reason?: string;
}

export type WeatherData = WeatherDataSuccess | WeatherDataError;