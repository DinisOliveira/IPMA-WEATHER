import type { CityForecastDay, CityForecastResponse, IpmaAggregateEntry, UnifiedHourPoint } from "../types";

// Verified against a live example: Oeiras (distrito Lisboa=11, concelho
// Oeiras=10 -> codigoine 1110) maps to globalIdLocal 1111000 on
// https://api.ipma.pt/public-data/forecast/aggregate/1111000.json
// Formula: globalIdLocal = 1_000_000 + codigoine * 100
// Only reliable for mainland Portugal (INE distrito codes 01-18); Madeira
// and the Açores use a different numbering IPMA applies internally, so
// this deliberately returns null for those and lets the caller fall back
// to Open-Meteo instead of guessing.
export function globalIdLocalFromCodigoIne(codigoine: number): number | null {
  const distrito = Math.floor(codigoine / 100);
  if (distrito < 1 || distrito > 18) return null;
  return 1_000_000 + codigoine * 100;
}

export async function fetchIpmaAggregate(
  globalIdLocal: number,
  signal?: AbortSignal,
): Promise<IpmaAggregateEntry[]> {
  const res = await fetch(
    `https://api.ipma.pt/public-data/forecast/aggregate/${globalIdLocal}.json`,
    { signal },
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as IpmaAggregateEntry[];
}

export function toUnifiedPoints(entries: IpmaAggregateEntry[]): UnifiedHourPoint[] {
  return entries
    .filter((e) => e.idPeriodo === 1 || e.idPeriodo === 3)
    .map((e) => {
      const precip =
        e.probabilidadePrecipita === undefined || Number(e.probabilidadePrecipita) === -99
          ? null
          : Number(e.probabilidadePrecipita);
      return {
        time: e.dataPrev.slice(0, 16),
        temperature: Number(e.tMed),
        precipitationProbability: precip,
        idWeatherType: e.idTipoTempo,
        windSpeed: e.ffVento !== undefined ? Number(e.ffVento) : null,
        windDirection: e.ddVento ?? null,
      };
    })
    .sort((a, b) => a.time.localeCompare(b.time));
}

export function toDailyForecastResponse(
  entries: IpmaAggregateEntry[],
  fallbackCoordinates?: { latitude: number; longitude: number },
): CityForecastResponse | null {
  const dailyEntries = entries
    .filter((entry) => entry.idPeriodo === 24 && entry.tMin !== undefined && entry.tMax !== undefined)
    .sort((a, b) => a.dataPrev.localeCompare(b.dataPrev))
    .slice(0, 5);

  if (dailyEntries.length === 0) {
    return null;
  }

  const data: CityForecastDay[] = dailyEntries.map((entry) => ({
    forecastDate: entry.dataPrev.slice(0, 10),
    precipitaProb: sanitizePrecipitation(entry.probabilidadePrecipita),
    tMin: entry.tMin ?? "0",
    tMax: entry.tMax ?? "0",
    predWindDir: entry.ddVento ?? "",
    idWeatherType: entry.idTipoTempo,
    classWindSpeed: entry.idFfxVento ?? 0,
    longitude: fallbackCoordinates ? String(fallbackCoordinates.longitude) : "0",
    latitude: fallbackCoordinates ? String(fallbackCoordinates.latitude) : "0",
  }));

  return {
    owner: "IPMA",
    country: "Portugal",
    data,
    globalIdLocal: dailyEntries[0].globalIdLocal,
    dataUpdate: dailyEntries[0].dataUpdate,
  };
}

function sanitizePrecipitation(value?: string): string {
  if (value === undefined || Number(value) === -99) return "0";
  return value;
}
