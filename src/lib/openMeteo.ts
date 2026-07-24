import type {
  CityForecastDay,
  CityForecastResponse,
  GeocodeResult,
  HourlyForecastPoint,
  HourlyForecastResult,
  UnifiedHourPoint,
} from "../types";
import { wmoToIpmaWeatherType } from "../data/wmoWeatherCodes";

interface OpenMeteoGeocodeApiResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  admin1?: string;
  admin2?: string;
  country_code?: string;
}

interface OpenMeteoGeocodeApiResponse {
  results?: OpenMeteoGeocodeApiResult[];
}

export async function geocodeLocality(
  query: string,
  signal?: AbortSignal,
): Promise<GeocodeResult[]> {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", query);
  url.searchParams.set("count", "8");
  url.searchParams.set("language", "pt");
  url.searchParams.set("country", "PT");

  const res = await fetch(url.toString(), { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = (await res.json()) as OpenMeteoGeocodeApiResponse;

  return (json.results ?? [])
    .filter((r) => !r.country_code || r.country_code === "PT")
    .map((r) => ({
      id: r.id,
      name: r.name,
      latitude: r.latitude,
      longitude: r.longitude,
      admin1: r.admin1,
      admin2: r.admin2,
      countryCode: r.country_code,
    }));
}

interface OpenMeteoHourlyApiResponse {
  timezone: string;
  hourly: {
    time: string[];
    temperature_2m: number[];
    apparent_temperature: number[];
    precipitation_probability: number[];
    weathercode: number[];
    windspeed_10m: number[];
    winddirection_10m: number[];
  };
}

interface OpenMeteoDailyApiResponse {
  timezone: string;
  daily: {
    time: string[];
    weathercode: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    windspeed_10m_max: number[];
    winddirection_10m_dominant: number[];
  };
  daily_units?: {
    time?: string;
  };
  generationtime_ms?: number;
}

export async function fetchHourlyForecast(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<HourlyForecastResult> {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(latitude));
  url.searchParams.set("longitude", String(longitude));
  url.searchParams.set(
    "hourly",
    "temperature_2m,apparent_temperature,precipitation_probability,weathercode,windspeed_10m,winddirection_10m",
  );
  url.searchParams.set("forecast_days", "2");
  url.searchParams.set("timezone", "auto");

  const res = await fetch(url.toString(), { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = (await res.json()) as OpenMeteoHourlyApiResponse;

  const h = json.hourly;
  const points: HourlyForecastPoint[] = h.time.map((time, i) => ({
    time,
    temperature: h.temperature_2m[i],
    apparentTemperature: h.apparent_temperature[i],
    precipitationProbability: h.precipitation_probability[i],
    weatherCode: h.weathercode[i],
    windSpeed: h.windspeed_10m[i],
    windDirection: h.winddirection_10m[i],
  }));

  return { timezone: json.timezone, points };
}

export async function fetchDailyForecast(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<CityForecastResponse> {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(latitude));
  url.searchParams.set("longitude", String(longitude));
  url.searchParams.set(
    "daily",
    "weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,windspeed_10m_max,winddirection_10m_dominant",
  );
  url.searchParams.set("forecast_days", "5");
  url.searchParams.set("timezone", "auto");

  const res = await fetch(url.toString(), { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = (await res.json()) as OpenMeteoDailyApiResponse;

  const data: CityForecastDay[] = json.daily.time.slice(0, 5).map((forecastDate, i) => ({
    forecastDate,
    precipitaProb: String(json.daily.precipitation_probability_max[i] ?? 0),
    tMin: String(json.daily.temperature_2m_min[i]),
    tMax: String(json.daily.temperature_2m_max[i]),
    predWindDir: degreesToCompass(json.daily.winddirection_10m_dominant[i] ?? 0),
    idWeatherType: wmoToIpmaWeatherType(json.daily.weathercode[i]),
    classWindSpeed: toWindClass(json.daily.windspeed_10m_max[i] ?? 0),
    longitude: String(longitude),
    latitude: String(latitude),
  }));

  return {
    owner: "Open-Meteo",
    country: "Portugal",
    data,
    globalIdLocal: 0,
    dataUpdate: new Date().toISOString().slice(0, 16),
  };
}

export function toUnifiedPoints(result: HourlyForecastResult): UnifiedHourPoint[] {
  return result.points.map((p) => ({
    time: p.time,
    temperature: p.temperature,
    precipitationProbability: p.precipitationProbability,
    idWeatherType: wmoToIpmaWeatherType(p.weatherCode),
    windSpeed: p.windSpeed,
    windDirection: degreesToCompass(p.windDirection),
  }));
}

function degreesToCompass(deg: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

function toWindClass(speedKmh: number): number {
  if (speedKmh >= 40) return 4;
  if (speedKmh >= 20) return 3;
  if (speedKmh >= 8) return 2;
  return 1;
}
