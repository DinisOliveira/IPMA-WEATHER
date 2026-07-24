import type { IconCategory } from "../types";

// Source: https://api.ipma.pt/open-data/weather-type-classe.json
export const WEATHER_TYPES: Record<number, string> = {
  [-99]: "—",
  0: "Sem informação",
  1: "Céu limpo",
  2: "Céu pouco nublado",
  3: "Céu parcialmente nublado",
  4: "Céu muito nublado ou encoberto",
  5: "Céu nublado por nuvens altas",
  6: "Aguaceiros/chuva",
  7: "Aguaceiros/chuva fracos",
  8: "Aguaceiros/chuva fortes",
  9: "Chuva/aguaceiros",
  10: "Chuva fraca ou chuvisco",
  11: "Chuva/aguaceiros forte",
  12: "Períodos de chuva",
  13: "Períodos de chuva fraca",
  14: "Períodos de chuva forte",
  15: "Chuvisco",
  16: "Neblina",
  17: "Nevoeiro ou nuvens baixas",
  18: "Neve",
  19: "Trovoada",
  20: "Aguaceiros e possibilidade de trovoada",
  21: "Granizo",
  22: "Geada",
  23: "Chuva e possibilidade de trovoada",
  24: "Nebulosidade convectiva",
  25: "Céu com períodos de muito nublado",
  26: "Nevoeiro",
  27: "Céu nublado",
  28: "Aguaceiros de neve",
  29: "Chuva e neve",
  30: "Chuva e neve",
};

// classWindSpeed: 1=fraco, 2=moderado, 3=forte, 4=muito forte
export const WIND_CLASS: Record<number, string> = {
  1: "fraco",
  2: "moderado",
  3: "forte",
  4: "muito forte",
};

const CATEGORY_BY_TYPE: Record<number, IconCategory> = {
  1: "sun",
  2: "sun-cloud",
  3: "sun-cloud",
  25: "sun-cloud",
  4: "cloud",
  5: "cloud",
  24: "cloud",
  27: "cloud",
  16: "fog",
  17: "fog",
  26: "fog",
  15: "drizzle",
  6: "rain-light",
  7: "rain-light",
  9: "rain-light",
  10: "rain-light",
  12: "rain-light",
  13: "rain-light",
  8: "rain-heavy",
  11: "rain-heavy",
  14: "rain-heavy",
  19: "storm",
  20: "storm",
  23: "storm",
  18: "snow",
  28: "snow",
  29: "snow",
  30: "snow",
  21: "hail",
  22: "frost",
};

export function iconCategory(idWeatherType: number): IconCategory {
  return CATEGORY_BY_TYPE[idWeatherType] ?? "unknown";
}

export function weatherDescription(idWeatherType: number): string {
  return WEATHER_TYPES[idWeatherType] ?? "—";
}

export function windLabel(classWindSpeed: number): string {
  return WIND_CLASS[classWindSpeed] ?? "";
}
