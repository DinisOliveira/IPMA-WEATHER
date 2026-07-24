import type { ForecastTarget, UnifiedHourPoint } from "../types";
import { useDailySmart } from "../lib/useDailySmart";
import { useHourlySmart } from "../lib/useHourlySmart";
import { formatHourDayLabel, isHourToday } from "../lib/format";
import DayCard from "./DayCard";
import HourCard from "./HourCard";

interface Props {
  target: ForecastTarget;
}

export default function CityView({ target }: Props) {
  const dailyState = useDailySmart(target);
  const hourlyState = useHourlySmart(target);
  const now = new Date();
  const nowHourIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate(),
  ).padStart(2, "0")}T${String(now.getHours()).padStart(2, "0")}:00`;

  return (
    <section className="view active">
      <div className="city-heading">
        <h2>{target.name}</h2>
        <span className="region">{target.region}</span>
      </div>


      <p className="source-note">
        {hourlyState.status === "success" && hourlyState.data.source === "ipma"
          ? "Previsão horária do IPMA para esta localidade:"
          : "Previsão horária do Open-Meteo.com para esta localidade:"}
      </p>
      
      {hourlyState.status === "loading" && (
        <div className="loading" style={{ marginTop: 24 }}>
          A carregar previsão horária…
        </div>
      )}

      {hourlyState.status === "error" && (
        <div className="error" style={{ marginTop: 24 }}>
          Não foi possível obter a previsão horária ({hourlyState.message}). Tente novamente dentro de
          momentos.
        </div>
      )}

      {hourlyState.status === "success" && (
        <HourlyTimeline points={hourlyState.data.points} nowHourIso={nowHourIso} />
      )}

      {/* {dailyState.status === "success" && (
        <p className="updated">{formatUpdated(dailyState.data.dataUpdate)}</p>
      )} */}

      <p className="source-note">
        {hourlyState.status === "success" && hourlyState.data.source === "ipma"
          ? "Previsão a 5 dias do IPMA para esta localidade:"
          : "Previsão a 5 dias do Open-Meteo.com para esta localidade:"}
      </p>
      {dailyState.status !== "success" && <p className="updated" />}

      {dailyState.status === "loading" && <div className="loading">A carregar previsão diária…</div>}

      {dailyState.status === "error" && (
        <div className="error">
          Não foi possível obter a previsão diária ({dailyState.message}). Tente novamente dentro de
          momentos.
        </div>
      )}

      

      {dailyState.status === "success" && dailyState.data.data.length === 0 && (
        <div className="empty">Sem dados de previsão disponíveis para este local neste momento.</div>
      )}

      {dailyState.status === "success" && dailyState.data.data.length > 0 && (
        <div className="forecast-row">
          {dailyState.data.data.map((day, i) => (
            <DayCard key={day.forecastDate} day={day} isToday={i === 0} />
          ))}
        </div>
      )}

      

      
    </section>
  );
}

function HourlyTimeline({
  points,
  nowHourIso,
}: {
  points: UnifiedHourPoint[];
  nowHourIso: string;
}) {
  const startIdx = points.findIndex((p) => p.time >= nowHourIso);
  const fromIdx = startIdx === -1 ? 0 : startIdx;
  const upcoming = points.slice(fromIdx, fromIdx + 36);

  if (upcoming.length === 0) {
    return <div className="empty">Sem dados horários disponíveis de momento.</div>;
  }

  let lastDayLabel = "";

  return (
    <div className="hour-row" style={{ marginTop: 20 }}>
      {upcoming.map((point) => {
        const dayLabel = formatHourDayLabel(point.time);
        const showDivider = dayLabel !== lastDayLabel;
        lastDayLabel = dayLabel;

        return (
          <div key={point.time} className="hour-slot">
            {showDivider && <div className="hour-divider">{dayLabel}</div>}
            <HourCard point={point} isNow={isHourToday(point.time) && point.time === nowHourIso} />
          </div>
        );
      })}
    </div>
  );
}
