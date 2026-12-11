/** Adresse canonique du site, sans barre finale. Utilisée pour les URL absolues (SEO, partage). */
export const SITE_URL = "https://www.paraphe.tech";

export const SITE_NAME = "Paraphe";

export const SITE_TAGLINE = "Conseil et intégration de signature électronique, indépendant des éditeurs.";

/** Prise de rendez-vous : seul moyen de contact avec l'email ci-dessous. */
export const CAL_URL = "https://cal.com/aurelien-audelin/paraphe-rencontre-aurelien";

export const CONTACT_EMAIL = "aurelien+paraphe@audelin.com";

export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Paraphe — Prise de contact")}`;

/** Date de dernière modification du contenu, reprise dans le sitemap. */
export const CONTENT_LAST_MODIFIED = "2026-12-10";

export type NavLink = { href: `#${string}`; label: string };

/** Ancres de la page d'accueil, communes à l'en-tête, au menu mobile et au pied de page. */
export const NAV_LINKS: readonly NavLink[] = [
  { href: "#services", label: "Services" },
  { href: "#solutions", label: "Solutions" },
  { href: "#methode", label: "Méthode" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];
