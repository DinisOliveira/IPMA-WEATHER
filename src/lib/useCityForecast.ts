import { useEffect, useState } from "react";
import type { CityForecastResponse } from "../types";

export type FetchState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };

export function useCityForecast(locationId: number): FetchState<CityForecastResponse> {
  const [state, setState] = useState<FetchState<CityForecastResponse>>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });

    fetch(
      `https://api.ipma.pt/open-data/forecast/meteorology/cities/daily/${locationId}.json`,
      { signal: controller.signal },
    )
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<CityForecastResponse>;
      })
      .then((data) => setState({ status: "success", data }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const message = err instanceof Error ? err.message : "erro desconhecido";
        setState({ status: "error", message });
      });

    return () => controller.abort();
  }, [locationId]);

  return state;
}
