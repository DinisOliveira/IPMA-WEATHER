import type { IconCategory } from "../types";

interface Props {
  category: IconCategory;
  className?: string;
}

const STROKE = {
  stroke: "currentColor",
  fill: "none",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function CloudPath({ d }: { d: string }) {
  return <path d={d} {...STROKE} />;
}

export default function WeatherIcon({ category, className }: Props) {
  return (
    <svg
      className={className ?? "icon"}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {category === "sun" && (
        <>
          <circle cx="12" cy="12" r="4.2" {...STROKE} />
          <g {...STROKE}>
            <line x1="12" y1="1.5" x2="12" y2="4" />
            <line x1="12" y1="20" x2="12" y2="22.5" />
            <line x1="1.5" y1="12" x2="4" y2="12" />
            <line x1="20" y1="12" x2="22.5" y2="12" />
            <line x1="4.2" y1="4.2" x2="6" y2="6" />
            <line x1="18" y1="18" x2="19.8" y2="19.8" />
            <line x1="4.2" y1="19.8" x2="6" y2="18" />
            <line x1="18" y1="6" x2="19.8" y2="4.2" />
          </g>
        </>
      )}

      {category === "sun-cloud" && (
        <>
          <circle cx="8" cy="8" r="3.4" {...STROKE} />
          <CloudPath d="M4 17.5h11a3.6 3.6 0 0 0 .5-7.16A5 5 0 0 0 6.2 12.4 3.4 3.4 0 0 0 4 17.5Z" />
        </>
      )}

      {category === "cloud" && (
        <CloudPath d="M6 18h12a4 4 0 0 0 .6-7.95A6 6 0 0 0 7 11 4.3 4.3 0 0 0 6 18Z" />
      )}

      {category === "fog" && (
        <>
          <CloudPath d="M5 10h9a3.4 3.4 0 1 0-1-6.6A4.6 4.6 0 0 0 4.5 8.3" />
          <line x1="3" y1="14" x2="21" y2="14" {...STROKE} />
          <line x1="3" y1="18" x2="18" y2="18" {...STROKE} />
          <line x1="6" y1="10" x2="2.5" y2="10" {...STROKE} />
        </>
      )}

      {category === "drizzle" && (
        <>
          <CloudPath d="M6 12.5h11a3.6 3.6 0 0 0 .5-7.16A5 5 0 0 0 6.2 6.9 3.4 3.4 0 0 0 6 12.5Z" />
          <g {...STROKE}>
            <line x1="8" y1="16" x2="7" y2="19" />
            <line x1="12" y1="16" x2="11" y2="19" />
            <line x1="16" y1="16" x2="15" y2="19" />
          </g>
        </>
      )}

      {category === "rain-light" && (
        <>
          <CloudPath d="M6 12h11a3.6 3.6 0 0 0 .5-7.16A5 5 0 0 0 6.2 6.4 3.4 3.4 0 0 0 6 12Z" />
          <g {...STROKE}>
            <line x1="8" y1="15.5" x2="6.5" y2="20" />
            <line x1="12.5" y1="15.5" x2="11" y2="20" />
            <line x1="17" y1="15.5" x2="15.5" y2="20" />
          </g>
        </>
      )}

      {category === "rain-heavy" && (
        <>
          <CloudPath d="M6 11h11a3.6 3.6 0 0 0 .5-7.16A5 5 0 0 0 6.2 5.4 3.4 3.4 0 0 0 6 11Z" />
          <g {...STROKE} strokeWidth={2}>
            <line x1="7.5" y1="14.5" x2="5.5" y2="21" />
            <line x1="12.5" y1="14.5" x2="10.5" y2="21" />
            <line x1="17.5" y1="14.5" x2="15.5" y2="21" />
          </g>
        </>
      )}

      {category === "storm" && (
        <>
          <CloudPath d="M6 11h10.5a3.6 3.6 0 0 0 .4-7.16A5 5 0 0 0 6.2 5.4 3.4 3.4 0 0 0 6 11Z" />
          <path d="M13 13l-3.4 5.2h3L11 22l5-6.4h-3.2Z" fill="currentColor" stroke="none" />
        </>
      )}

      {category === "snow" && (
        <>
          <CloudPath d="M6 11h11a3.6 3.6 0 0 0 .5-7.16A5 5 0 0 0 6.2 5.4 3.4 3.4 0 0 0 6 11Z" />
          <g {...STROKE}>
            <line x1="8" y1="15" x2="8" y2="21" />
            <line x1="5.3" y1="16.5" x2="10.7" y2="19.5" />
            <line x1="10.7" y1="16.5" x2="5.3" y2="19.5" />
            <line x1="16" y1="15" x2="16" y2="21" />
            <line x1="13.3" y1="16.5" x2="18.7" y2="19.5" />
            <line x1="18.7" y1="16.5" x2="13.3" y2="19.5" />
          </g>
        </>
      )}

      {category === "hail" && (
        <>
          <CloudPath d="M6 11h11a3.6 3.6 0 0 0 .5-7.16A5 5 0 0 0 6.2 5.4 3.4 3.4 0 0 0 6 11Z" />
          <g fill="currentColor" stroke="none">
            <circle cx="8" cy="17" r="1.3" />
            <circle cx="12.5" cy="19.5" r="1.3" />
            <circle cx="16" cy="17" r="1.3" />
          </g>
        </>
      )}

      {category === "frost" && (
        <>
          <CloudPath d="M6 11h11a3.6 3.6 0 0 0 .5-7.16A5 5 0 0 0 6.2 5.4 3.4 3.4 0 0 0 6 11Z" />
          <g {...STROKE}>
            <line x1="12" y1="14.5" x2="12" y2="21.5" />
            <line x1="9" y1="16" x2="15" y2="20" />
            <line x1="15" y1="16" x2="9" y2="20" />
          </g>
        </>
      )}

      {category === "unknown" && (
        <>
          <circle cx="12" cy="12" r="9" {...STROKE} />
          <text
            x="12"
            y="16.5"
            textAnchor="middle"
            fontSize="11"
            fill="currentColor"
            stroke="none"
            fontFamily="IBM Plex Mono, monospace"
          >
            ?
          </text>
        </>
      )}
    </svg>
  );
}
