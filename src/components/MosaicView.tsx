import { useState } from "react";
import type { Location } from "../types";
import { useAggregatedDay } from "../lib/useAggregatedDay";
import { findLocation } from "../data/locations";
import { formatShortDate, formatUpdated } from "../lib/format";
import DayPicker from "./DayPicker";
import Tile from "./Tile";

interface Props {
  onSelectCity: (location: Location) => void;
}

export default function MosaicView({ onSelectCity }: Props) {
  const [dayIndex, setDayIndex] = useState(0);
  const state = useAggregatedDay(dayIndex);

  return (
    <section className="view active">
      <DayPicker active={dayIndex} onChange={setDayIndex} />

      {state.status === "success" && (
        <p className="updated">
          {formatUpdated(state.data.dataUpdate)}
          {state.data.forecastDate ? ` · previsão para ${formatShortDate(state.data.forecastDate)}` : ""}
        </p>
      )}
      {state.status !== "success" && <p className="updated" />}

      {state.status === "loading" && <div className="loading">A carregar mosaico…</div>}

      {state.status === "error" && (
        <div className="error">
          Não foi possível obter os dados agregados ({state.message}). Tente novamente dentro de
          momentos.
        </div>
      )}

      {state.status === "success" && state.data.data.length === 0 && (
        <div className="empty">Sem dados agregados disponíveis para este dia.</div>
      )}

      {state.status === "success" && state.data.data.length > 0 && (
        <div className="mosaic">
          {state.data.data
            .map((entry) => ({ entry, location: findLocation(entry.globalIdLocal) }))
            .filter((x): x is { entry: typeof x.entry; location: Location } => Boolean(x.location))
            .sort((a, b) => a.location.name.localeCompare(b.location.name))
            .map(({ entry, location }) => (
              <Tile key={location.id} location={location} entry={entry} onSelect={onSelectCity} />
            ))}
        </div>
      )}
    </section>
  );
}
