# Mosaico — previsão do tempo IPMA (React + TypeScript)

A Vite + React + TypeScript rewrite of the same app: Portuguese weather forecasts from
[IPMA](https://api.ipma.pt/)'s free open-data API, fetched directly from the browser — no backend.

**Features**
- Search/browse any of the 34 locations IPMA publishes daily forecasts for
- 5-day forecast for a selected city
- "Portugal em mosaico" — the 3-day aggregated forecast (today / tomorrow / day after) for
  every location at once, in an azulejo-tile grid; click a tile to jump to that city's 5-day view
- "Previsão horária" — real hourly (and 3-hourly) forecast for **any Portuguese município**,
  sourced directly from IPMA, not just district capitals: Oeiras, Cascais, Sintra, etc.

## How the hourly forecast actually works

IPMA's *documented* open-data API (`api.ipma.pt/open-data/...`) only has daily forecasts for 34
fixed points. But IPMA's own website (ipma.pt) uses a second, undocumented endpoint to power its
"10 dias e horária" page:

```
https://api.ipma.pt/public-data/forecast/aggregate/{globalIdLocal}.json
```

This returns real hourly (next ~2 days) and 3-hourly (days 3–9) forecasts, keyed by a
**municipality**-level ID rather than the 34-point daily list — e.g. Oeiras is `1111000`. The ID
follows a computable pattern confirmed against that live example: it's `1,000,000 + codigoine*100`,
where `codigoine` is the municipality's official INE code (distrito × 100 + concelho, both
standard 2-digit codes). The app looks up `codigoine` for the requested município via
[GeoAPI.pt](https://geoapi.pt/) (free, keyless), computes the ID, and calls IPMA directly.

This only works for mainland Portugal (INE distrito codes 01–18). For anything it can't resolve —
Madeira, the Açores, a freguesia name instead of a município, a typo — the app automatically falls
back to **[Open-Meteo](https://open-meteo.com/)** (free, keyless, geocodes any place name and
returns an hourly forecast), so the tab never simply fails. The little note above the hourly view
tells you which of the two actually answered.

Because the aggregate endpoint isn't documented or officially supported by IPMA, treat it as
best-effort: it could change or disappear without notice, in which case the app will just always
fall back to Open-Meteo. The city and mosaic tabs are unaffected either way — they only ever use
the stable, documented `open-data` API.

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

## Deploy to GitHub Pages (free)

This repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds the
app and publishes it automatically on every push to `main` — no `gh-pages` branch or manual
build step needed.

1. **Set the base path.** In `vite.config.ts`, set `base` to match your repo name:
   ```ts
   base: "/your-repo-name/",
   ```
   (If you're deploying to a user/organization root site or a custom domain, use `base: "/"` instead.)

2. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. On GitHub: go to **Settings → Pages**, and under **Build and deployment → Source**, choose
   **GitHub Actions**. (You only need to do this once — the workflow file handles the rest.)

4. The included workflow will run automatically, build the app, and deploy it. After a minute or
   two your site will be live at:
   `https://<your-username>.github.io/<your-repo>/`

Every future push to `main` redeploys automatically.

## Notes

- All forecast data comes live from `api.ipma.pt`, fetched client-side — nothing to host or pay for beyond GitHub Pages itself.
- The 34-location list and weather-type descriptions are embedded in the code (stable IPMA reference tables); forecast numbers are always fetched live, with loading and error states handled per view.
- IPMA's terms of use ask (not require) that you email webmaster@ipma.pt to mention you're using the API, for their own statistics.
