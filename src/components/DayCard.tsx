import type { CityForecastDay } from "../types";
import WeatherIcon from "./WeatherIcon";
import { iconCategory, weatherDescription, windLabel } from "../data/weatherTypes";
import { formatDayLabel, formatShortDate, round } from "../lib/format";

interface Props {
  day: CityForecastDay;
  isToday: boolean;
}

export default function DayCard({ day, isToday }: Props) {
  const category = iconCategory(day.idWeatherType);

  return (
    <div className={"daycard" + (isToday ? " today" : "")}>
      <div className="dow">{formatDayLabel(day.forecastDate)}</div>
      <div className="ddate">{formatShortDate(day.forecastDate)}</div>
      <WeatherIcon category={category} className="icon" />
      <div className="temps">
        <span className="tmax">{round(day.tMax)}°</span>
        <span className="tmin">{round(day.tMin)}°</span>
      </div>
      <div className="wtype">{weatherDescription(day.idWeatherType)}</div>
      <div className="meta">
        <span>{round(day.precipitaProb)}% chuva</span>
        <span>-</span>
        <span>
          vento {windLabel(day.classWindSpeed)} {day.predWindDir}
        </span>
      </div>
    </div>
  );
}
