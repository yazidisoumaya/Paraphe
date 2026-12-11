import type { Metadata } from "next";
import Link from "next/link";
import { SimpleFooter } from "@/components/layout/SiteFooter";
import { SimpleHeader } from "@/components/layout/SiteHeader";
import { CONTACT_EMAIL } from "@/lib/site";
import styles from "./legal.module.css";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false },
};

function Email() {
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}

export default function LegalPage() {
  return (
    <>
      <SimpleHeader />

      <main className={`container ${styles.legal}`}>
        <h1 id="mentions">Mentions légales</h1>

        <h3>Éditeur du site</h3>
        <p>
          Arsheo — société par actions simplifiée unipersonnelle (SASU) au capital de 500 €
          <br />
          Siège : 14 rue Bausset, 75015 Paris, France
          <br />
          SIRET : 987 934 007 00012 — RCS Paris 987 934 007
          <br />
          TVA intracommunautaire : FR13987934007
          <br />
          Email : <Email />
          <br />
          Directeur de la publication : Aurélien Audelin, en sa qualité de président
        </p>

        <h3>Hébergeur</h3>
        <p>
          Clever Cloud SAS — société par actions simplifiée au capital de 22 952 €
          <br />
          4 rue Voltaire, 44000 Nantes, France
          <br />
          RCS Nantes B 524 172 699 — TVA FR 87 524 172 699
          <br />
          <a href="https://www.clever-cloud.com" target="_blank" rel="noopener">
            www.clever-cloud.com
          </a>
          <br />
          Le site est hébergé en France.
        </p>

        <h3>Propriété intellectuelle</h3>
        <p>
          Les contenus de ce site (textes, visuels, logo Paraphe) sont la propriété de l&apos;éditeur. Les marques et logos
          des éditeurs de solutions de signature électronique cités restent la propriété de leurs titulaires respectifs.
        </p>

        <h2 id="confidentialite">Politique de confidentialité</h2>
        <h3>Données collectées</h3>
        <p>
          Lors de la prise de rendez-vous via Cal.com : nom, email et informations saisies lors de la réservation. Lorsque
          vous nous écrivez par email : les données que vous nous transmettez.
        </p>
        <h3>Finalité et base légale</h3>
        <p>
          Traiter votre demande et vous recontacter (mesures précontractuelles prises à votre demande et consentement).
        </p>
        <h3>Destinataires et sous-traitants</h3>
        <p>
          Les données sont destinées à Arsheo. La prise de rendez-vous est gérée par Cal.com, Inc., société établie aux
          États-Unis : les données saisies lors de la réservation peuvent donc être transférées hors de l&apos;Union
          européenne. Les emails sont reçus via notre messagerie.
        </p>
        <h3>Durée de conservation</h3>
        <p>3 ans à compter du dernier contact, sauf relation contractuelle.</p>
        <h3>Vos droits</h3>
        <p>
          Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, d&apos;opposition, de limitation
          et de portabilité. Écrivez à <Email />. Vous pouvez aussi saisir la CNIL (www.cnil.fr).
        </p>
        <h3>Cookies</h3>
        <p>Ce site n&apos;utilise pas de cookie de mesure d&apos;audience ni publicitaire.</p>

        <p style={{ marginTop: 48 }}>
          <Link href="/">← Retour à l&apos;accueil</Link>
        </p>
      </main>

      <SimpleFooter />
    </>
  );
}
