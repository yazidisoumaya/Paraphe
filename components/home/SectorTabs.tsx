"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type SectorTab = {
  name: string;
  /** Contenu du panneau, rendu par un composant serveur. */
  panel: ReactNode;
};

const PANEL_ID = "sector-panel";

/**
 * Onglets des cas d'usage (motif ARIA « tabs »).
 * Ne gère que l'onglet actif : le contenu de chaque secteur arrive déjà rendu par le serveur.
 */
export function SectorTabs({ sectors }: { sectors: SectorTab[] }) {
  const [current, setCurrent] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (current + dir + sectors.length) % sectors.length;
    setCurrent(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <div className="sector-tabs" role="tablist" aria-label="Secteurs" onKeyDown={onKeyDown}>
        {sectors.map((sector, i) => (
          <button
            key={sector.name}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            className="sector-tab"
            role="tab"
            id={`sector-tab-${i}`}
            aria-selected={i === current}
            aria-controls={PANEL_ID}
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
          >
            {sector.name}
          </button>
        ))}
      </div>
      <div className="sector-panel" role="tabpanel" id={PANEL_ID} aria-labelledby={`sector-tab-${current}`}>
        {sectors[current]?.panel}
      </div>
    </>
  );
}
