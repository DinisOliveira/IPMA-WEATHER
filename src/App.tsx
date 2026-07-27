import { useState } from "react";
import type { ForecastTarget, Location, TabKey } from "./types";
import { findLocation, DEFAULT_LOCATION_ID } from "./data/locations";
import TopNav from "./components/Tabs";
import CityView from "./components/CityView";
import MosaicView from "./components/MosaicView";
import SideBar from "./components/SideBar";

const DEFAULT_LOCATION = findLocation(DEFAULT_LOCATION_ID)!;

const DEFAULT_TARGET: ForecastTarget = {
  name: DEFAULT_LOCATION.name,
  region: DEFAULT_LOCATION.region,
  location: DEFAULT_LOCATION,
};

export default function App() {
  const [target, setTarget] = useState<ForecastTarget>(DEFAULT_TARGET);
  const [tab, setTab] = useState<TabKey>("city");
  const [sidebarExpanded, setSidebarExpanded] = useState(true);

  function selectTarget(nextTarget: ForecastTarget) {
    setTarget(nextTarget);
    setTab("city");
    setSidebarExpanded(false);
  }

  function selectCity(location: Location) {
    selectTarget({
      name: location.name,
      region: location.region,
      location,
    });
  }

  return (
    <div className={"app-shell" + (sidebarExpanded ? " app-shell-search" : "") }>
      {!sidebarExpanded && (
        <header className="app-bar">
          <div className="app-bar-titles">
            <span className="app-bar-eyebrow">IPMA · Open-Meteo</span>
            {/* <h1 className="app-bar-title">Previsão:</h1> */}
          </div>
        </header>
      )}

      {!sidebarExpanded && (
        <div className="top-controls">
          <TopNav active={tab} onChange={setTab} />
          {tab === "city" && (
            <button
              type="button"
              className="sidebar-launcher"
              onClick={() => setSidebarExpanded(true)}
              aria-expanded={sidebarExpanded}
              aria-label="Abrir pesquisa"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M4 6h16" strokeLinecap="round" />
                <path d="M4 12h10" strokeLinecap="round" />
                <path d="M4 18h16" strokeLinecap="round" />
                <path d="M9 8l-4 4 4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>
      )}

      {tab === "city" && sidebarExpanded && <SideBar target={target} onSelect={selectTarget} />}

      <div className={"app-layout" + (tab === "city" && sidebarExpanded ? " sidebar-expanded" : " sidebar-collapsed")}>
        <main aria-hidden={sidebarExpanded}>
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
    </div>
  );
}
