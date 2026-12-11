import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site entièrement statique : `next build` écrit le HTML/CSS/JS dans `out/`,
  // servi tel quel par le runtime Static de Clever Cloud.
  output: "export",
  // `/mentions-legales` est exporté en `mentions-legales/index.html`, que tout serveur statique sait servir.
  trailingSlash: true,
  // Pas de serveur d'optimisation d'images en export statique : les SVG sont servis tels quels.
  images: { unoptimized: true },
  // Pas de `cacheComponents` : il sert à mélanger contenu figé et contenu calculé à chaque requête,
  // ce qu'un export statique ne permet pas, et il interdit le `dynamic = "force-static"`
  // qu'exigent robots.ts et sitemap.ts dans ce mode.
};

export default nextConfig;
