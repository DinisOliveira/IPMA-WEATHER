import { useEffect, useRef, useState } from "react";
import type { CityForecastResponse, ForecastTarget } from "../types";
import type { FetchState } from "./useCityForecast";
import { lookupMunicipio } from "./geoApiPt";
import { fetchIpmaAggregate, globalIdLocalFromCodigoIne, toDailyForecastResponse } from "./ipmaAggregate";
import { fetchDailyForecast } from "./openMeteo";

export function useDailySmart(target: ForecastTarget | null): FetchState<CityForecastResponse> {
  const [state, setState] = useState<FetchState<CityForecastResponse>>({ status: "loading" });
  const requestId = useRef(0);

  useEffect(() => {
    if (!target) return;
    const activeTarget = target;
    const myId = ++requestId.current;
    const controller = new AbortController();
    setState({ status: "loading" });

    async function run() {
      try {
        if (activeTarget.location) {
          const res = await fetch(
            `https://api.ipma.pt/open-data/forecast/meteorology/cities/daily/${activeTarget.location.id}.json`,
            { signal: controller.signal },
          );
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = (await res.json()) as CityForecastResponse;
          if (requestId.current === myId) {
            setState({ status: "success", data });
          }
          return;
        }

        if (!activeTarget.geocode) {
          throw new Error("local sem coordenadas");
        }

        const municipioName = activeTarget.geocode.admin2 ?? activeTarget.geocode.name;
        const municipio = await lookupMunicipio(municipioName, controller.signal);
        if (municipio) {
          const globalIdLocal = globalIdLocalFromCodigoIne(municipio.codigoine);
          if (globalIdLocal !== null) {
            const entries = await fetchIpmaAggregate(globalIdLocal, controller.signal);
            const data = toDailyForecastResponse(entries, {
              latitude: activeTarget.geocode.latitude,
              longitude: activeTarget.geocode.longitude,
            });
            if (data) {
              if (requestId.current === myId) {
                setState({ status: "success", data });
              }
              return;
            }
          }
        }

        const data = await fetchDailyForecast(
          activeTarget.geocode.latitude,
          activeTarget.geocode.longitude,
          controller.signal,
        );
        if (requestId.current === myId) {
          setState({ status: "success", data });
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const message = err instanceof Error ? err.message : "erro desconhecido";
        if (requestId.current === myId) {
          setState({ status: "error", message });
        }
      }
    }

    run();
    return () => controller.abort();
  }, [target]);

  return state;
}