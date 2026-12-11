import { HeroIllustration } from "./HeroIllustration";

export function Hero() {
  return (
    <section id="top" className="container hero">
      <div className="hero-text">
        <p className="pill">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="#0B7A55"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12l5 5 9-10" />
          </svg>
          Intégrateur indépendant des éditeurs
        </p>
        <h1>
          Intégrez la signature électronique dans vos outils, <span className="accent">en quelques jours</span> et non en
          quelques mois
        </h1>
        <p className="hero-lead">
          <span className="d-only">
            Nous choisissons pour vous la solution la plus adaptée, sans parti pris pour un éditeur, puis nous
            l&apos;intégrons sur mesure dans votre logiciel, votre site ou vos outils métier, en respectant eIDAS et le
            RGPD.
          </span>
          <span className="m-only">
            Nous choisissons pour vous la solution la plus adaptée, sans parti pris pour un éditeur, puis nous
            l&apos;intégrons sur mesure dans vos outils, en respectant eIDAS et le RGPD.
          </span>
        </p>
        <div className="hero-ctas">
          <a href="#contact" className="btn btn-primary">
            Prendre rendez-vous
            <svg
              className="d-only-inline"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
        <p className="hero-note">Conseil neutre · Intégration sur mesure · Conformité eIDAS et RGPD</p>
      </div>
      <HeroIllustration />
    </section>
  );
}
