import Link from "next/link";
import { BrandLogo } from "@/components/icons";
import { NAV_LINKS, SITE_NAME } from "@/lib/site";
import { MenuToggle, MobileMenuProvider, MobileNav } from "./MobileMenu";

function Brand({ href }: { href: string }) {
  const content = (
    <>
      <BrandLogo className="brand-logo" />
      <span className="brand-name">{SITE_NAME}</span>
    </>
  );
  // Sur l'accueil, le logo ramène en haut de page par une ancre ; ailleurs, il mène à l'accueil.
  return href.startsWith("#") ? (
    <a href={href} className="brand">
      {content}
    </a>
  ) : (
    <Link href={href} className="brand">
      {content}
    </Link>
  );
}

/** En-tête de l'accueil : navigation par ancres et menu mobile. */
export function SiteHeader() {
  return (
    <header className="site-header">
      <MobileMenuProvider>
        <div className="container header-inner">
          <Brand href="#top" />
          <nav className="main-nav" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a href="#contact" className="btn btn-header">
              Prendre RDV
            </a>
            <MenuToggle />
          </div>
        </div>
        <MobileNav />
      </MobileMenuProvider>
    </header>
  );
}

/** En-tête des pages secondaires (mentions légales, 404) : logo et prise de RDV. */
export function SimpleHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand href="/" />
        <Link href="/#contact" className="btn btn-header">
          Prendre RDV
        </Link>
      </div>
    </header>
  );
}
