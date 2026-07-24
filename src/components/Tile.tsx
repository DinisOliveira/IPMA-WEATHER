import type { AggregatedForecastEntry, Location } from "../types";
import WeatherIcon from "./WeatherIcon";
import { iconCategory } from "../data/weatherTypes";
import { round } from "../lib/format";

interface Props {
  location: Location;
  entry: AggregatedForecastEntry;
  onSelect: (location: Location) => void;
}

export default function Tile({ location, entry, onSelect }: Props) {
  const category = iconCategory(entry.idWeatherType);

  return (
    <div className="tile">
      <WeatherIcon category={category} className="icon" />
      <div className="place">{location.name}</div>
      <div className="temps">
        <span className="tmax">{round(entry.tMax)}°</span> <span className="tmin">{round(entry.tMin)}°</span>
      </div>
      <div className="precip">{round(entry.precipitaProb)}% chuva</div>
      <button
        className="goto"
        aria-label={`Ver previsão de 5 dias para ${location.name}`}
        onClick={() => onSelect(location)}
      />
    </div>
  );
}
