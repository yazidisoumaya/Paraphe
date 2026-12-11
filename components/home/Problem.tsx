import type { ReactNode } from "react";
import { CheckIcon, CrossIcon } from "@/components/icons";

const BLOCKERS: ReactNode[] = [
  "Trop d'offres, difficiles à comparer entre elles",
  "Des coûts facturés par utilisateur qui s'envolent",
  "Des intégrations longues qui mobilisent vos équipes",
  <>
    Des utilisateurs redirigés hors de votre application<span className="d-only"> pour signer</span>
  </>,
];

const BENEFITS = [
  "La bonne solution, choisie pour vous avec un comparatif neutre",
  "Un coût maîtrisé, adapté à votre volume réel",
  "Une intégration rapide, directement dans votre outil",
  "Une conformité garantie : niveau eIDAS adapté, données encadrées",
];

export function Problem() {
  return (
    <section className="band band-soft">
      <div className="container section-pad-96">
        <p className="eyebrow">Pourquoi Paraphe</p>
        <h2 className="h2 h2-narrow">La signature électronique ne devrait pas être un projet à rallonge</h2>
        <div className="problem-grid">
          <div className="problem-card">
            <h3>Ce qui bloque aujourd&apos;hui</h3>
            <ul className="icon-list">
              {BLOCKERS.map((item, i) => (
                <li key={i}>
                  <CrossIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="problem-card problem-card-dark">
            <h3>Ce que Paraphe apporte</h3>
            <ul className="icon-list">
              {BENEFITS.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
