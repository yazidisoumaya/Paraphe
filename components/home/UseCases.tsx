import { CheckIcon } from "@/components/icons";
import { SectorTabs } from "./SectorTabs";

type Sector = {
  name: string;
  title: string;
  /** Texte complet (desktop) et version courte (mobile). */
  text: string;
  textMobile: string;
  examples: [string, string, string];
};

const SECTORS: Sector[] = [
  {
    name: "SaaS",
    title: "Éditeurs SaaS et startups",
    text: "La signature devient une fonctionnalité de votre produit : vos clients signent sans quitter l'application, à vos couleurs, avec une architecture multi-clients.",
    textMobile: "La signature devient une fonctionnalité de votre produit, à vos couleurs, avec une architecture multi-clients.",
    examples: ["Signature native dans votre produit", "Marque blanche et multi-clients", "API, webhooks et suivi des statuts"],
  },
  {
    name: "Immobilier",
    title: "Agences et gestionnaires immobiliers",
    text: "Mandats, baux et avenants signés à distance par propriétaires et locataires, directement depuis votre logiciel de gestion.",
    textMobile: "Mandats, baux et avenants signés à distance, depuis votre logiciel de gestion.",
    examples: ["Mandats et baux", "Plusieurs signataires dans un ordre défini", "Relances automatiques"],
  },
  {
    name: "RH",
    title: "Ressources humaines",
    text: "Contrats de travail, avenants et documents d'onboarding envoyés depuis votre SIRH, avec le niveau de signature adapté.",
    textMobile: "Contrats, avenants et onboarding envoyés depuis votre SIRH.",
    examples: ["Contrats et avenants", "Onboarding des nouveaux arrivants", "Archivage des preuves"],
  },
  {
    name: "Assurance",
    title: "Assurance et courtage",
    text: "Devis, mandats et souscriptions signés en ligne, avec un parcours fluide et une conformité maîtrisée.",
    textMobile: "Devis, mandats et souscriptions signés en ligne, sans rupture de parcours.",
    examples: ["Souscription en ligne", "Mandats de courtage", "Parcours client sans rupture"],
  },
  {
    name: "Legaltech",
    title: "Legaltech",
    text: "Actes et conventions signés au bon niveau eIDAS, intégrés dans vos parcours juridiques automatisés.",
    textMobile: "Actes et conventions signés au bon niveau eIDAS, dans vos parcours automatisés.",
    examples: ["Signature avancée ou qualifiée", "Génération de documents", "Preuves horodatées"],
  },
  {
    name: "Agences",
    title: "Agences et prestataires",
    text: "Devis, bons de commande et contrats clients signés depuis votre CRM, sans ressaisie.",
    textMobile: "Devis, bons de commande et contrats signés depuis votre CRM.",
    examples: ["Devis signés depuis le CRM", "Automatisation no-code", "Suivi des signatures en temps réel"],
  },
];

function SectorPanel({ sector }: { sector: Sector }) {
  return (
    <>
      <div className="sector-copy">
        <h3>{sector.title}</h3>
        <p>
          <span className="d-only">{sector.text}</span>
          <span className="m-only">{sector.textMobile}</span>
        </p>
      </div>
      <ul className="sector-examples">
        {sector.examples.map((example) => (
          <li key={example}>
            <CheckIcon />
            {example}
          </li>
        ))}
      </ul>
    </>
  );
}

export function UseCases() {
  return (
    <section className="band band-dark usecases">
      <div className="container usecases-inner">
        <div className="usecases-head">
          <p className="eyebrow eyebrow-light">Cas d&apos;usage</p>
          <h2 className="h2 h2-light">Pensé pour votre secteur</h2>
        </div>
        <SectorTabs
          sectors={SECTORS.map((sector) => ({ name: sector.name, panel: <SectorPanel sector={sector} /> }))}
        />
      </div>
    </section>
  );
}
