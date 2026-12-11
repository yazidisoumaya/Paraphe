import type { Metadata } from "next";
import { Contact } from "@/components/home/Contact";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Method } from "@/components/home/Method";
import { Problem } from "@/components/home/Problem";
import { Services } from "@/components/home/Services";
import { Solutions } from "@/components/home/Solutions";
import { UseCases } from "@/components/home/UseCases";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CONTACT_EMAIL, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

const TITLE = "Paraphe — Intégration de signature électronique";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description:
    "Paraphe choisit pour vous la solution de signature électronique la plus adaptée, sans parti pris pour un éditeur, puis l'intègre sur mesure dans vos outils, en respectant eIDAS et le RGPD.",
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: "Intégrez la signature électronique dans vos outils, en quelques jours et non en quelques mois.",
    type: "website",
    locale: "fr_FR",
    siteName: SITE_NAME,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

// Données structurées pour les moteurs de recherche.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  description: SITE_TAGLINE,
  areaServed: "FR",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/opengraph-image.png`,
  email: CONTACT_EMAIL,
};

export default function HomePage() {
  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Solutions />
        <Method />
        <UseCases />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
