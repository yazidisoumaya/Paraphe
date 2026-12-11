import type { ReactNode } from "react";

type Service = {
  title: string;
  /** Texte complet (desktop) et version courte (mobile), comme dans la maquette. */
  text: string;
  textMobile: string;
  icon: ReactNode;
};

const SERVICES: Service[] = [
  {
    title: "Audit et choix de la solution",
    text: "Comparatif neutre des éditeurs, niveau eIDAS adapté à vos documents, RGPD et hébergement des données.",
    textMobile: "Comparatif neutre, niveau eIDAS adapté, RGPD et hébergement des données.",
    icon: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4.5-4.5" />
      </>
    ),
  },
  {
    title: "Intégration API",
    text: "Modèles de documents, génération de PDF, ordre des signataires, webhooks et suivi des statuts.",
    textMobile: "Modèles, PDF, ordre des signataires, webhooks.",
    icon: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  },
  {
    title: "Signature intégrée à votre application",
    text: "Vos utilisateurs signent sans quitter votre produit, sur le web comme sur mobile.",
    textMobile: "Vos utilisateurs signent sans quitter votre produit, web et mobile.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 15c1.5-2 2.5 1 4-1s2 1 3 0" />
      </>
    ),
  },
  {
    title: "Automatisation no-code",
    text: "Zapier, n8n, connexion à votre CRM ou ERP : vos contrats partent et reviennent signés automatiquement.",
    textMobile: "Zapier, n8n, CRM et ERP connectés à votre signature.",
    icon: (
      <>
        <circle cx="5" cy="6" r="2" />
        <circle cx="19" cy="6" r="2" />
        <circle cx="12" cy="18" r="2" />
        <path d="M7 6h10M6 8l5 8M18 8l-5 8" />
      </>
    ),
  },
  {
    title: "Migration de solution",
    text: "Passage d'un éditeur de signature à un autre, avec reprise des modèles et continuité de service.",
    textMobile: "D'un éditeur à un autre, avec reprise des modèles.",
    icon: <path d="M4 8h14l-3-3M20 16H6l3 3" />,
  },
  {
    title: "Marque blanche, maintenance et support",
    text: "Signature à vos couleurs, architecture multi-clients pour éditeurs SaaS, puis maintenance et support dans la durée.",
    textMobile: "Multi-clients pour éditeurs SaaS, maintenance et support dans la durée.",
    icon: (
      <>
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 13l9 5 9-5" />
      </>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="container section-pad-104">
      <p className="eyebrow">Services</p>
      <h2 className="h2">Du choix de la solution jusqu&apos;à la production</h2>
      <p className="section-lead d-only">
        Un seul interlocuteur pour conseiller, intégrer et maintenir votre signature électronique.
      </p>
      <div className="services-grid">
        {SERVICES.map((service) => (
          <article key={service.title} className="service-card">
            <div className="service-icon">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="#2F3FD0"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {service.icon}
              </svg>
            </div>
            <div className="service-body">
              <h3>{service.title}</h3>
              <p>
                <span className="d-only">{service.text}</span>
                <span className="m-only">{service.textMobile}</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
