import { useEffect, useState } from "react";
import type { AggregatedDayResponse } from "../types";
import type { FetchState } from "./useCityForecast";

export function useAggregatedDay(dayIndex: number): FetchState<AggregatedDayResponse> {
  const [state, setState] = useState<FetchState<AggregatedDayResponse>>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });

    fetch(
      `https://api.ipma.pt/open-data/forecast/meteorology/cities/daily/hp-daily-forecast-day${dayIndex}.json`,
      { signal: controller.signal },
    )
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<AggregatedDayResponse>;
      })
      .then((data) => setState({ status: "success", data }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const message = err instanceof Error ? err.message : "erro desconhecido";
        setState({ status: "error", message });
      });

    return () => controller.abort();
  }, [dayIndex]);

  return state;
}
