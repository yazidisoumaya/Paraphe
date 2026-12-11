// Accordéon natif (<details>) : aucun JavaScript nécessaire.

type Question = {
  /** Question complète (desktop) ; `questionMobile` si la maquette en prévoit une version courte. */
  question: string;
  questionMobile?: string;
  answer: string;
  answerMobile: string;
};

const QUESTIONS: Question[] = [
  {
    question: "La signature électronique a-t-elle une valeur légale ?",
    answer:
      "Oui. En France et dans l'Union européenne, elle est reconnue par le règlement eIDAS et par le Code civil (articles 1366 et 1367). Sa force probante dépend du niveau de signature choisi et des preuves conservées : identité du signataire, horodatage, intégrité du document.",
    answerMobile:
      "Oui. En France et dans l'UE, elle est reconnue par le règlement eIDAS et le Code civil (articles 1366 et 1367). Sa force probante dépend du niveau choisi et des preuves conservées.",
  },
  {
    question: "Quelle différence entre signature simple, avancée et qualifiée ?",
    questionMobile: "Simple, avancée ou qualifiée ?",
    answer:
      "La signature simple convient à la plupart des contrats commerciaux courants. L'avancée identifie le signataire de façon plus fiable et sert souvent aux contrats RH, immobiliers ou financiers. La qualifiée, avec vérification d'identité renforcée, est présumée fiable et équivaut à une signature manuscrite. Nous vous aidons à choisir le niveau adapté à chaque document.",
    answerMobile:
      "La simple suffit pour la plupart des contrats courants, l'avancée identifie plus fiablement le signataire, la qualifiée équivaut à une signature manuscrite. Nous choisissons le niveau adapté à chaque document.",
  },
  {
    question: "Comment choisir sa solution de signature ?",
    questionMobile: "Comment choisir sa solution ?",
    answer:
      "Nous partons de vos documents, de vos volumes, de votre budget, du niveau de conformité attendu et de votre technique en place. Nous comparons les éditeurs sans parti pris et vous recommandons celui qui vous convient.",
    answerMobile:
      "Selon vos documents, volumes, budget, niveau de conformité et technique en place. Nous comparons les éditeurs sans parti pris.",
  },
  {
    question: "Combien de temps prend une intégration ?",
    answer:
      "Une intégration simple (modèles, envoi, webhooks) peut être opérationnelle en quelques jours. Une signature intégrée à votre application ou une migration demande davantage. Le calendrier précis figure dans le devis, après l'audit.",
    answerMobile:
      "Quelques jours pour une intégration simple, davantage pour une signature intégrée ou une migration. Le calendrier figure dans le devis.",
  },
  {
    question: "Que coûte la signature, comparée à l'intégration ?",
    questionMobile: "Coût de la signature ou de l'intégration ?",
    answer:
      "Il y a deux coûts distincts : l'abonnement ou le prix par signature facturé par l'éditeur, et l'intégration, réalisée une fois par Paraphe. Nous cherchons le modèle de facturation le plus adapté à votre volume pour éviter les coûts par utilisateur qui s'envolent. Tout est sur devis.",
    answerMobile:
      "L'éditeur facture l'abonnement ou les signatures ; Paraphe facture l'intégration, une fois. Nous visons le modèle le plus adapté à votre volume. Tout est sur devis.",
  },
  {
    question: "Où sont mes données ? Et le RGPD ?",
    answer:
      "Le lieu d'hébergement, la durée de conservation des preuves et les sous-traitants de l'éditeur font partie de nos critères de choix. L'intégration limite les données transmises au strict nécessaire.",
    answerMobile:
      "Hébergement, conservation des preuves et sous-traitants font partie de nos critères. Seules les données nécessaires sont transmises.",
  },
  {
    question: "Assurez-vous la maintenance ?",
    answer:
      "Oui : surveillance des webhooks, suivi des évolutions de l'API de l'éditeur, mise à jour de vos modèles et support.",
    answerMobile: "Oui : surveillance, évolutions de l'API de l'éditeur, mise à jour des modèles et support.",
  },
  {
    question: "Faut-il des développeurs en interne ?",
    answer:
      "Non. Nous pouvons tout prendre en charge, ou travailler avec votre équipe technique si vous en avez une : documentation, revue de code et transfert de compétences.",
    answerMobile: "Non. Nous prenons tout en charge, ou travaillons avec votre équipe technique si vous en avez une.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="container faq">
      <p className="eyebrow faq-center">FAQ</p>
      <h2 className="h2 faq-title">Questions fréquentes</h2>
      <div className="faq-list">
        {QUESTIONS.map((q, i) => (
          // La première question est ouverte par défaut, comme dans la maquette.
          <details key={q.question} open={i === 0}>
            <summary>
              {q.questionMobile ? (
                <>
                  <span className="d-only">{q.question}</span>
                  <span className="m-only">{q.questionMobile}</span>
                </>
              ) : (
                q.question
              )}
              <span aria-hidden="true">+</span>
            </summary>
            <p>
              <span className="d-only">{q.answer}</span>
              <span className="m-only">{q.answerMobile}</span>
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
