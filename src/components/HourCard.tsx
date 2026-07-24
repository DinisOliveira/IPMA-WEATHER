import type { UnifiedHourPoint } from "../types";
import WeatherIcon from "./WeatherIcon";
import { iconCategory, weatherDescription } from "../data/weatherTypes";
import { formatHourLabel, round } from "../lib/format";

interface Props {
  point: UnifiedHourPoint;
  isNow: boolean;
}

export default function HourCard({ point, isNow }: Props) {
  const category = iconCategory(point.idWeatherType);

  return (
    <div className={"daycard" + (isNow ? " today" : "")}>
      <div className="dow">{formatHourLabel(point.time)}</div>
      <WeatherIcon category={category} className="icon" />
      <div className="temps">
        <span className="tmax">{round(point.temperature)}°</span>
      </div>
      <div className="wtype">{weatherDescription(point.idWeatherType)}</div>
      <div className="meta">
        <span>{point.precipitationProbability === null ? "0% chuva" : `${round(point.precipitationProbability)}% chuva`}</span>
        <span>
          {point.windSpeed === null ? "—" : `${round(point.windSpeed)} km/h`}
          {point.windDirection ? ` ${point.windDirection}` : ""}
        </span>
      </div>
    </div>
  );
}
