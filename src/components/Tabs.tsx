import type { ReactElement } from "react";
import type { TabKey } from "../types";

interface Props {
  active: TabKey;
  onChange: (tab: TabKey) => void;
}

const ICONS: Record<TabKey, ReactElement> = {
  city: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 21V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v16" />
      <path d="M13 21V9a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v12" />
      <line x1="3" y1="21" x2="21" y2="21" />
      <line x1="7.5" y1="7" x2="7.5" y2="7.01" />
      <line x1="10.5" y1="7" x2="10.5" y2="7.01" />
      <line x1="7.5" y1="11" x2="7.5" y2="11.01" />
      <line x1="10.5" y1="11" x2="10.5" y2="11.01" />
      <line x1="7.5" y1="15" x2="7.5" y2="15.01" />
      <line x1="10.5" y1="15" x2="10.5" y2="15.01" />
      <line x1="17" y1="12" x2="17" y2="12.01" />
      <line x1="17" y1="16" x2="17" y2="16.01" />
    </svg>
  ),
  mosaic: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
};

const TABS: { key: TabKey; label: string }[] = [
  { key: "city", label: "Previsão" },
  { key: "mosaic", label: "Visão Geral" },
];

export default function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="bottom-nav" role="tablist" aria-label="Navegação principal">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          role="tab"
          aria-selected={active === tab.key}
          className={"nav-item" + (active === tab.key ? " active" : "")}
          onClick={() => onChange(tab.key)}
        >
          <span className="nav-icon-wrap">{ICONS[tab.key]}</span>
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
