# Mosaico — previsão do tempo IPMA (React + TypeScript)

A Vite + React + TypeScript rewrite of the same app: Portuguese weather forecasts from
[IPMA](https://api.ipma.pt/)'s free open-data API, fetched directly from the browser — no backend.

**Features**
- Search/browse any of city/locality in Portugal for
- Hourly and 5-day forecast for the selected city/locality
- "Visão Geral" — the 3-day aggregated forecast (today / tomorrow / day after) for
  every location at once, in an azulejo-tile grid; click a tile to jump to that city's 5-day view and hourly view

## How the hourly forecast actually works

IPMA's *documented* open-data API (`api.ipma.pt/open-data/...`) only has daily forecasts for 34
fixed points. But IPMA's own website (ipma.pt) uses a second, undocumented endpoint to power its
"10 dias e horária" page:

```
https://api.ipma.pt/public-data/forecast/aggregate/{globalIdLocal}.json
```

This returns real hourly (next ~2 days) forecasts, keyed by a
**municipality**-level ID rather than the 34-point daily list — e.g. Oeiras is `1111000`. The ID
follows a computable pattern confirmed against that live example: it's `1,000,000 + codigoine*100`,
where `codigoine` is the municipality's official INE code (distrito × 100 + concelho, both
standard 2-digit codes). The app looks up `codigoine` for the requested município via
[GeoAPI.pt](https://geoapi.pt/), computes the ID, and calls IPMA directly.

This only works for mainland Portugal (INE distrito codes 01–18). For anything it can't resolve —
Madeira, the Açores, a freguesia name instead of a município, a typo — the app automatically falls
back to **[Open-Meteo](https://open-meteo.com/)**, so the tab never simply fails. The little note above the daily and hourly view tells you which of the two actually answered.

Because the aggregate endpoint isn't documented or officially supported by IPMA, treat it as
best-effort: it could change or disappear without notice, in which case the app will just always
fall back to Open-Meteo.

## Project structure

```
src/
  types.ts                    API response & domain types (IPMA daily/aggregate + Open-Meteo)
  data/locations.ts           static list of the 34 IPMA daily-forecast locations
  data/weatherTypes.ts        IPMA weather-type descriptions, wind labels, icon mapping
  data/wmoWeatherCodes.ts     Open-Meteo/WMO code descriptions + remap to IPMA weather types
  lib/format.ts                date/text formatting helpers
  lib/geoApiPt.ts              GeoAPI.pt client: município name -> INE codigoine
  lib/ipmaAggregate.ts         IPMA public-data aggregate-endpoint client + ID computation
  lib/openMeteo.ts             Open-Meteo geocoding + hourly forecast fetchers (fallback)
  lib/useCityForecast.ts       hook: fetch 5-day IPMA forecast for one city
  lib/useAggregatedDay.ts      hook: fetch all-cities IPMA forecast for one day
  lib/useHourlySmart.ts        hook: IPMA-first hourly forecast with Open-Meteo fallback
  components/                  SearchBox, QuickChips, Tabs, CityView, DayCard,
                                MosaicView, DayPicker, Tile, HourlyView, HourCard,
                                LocalitySearch, WeatherIcon
  App.tsx, main.tsx, index.css
```

## Run locally

Requires Node 18+.

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build      # type-checks and builds to dist/
npm run preview    # preview the production build locally
```

## Notes

- All forecast data comes live from `api.ipma.pt`, fetched client-side — nothing to host or pay for beyond GitHub Pages itself.
- The 34-location list and weather-type descriptions are embedded in the code (stable IPMA reference tables); forecast numbers are always fetched live, with loading and error states handled per view.
- IPMA's terms of use ask (not require) that you email webmaster@ipma.pt to mention you're using the API, for their own statistics.
