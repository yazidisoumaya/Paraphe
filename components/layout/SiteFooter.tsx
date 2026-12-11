import Link from "next/link";
import { NAV_LINKS, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

// Année calculée au moment du build : le site est régénéré à chaque déploiement.
function copyrightYear(): number {
  return new Date().getFullYear();
}

/** Pied de page de l'accueil. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <span className="brand-name brand-name-light">{SITE_NAME}</span>
          <p>{SITE_TAGLINE}</p>
        </div>
        <nav className="footer-nav" aria-label="Liens du pied de page">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <Link href="/mentions-legales/" className="m-only-block footer-legal-link">
            Mentions légales
          </Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>
          © <span>{copyrightYear()}</span> {SITE_NAME}. Tous droits réservés.
        </span>
        <span className="footer-legal d-only-flex">
          <Link href="/mentions-legales/">Mentions légales</Link>
          <Link href="/mentions-legales/#confidentialite">Politique de confidentialité</Link>
        </span>
      </div>
    </footer>
  );
}

/** Pied de page réduit des pages secondaires. */
export function SimpleFooter({ withLegalLink = false }: { withLegalLink?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="container footer-bottom" style={{ borderTop: 0 }}>
        <span>{`© ${copyrightYear()} ${SITE_NAME}. Tous droits réservés.`}</span>
        {withLegalLink && " "}
        {withLegalLink && (
          <Link href="/mentions-legales/" style={{ color: "#E6EAF5" }}>
            Mentions légales
          </Link>
        )}
      </div>
    </footer>
  );
}
