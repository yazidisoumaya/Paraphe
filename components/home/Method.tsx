type Step = { title: string; text: string; textMobile: string };

const STEPS: Step[] = [
  {
    title: "Appel découverte",
    text: "30 minutes pour comprendre vos documents, vos volumes et votre environnement technique.",
    textMobile: "30 minutes pour comprendre vos documents, volumes et outils.",
  },
  {
    title: "Audit, choix et devis",
    text: "Comparatif des solutions, recommandation argumentée et devis d'intégration détaillé.",
    textMobile: "Comparatif, recommandation argumentée et devis détaillé.",
  },
  {
    title: "Intégration et tests",
    text: "Développement dans votre outil, recette avec vos équipes sur des cas réels.",
    textMobile: "Développement dans votre outil et recette sur des cas réels.",
  },
  {
    title: "Mise en production et suivi",
    text: "Lancement accompagné, surveillance, maintenance et évolutions.",
    textMobile: "Lancement accompagné, maintenance et évolutions.",
  },
];

export function Method() {
  return (
    <section id="methode" className="container section-pad-104">
      <p className="eyebrow">Notre méthode</p>
      <h2 className="h2">Quatre étapes, un interlocuteur</h2>
      <ol className="steps">
        {STEPS.map((step, i) => (
          <li key={step.title} className={i === STEPS.length - 1 ? "step step-final" : "step"}>
            <span className="step-dot" aria-hidden="true"></span>
            <span className="step-num">Étape {String(i + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>
              <span className="d-only">{step.text}</span>
              <span className="m-only">{step.textMobile}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
