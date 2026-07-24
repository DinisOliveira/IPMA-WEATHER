export type Region = "Continente" | "Madeira" | "Açores";

export interface Location {
  id: number;
  name: string;
  region: Region;
}

export interface ForecastTarget {
  name: string;
  region: string;
  location?: Location;
  geocode?: GeocodeResult;
}

/**
 * Fields shared by both IPMA daily-forecast endpoints.
 * Note: IPMA returns several numeric fields as strings (precipitaProb,
 * tMin, tMax, longitude, latitude) while idWeatherType / classWindSpeed /
 * classPrecInt / globalIdLocal come back as numbers.
 */
export interface ForecastFieldsRaw {
  precipitaProb: string;
  tMin: string;
  tMax: string;
  predWindDir: string;
  idWeatherType: number;
  classWindSpeed: number;
  classPrecInt?: number;
  longitude: string;
  latitude: string;
}

export interface CityForecastDay extends ForecastFieldsRaw {
  forecastDate: string;
}

export interface CityForecastResponse {
  owner: string;
  country: string;
  data: CityForecastDay[];
  globalIdLocal: number;
  dataUpdate: string;
}

export interface AggregatedForecastEntry extends ForecastFieldsRaw {
  globalIdLocal: number;
}

export interface AggregatedDayResponse {
  owner: string;
  country: string;
  forecastDate: string;
  data: AggregatedForecastEntry[];
  dataUpdate: string;
}

export type IconCategory =
  | "sun"
  | "sun-cloud"
  | "cloud"
  | "fog"
  | "drizzle"
  | "rain-light"
  | "rain-heavy"
  | "storm"
  | "snow"
  | "hail"
  | "frost"
  | "unknown";

export type TabKey = "city" | "mosaic";

// ---------- Open-Meteo (used only for hourly forecasts & full locality
// search, since IPMA's open-data catalog has neither) ----------

export interface GeocodeResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  admin1?: string; // district, e.g. "Lisboa"
  admin2?: string; // municipality, e.g. "Oeiras"
  countryCode?: string;
}

export interface HourlyForecastPoint {
  time: string; // ISO-ish local timestamp, e.g. "2026-07-23T14:00"
  temperature: number;
  apparentTemperature: number;
  precipitationProbability: number;
  weatherCode: number;
  windSpeed: number;
  windDirection: number;
}

export interface HourlyForecastResult {
  timezone: string;
  points: HourlyForecastPoint[];
}

// ---------- IPMA "public-data" aggregate endpoint (undocumented but real:
// https://api.ipma.pt/public-data/forecast/aggregate/{globalIdLocal}.json)
// Used for genuine hourly/3-hourly forecasts by municipality, not just the
// 34 district-capital points. idTipoTempo uses the same code scale as
// idWeatherType in the open-data API, so data/weatherTypes.ts is reused.
export interface IpmaAggregateEntry {
  dataPrev: string; // e.g. "2026-07-23T14:00:00"
  dataUpdate: string;
  globalIdLocal: number;
  idPeriodo: 1 | 3 | 24; // 1 = hourly, 3 = 3-hourly, 24 = daily summary
  idTipoTempo: number;
  ddVento: string; // compass letters, e.g. "NW"
  idFfxVento?: number; // wind-class id present on some idPeriodo 24 entries
  ffVento?: string; // wind speed, km/h
  tMed?: string; // instant/avg temperature (idPeriodo 1 or 3)
  tMin?: string; // daily min (idPeriodo 24 only)
  tMax?: string; // daily max (idPeriodo 24 only)
  probabilidadePrecipita?: string; // "-99.0" means no data
  hR?: string; // relative humidity %
  utci?: string; // feels-like temperature
  iUv?: string; // UV index (only on some idPeriodo 24 entries)
}

// A single hour/period normalized to one shape regardless of whether it
// came from IPMA's aggregate endpoint or the Open-Meteo fallback.
export type HourlySource = "ipma" | "open-meteo";

export interface UnifiedHourPoint {
  time: string; // "YYYY-MM-DDTHH:mm", local time
  temperature: number;
  precipitationProbability: number | null; // null when source has no data
  idWeatherType: number; // IPMA weather-type code either way (WMO codes are remapped to it)
  windSpeed: number | null; // km/h
  windDirection: string | null; // compass letters, e.g. "NW"
}
