"use client";

import { createContext, use, useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { NAV_LINKS } from "@/lib/site";

// Seule partie interactive de l'en-tête : l'état ouvert / fermé du menu mobile.
// Le reste de l'en-tête (logo, navigation desktop, bouton RDV) reste un composant serveur,
// passé ici en `children`.

type MenuState = { open: boolean; setOpen: (open: boolean) => void };

const MenuContext = createContext<MenuState | null>(null);

function useMenu(): MenuState {
  const menu = use(MenuContext);
  if (!menu) throw new Error("Les composants du menu mobile doivent être placés dans <MobileMenuProvider>.");
  return menu;
}

export function MobileMenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return <MenuContext value={{ open, setOpen }}>{children}</MenuContext>;
}

export function MenuToggle() {
  const { open, setOpen } = useMenu();
  return (
    <button
      type="button"
      className="menu-toggle"
      aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
      aria-expanded={open}
      aria-controls="mobile-nav"
      onClick={() => setOpen(!open)}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="#0B1530"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    </button>
  );
}

export function MobileNav() {
  const { open, setOpen } = useMenu();
  const closeOnLink = (e: MouseEvent<HTMLElement>) => {
    if (e.target instanceof Element && e.target.closest("a")) setOpen(false);
  };
  return (
    <nav id="mobile-nav" className="mobile-nav" aria-label="Navigation principale" hidden={!open} onClick={closeOnLink}>
      {NAV_LINKS.map((link) => (
        <a key={link.href} href={link.href}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}
