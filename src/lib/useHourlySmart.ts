import { useEffect, useRef, useState } from "react";
import type { ForecastTarget, GeocodeResult, HourlySource, UnifiedHourPoint } from "../types";
import type { FetchState } from "./useCityForecast";
import { lookupMunicipio } from "./geoApiPt";
import { globalIdLocalFromCodigoIne, fetchIpmaAggregate, toUnifiedPoints as toUnifiedFromIpma } from "./ipmaAggregate";
import { fetchHourlyForecast, geocodeLocality, toUnifiedPoints as toUnifiedFromOpenMeteo } from "./openMeteo";

export interface HourlyResult {
  source: HourlySource;
  points: UnifiedHourPoint[];
}

export function useHourlySmart(target: ForecastTarget | null): FetchState<HourlyResult> {
  const [state, setState] = useState<FetchState<HourlyResult>>({ status: "loading" });
  const requestId = useRef(0);

  useEffect(() => {
    if (!target) return;
    const activeTarget = target;
    const myId = ++requestId.current;
    setState({ status: "loading" });

    async function run() {
      // 1) Try to resolve to a real IPMA municipality dataset.
      try {
        const directGlobalIdLocal = activeTarget.location?.id;
        if (directGlobalIdLocal) {
          const entries = await fetchIpmaAggregate(directGlobalIdLocal);
          const points = toUnifiedFromIpma(entries);
          if (points.length > 0) {
            if (requestId.current === myId) {
              setState({ status: "success", data: { source: "ipma", points } });
            }
            return;
          }
        }

        if (activeTarget.geocode) {
          const municipioName = activeTarget.geocode.admin2 ?? activeTarget.geocode.name;
          const municipio = await lookupMunicipio(municipioName);
          if (municipio) {
            const globalIdLocal = globalIdLocalFromCodigoIne(municipio.codigoine);
            if (globalIdLocal !== null) {
              const entries = await fetchIpmaAggregate(globalIdLocal);
              const points = toUnifiedFromIpma(entries);
              if (points.length > 0) {
                if (requestId.current === myId) {
                  setState({ status: "success", data: { source: "ipma", points } });
                }
                return;
              }
            }
          }
        }
      } catch {
        // fall through to Open-Meteo below
      }

      // 2) Fallback: Open-Meteo, keyed by lat/lon (works for any place,
      // including freguesias and the islands).
      try {
        const place = await resolveGeocodeTarget(activeTarget);
        const result = await fetchHourlyForecast(place.latitude, place.longitude);
        const points = toUnifiedFromOpenMeteo(result);
        if (requestId.current === myId) {
          setState({ status: "success", data: { source: "open-meteo", points } });
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "erro desconhecido";
        if (requestId.current === myId) {
          setState({ status: "error", message });
        }
      }
    }

    run();
  }, [target]);

  return state;
}

async function resolveGeocodeTarget(target: ForecastTarget): Promise<GeocodeResult> {
  if (target.geocode) return target.geocode;
  if (!target.location) throw new Error("local sem coordenadas");

  const results = await geocodeLocality(target.location.name);
  const match = results.find((result) => result.name === target.location!.name) ?? results[0];
  if (!match) throw new Error("não foi possível resolver a localidade");
  return match;
}
