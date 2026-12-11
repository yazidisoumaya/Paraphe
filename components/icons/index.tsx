import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Logo Paraphe : un paraphe blanc sur un carré navy. */
export function BrandLogo(props: IconProps) {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" {...props}>
      <rect width="30" height="30" rx="8" fill="#0B1530" />
      <path
        d="M8 19c3-6 5-7 5-4s-1 5 1 3 4-6 5-4-1 4 2 2 2-2 3-1"
        stroke="#FFFFFF"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Coche verte des listes (« Ce que Paraphe apporte », exemples des secteurs). */
export function CheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="#6BD3A2"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

/** Croix rouge de la liste « Ce qui bloque aujourd'hui ». */
export function CrossIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="#A3382A"
      strokeWidth="2"
      strokeLinecap="round"
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M9 9l6 6M15 9l-6 6" />
    </svg>
  );
}

/** Calendrier de la carte de contact. */
export function CalendarIcon(props: IconProps) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="#A9B5FF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}
