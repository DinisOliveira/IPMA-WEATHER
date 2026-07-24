import { useState } from "react";
import type { ForecastTarget, Location, TabKey } from "./types";
import { findLocation, DEFAULT_LOCATION_ID } from "./data/locations";
import SearchBox from "./components/SearchBox";
import QuickChips from "./components/QuickChips";
import TopNav from "./components/Tabs";
import CityView from "./components/CityView";
import MosaicView from "./components/MosaicView";

const DEFAULT_LOCATION = findLocation(DEFAULT_LOCATION_ID)!;

const DEFAULT_TARGET: ForecastTarget = {
  name: DEFAULT_LOCATION.name,
  region: DEFAULT_LOCATION.region,
  location: DEFAULT_LOCATION,
};

export default function App() {
  const [target, setTarget] = useState<ForecastTarget>(DEFAULT_TARGET);
  const [tab, setTab] = useState<TabKey>("city");

  function selectTarget(nextTarget: ForecastTarget) {
    setTarget(nextTarget);
    setTab("city");
  }

  function selectCity(location: Location) {
    selectTarget({
      name: location.name,
      region: location.region,
      location,
    });
  }

  return (
    <div className="app-shell">

      <header className="app-bar">
        <div className="app-bar-titles">
          <span className="app-bar-eyebrow">IPMA · Open-Meteo</span>
          {/* <h1 className="app-bar-title">Previsão:</h1> */}
        </div>
      </header>

      <TopNav active={tab} onChange={setTab} />
      
      {tab === "city" && (
        <div className="search-surface">
          <SearchBox onSelect={selectTarget} />
          <QuickChips currentCityId={target.location?.id} onSelect={selectTarget} />
        </div>
      )}

      <main>
        {tab === "city" && <CityView target={target} />}
        {tab === "mosaic" && <MosaicView onSelectCity={selectCity} />}

        {/* <footer>
          Previsão por cidade e Geral:{" "}
          <a href="https://api.ipma.pt/" target="_blank" rel="noopener noreferrer">
            IPMA — Instituto Português do Mar e da Atmosfera
          </a>
          , dados limitados às capitais de distrito, ilhas e alguns locais adicionais
          publicados pelo IPMA.
          <br />
          Previsão horária:{" "}
          <a href="https://www.ipma.pt/pt/otempo/prev.localidade.hora/" target="_blank" rel="noopener noreferrer">
            IPMA
          </a>{" "}
           com{" "}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
            Open-Meteo.com
          </a>{" "}
          como alternativa para localidades que o IPMA consiga resolver diretamente.
          <br />
          Este site não é afiliado do IPMA nem da Open-Meteo.
        </footer> */}

        <footer>
          <a href="https://about:blank" target="_blank" rel="noopener noreferrer">
            About
          </a>
        </footer>
      </main>

      
    </div>
  );
}
