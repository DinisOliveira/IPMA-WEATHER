import type { ForecastTarget, Location } from "../types";
import { LOCATIONS, QUICK_PICK_NAMES } from "../data/locations";

interface Props {
  currentCityId?: number;
  onSelect: (target: ForecastTarget) => void;
}

export default function QuickChips({ currentCityId, onSelect }: Props) {
  const chips = QUICK_PICK_NAMES.map((name) => LOCATIONS.find((l) => l.name === name)).filter(
    (l): l is Location => Boolean(l),
  );

  return (
    <div className="chips">
      {chips.map((loc) => (
        <button
          key={loc.id}
          className={"chip" + (loc.id === currentCityId ? " active" : "")}
          onClick={() =>
            onSelect({
              name: loc.name,
              region: loc.region,
              location: loc,
            })
          }
        >
          {loc.name}
        </button>
      ))}
    </div>
  );
}
