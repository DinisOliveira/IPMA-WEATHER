import type { IconCategory } from "../types";

// Open-Meteo uses WMO Weather interpretation codes (WW).
// https://open-meteo.com/en/docs
export const WMO_DESCRIPTIONS: Record<number, string> = {
  0: "Céu limpo",
  1: "Predominantemente limpo",
  2: "Parcialmente nublado",
  3: "Encoberto",
  45: "Nevoeiro",
  48: "Nevoeiro com geada",
  51: "Chuvisco fraco",
  53: "Chuvisco moderado",
  55: "Chuvisco intenso",
  56: "Chuvisco gelado fraco",
  57: "Chuvisco gelado intenso",
  61: "Chuva fraca",
  63: "Chuva moderada",
  65: "Chuva forte",
  66: "Chuva gelada fraca",
  67: "Chuva gelada forte",
  71: "Neve fraca",
  73: "Neve moderada",
  75: "Neve forte",
  77: "Grãos de neve",
  80: "Aguaceiros fracos",
  81: "Aguaceiros moderados",
  82: "Aguaceiros violentos",
  85: "Aguaceiros de neve fracos",
  86: "Aguaceiros de neve fortes",
  95: "Trovoada",
  96: "Trovoada com granizo fraco",
  99: "Trovoada com granizo forte",
};

const CATEGORY_BY_CODE: Record<number, IconCategory> = {
  0: "sun",
  1: "sun-cloud",
  2: "sun-cloud",
  3: "cloud",
  45: "fog",
  48: "fog",
  51: "drizzle",
  53: "drizzle",
  55: "drizzle",
  56: "drizzle",
  57: "drizzle",
  61: "rain-light",
  63: "rain-light",
  65: "rain-heavy",
  66: "rain-heavy",
  67: "rain-heavy",
  71: "snow",
  73: "snow",
  75: "snow",
  77: "snow",
  80: "rain-light",
  81: "rain-light",
  82: "rain-heavy",
  85: "snow",
  86: "snow",
  95: "storm",
  96: "storm",
  99: "storm",
};

export function wmoIconCategory(code: number): IconCategory {
  return CATEGORY_BY_CODE[code] ?? "unknown";
}

export function wmoDescription(code: number): string {
  return WMO_DESCRIPTIONS[code] ?? "—";
}

// Maps an Open-Meteo WMO code to the closest IPMA idWeatherType code, so
// the whole app (icons, PT descriptions) can run through a single pipeline
// (data/weatherTypes.ts) regardless of which source supplied the point.
const WMO_TO_IPMA_TYPE: Record<number, number> = {
  0: 1, // Céu limpo
  1: 2, // Céu pouco nublado
  2: 2,
  3: 4, // Céu muito nublado ou encoberto
  45: 17, // Nevoeiro
  48: 17,
  51: 15, // Chuvisco
  53: 15,
  55: 15,
  56: 15,
  57: 15,
  61: 10, // Chuva fraca
  63: 9, // Chuva/aguaceiros
  65: 11, // Chuva forte
  66: 10,
  67: 11,
  71: 18, // Neve
  73: 18,
  75: 18,
  77: 18,
  80: 6, // Aguaceiros/chuva
  81: 6,
  82: 8, // Aguaceiros/chuva fortes
  85: 28, // Aguaceiros de neve
  86: 28,
  95: 19, // Trovoada
  96: 19,
  99: 19,
};

export function wmoToIpmaWeatherType(code: number): number {
  return WMO_TO_IPMA_TYPE[code] ?? 0;
}
