import type { Metadata } from "next";
import Link from "next/link";
import { SimpleFooter } from "@/components/layout/SiteFooter";
import { SimpleHeader } from "@/components/layout/SiteHeader";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false },
};

// Exportée en `404.html`, servie par Clever Cloud pour toute adresse inconnue (voir sws.toml).
export default function NotFound() {
  return (
    <>
      <SimpleHeader />

      <main className={`container ${styles.notfound}`}>
        <p className={styles.code}>404</p>
        <h1>Cette page n&apos;existe pas</h1>
        <p>Le lien est peut-être erroné, ou la page a été déplacée.</p>
        <div className={styles.ctas}>
          <Link href="/" className="btn btn-primary">
            Retour à l&apos;accueil
          </Link>
          <Link href="/#contact" className={`btn ${styles.btnOutlineDark}`}>
            Nous contacter
          </Link>
        </div>
      </main>

      <SimpleFooter withLegalLink />
    </>
  );
}
