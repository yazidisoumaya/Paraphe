import type { Metadata } from "next";
import { preload } from "react-dom";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Paraphe — Intégration de signature électronique",
    template: `%s — ${SITE_NAME}`,
  },
};

// Polices hébergées avec le site (public/assets/fonts/, déclarées dans globals.css).
// On précharge le sous-ensemble latin, utilisé par toutes les pages.
const PRELOADED_FONTS = ["/assets/fonts/manrope-latin.woff2", "/assets/fonts/inter-latin.woff2"];

export default function RootLayout({ children }: LayoutProps<"/">) {
  for (const href of PRELOADED_FONTS) {
    preload(href, { as: "font", type: "font/woff2", crossOrigin: "" });
  }
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
