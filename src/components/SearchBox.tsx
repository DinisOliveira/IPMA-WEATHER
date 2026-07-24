import { useEffect, useRef, useState } from "react";
import type { ForecastTarget, GeocodeResult, Location } from "../types";
import { LOCATIONS } from "../data/locations";
import { normalize } from "../lib/format";
import { geocodeLocality } from "../lib/openMeteo";

interface Props {
  onSelect: (target: ForecastTarget) => void;
}

interface SearchResult {
  id: string;
  label: string;
  detail: string;
  target: ForecastTarget;
  source: "ipma" | "open-meteo";
}

export default function SearchBox({ onSelect }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [remoteResults, setRemoteResults] = useState<GeocodeResult[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const trimmed = query.trim();
  const localMatches: Location[] = trimmed
    ? LOCATIONS.filter((l) => normalize(l.name).includes(normalize(trimmed))).slice(0, 8)
    : [];

  useEffect(() => {
    if (trimmed.length < 2) {
      setRemoteResults([]);
      setStatus("idle");
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => {
      setStatus("loading");
      geocodeLocality(trimmed, controller.signal)
        .then((results) => {
          setRemoteResults(results);
          setStatus("idle");
        })
        .catch((err: unknown) => {
          if (err instanceof DOMException && err.name === "AbortError") return;
          setStatus("error");
        });
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [trimmed]);

  const results = mergeResults(localMatches, remoteResults);

  function pick(target: ForecastTarget) {
    onSelect(target);
    setQuery("");
    setOpen(false);
  }

  return (
    <div className="search-wrap" ref={wrapRef}>
      <div className="search-box">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Procurar uma Cidade ou Localidade "
          autoComplete="on"
          aria-label="Procurar cidade"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => trimmed && setOpen(true)}
        />
      </div>

      {open && trimmed && (
        <div className="suggestions open" role="listbox">
          {status === "loading" && <div className="suggestions-empty">A procurar…</div>}
          {status === "error" && (
            <div className="suggestions-empty">Não foi possível pesquisar localidades agora.</div>
          )}
          {status === "idle" && results.length === 0 ? (
            <div className="suggestions-empty">Sem resultados.</div>
          ) : (
            results.map((result) => (
              <button key={result.id} role="option" onClick={() => pick(result.target)}>
                {result.label} <small>{result.detail}</small>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function mergeResults(localMatches: Location[], remoteResults: GeocodeResult[]): SearchResult[] {
  const byKey = new Set<string>();

  const localResults = localMatches.map((location) => ({
    id: `ipma-${location.id}`,
    label: location.name,
    detail: `${location.region} · IPMA diário + horário`,
    source: "ipma" as const,
    target: {
      name: location.name,
      region: location.region,
      location,
    },
  }));

  for (const result of localResults) {
    byKey.add(normalize(result.label));
  }

  const placeResults = remoteResults
    .filter((result) => !byKey.has(normalize(result.name)))
    .map((result) => ({
      id: `geo-${result.id}`,
      label: result.name,
      detail: [result.admin2, result.admin1].filter(Boolean).join(", ") || "Portugal",
      source: "open-meteo" as const,
      target: {
        name: result.name,
        region: [result.admin2, result.admin1].filter(Boolean).join(", ") || "Portugal",
        geocode: result,
      },
    }));

  return [...localResults, ...placeResults].slice(0, 8);
}
