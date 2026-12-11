# Site Paraphe

Site vitrine de Paraphe (conseil et intégration de signature électronique), en **Next.js 16** (App Router), **TypeScript** et **ESLint**. Le site est exporté en fichiers statiques (`out/`) et hébergé sur Clever Cloud.

Le rendu est fidèle à la maquette Claude Design « Paraphe — site vitrine » (desktop 1440 px, mobile 375 px).

## Versions

| Outil | Version | Où elle est fixée |
|---|---|---|
| Node.js | 26.15.0 (LTS « Lithium ») | `.nvmrc`, `engines` de `package.json` |
| npm | 11.21.3 (fournie avec Node 26.15.0) | `packageManager`, `engines` |
| Next.js | 16.5.1 | `package.json` |
| React | 19.3.1 | `package.json` |
| TypeScript | 6.0 (la plus récente acceptée par le linter de Next) | `package.json` |
| ESLint | 10, configuration `eslint-config-next` (core-web-vitals + TypeScript) | `eslint.config.mjs` |

`.npmrc` active `engine-strict` : `npm install` refuse une version de Node ou de npm hors de ces bornes.

## Démarrer

```bash
nvm install   # une seule fois : installe la version de .nvmrc
nvm use
npm ci
npm run dev   # http://localhost:3000
```

| Script | Rôle |
|---|---|
| `npm run dev` | serveur de développement |
| `npm run build` | export statique dans `out/` |
| `npm run preview` | sert `out/` sur http://localhost:3000 (après `build`) |
| `npm run lint` | ESLint |
| `npm run typecheck` | vérification TypeScript |
| `npm run check` | lint, types et build : à lancer avant chaque déploiement |

## Organisation

```
app/
  layout.tsx            balise <html>, métadonnées communes, préchargement des polices
  page.tsx              accueil (métadonnées SEO, données structurées)
  mentions-legales/     mentions légales et politique de confidentialité
  not-found.tsx         page 404, exportée en 404.html
  robots.ts, sitemap.ts robots.txt et sitemap.xml
  icon.svg, apple-icon.png, opengraph-image.png (+ .alt.txt)   icônes et aperçu de partage
  globals.css           styles : desktop, puis tablette (≤ 960 px), puis mobile (≤ 767 px)
components/
  home/                 une section de l'accueil par fichier
  layout/               en-têtes, pieds de page, menu mobile
  icons/                logo et icônes SVG partagés
lib/site.ts             URL du site, email, lien Cal.com, liens de navigation
public/assets/          logos des éditeurs et polices
```

**Composants serveur par défaut.** Tout le HTML est généré au build. Seuls deux composants s'exécutent dans le navigateur (`"use client"`) :
- `components/layout/MobileMenu.tsx` : ouverture et fermeture du menu mobile (bouton, touche Échap, clic sur un lien) ;
- `components/home/SectorTabs.tsx` : choix de l'onglet des cas d'usage, au clic ou avec les flèches du clavier. Le contenu des six secteurs est rendu par le serveur et passé au composant.

La FAQ utilise `<details>` : elle fonctionne sans JavaScript.

## Modifier le contenu

- **Coordonnées, lien Cal.com, domaine** : `lib/site.ts`. Ils sont repris partout : contact, mentions légales, données structurées, robots, sitemap.
- **Textes** : dans le composant de la section concernée (`components/home/`). Les textes desktop et mobile diffèrent comme dans la maquette : la version mobile est dans un champ `textMobile`, ou dans une balise `.m-only` (et `.d-only` pour le desktop). Pensez à modifier les deux.
- **Sitemap** : mettez à jour `CONTENT_LAST_MODIFIED` dans `lib/site.ts` quand le contenu change.

## Polices

Inter et Manrope, licence SIL OFL 1.1 (`public/assets/fonts/OFL-*.txt`), sous-ensembles latin et latin étendu, hébergées avec le site : aucune requête vers Google. Elles sont déclarées en `@font-face` dans `app/globals.css` plutôt qu'avec `next/font`, qui charge d'autres sous-ensembles et toutes les graisses, et modifiait donc légèrement le rendu (flèches, textes en gras).

## Contact

Seuls moyens de contact : un créneau sur Cal.com (`https://cal.com/aurelien-audelin/paraphe-rencontre-aurelien`) et le bouton « Contactez-moi », qui ouvre un email vers `aurelien+paraphe@audelin.com`. Pas de formulaire ni de téléphone.

## Logos des éditeurs (`public/assets/`)

Affichés sans modification :
- `firma-dev.svg` : kit média officiel (firma.dev/fr/medias), version sombre pour fond clair, avec lien vers firma.dev comme le demandent ses consignes
- `youtrust.svg` : site officiel youtrust.com (Yousign s'appelle désormais Youtrust)
- `pandadoc.svg` : site officiel pandadoc.com
- `docusign.svg` et `adobe.svg` : Wikimedia Commons (Docusign_Full_Color.svg, Adobe_Corporate_logo.svg)

## Domaine

Comme pour arsheo.com, seul `www.paraphe.tech` pointe vers l'application (CNAME `domain.par.clever-cloud.com.`). `paraphe.tech` reste chez Squarespace, qui le redirige vers `www`. L'adresse canonique est donc **`https://www.paraphe.tech/`** (`SITE_URL` dans `lib/site.ts`).

## Mettre en ligne sur Clever Cloud

Runtime **Static** : Clever Cloud lance le build, puis sert `out/` avec Static Web Server, configuré par `sws.toml` (page 404, cache, en-têtes de sécurité). Hébergement en France (région Paris), dans l'organisation Arsheo, à côté de `arsheo-website`.

Première fois :
```bash
clever create --type static --org user_6d5a7b4b-a6eb-48ce-9491-7134351cc65f --region par paraphe-website
clever env set CC_NODE_VERSION 26.15.0        # Clever Cloud supprime .nvmrc au déploiement
clever env set CC_BUILD_COMMAND "npm ci && npm run build"
clever env set CC_WEBROOT /out
clever env set SERVER_CONFIG_FILE sws.toml
clever domain add www.paraphe.tech
clever deploy
```
Puis, chez Squarespace : un CNAME `www` vers `domain.par.clever-cloud.com.` et une redirection de `paraphe.tech` vers `https://www.paraphe.tech`. Vérifier avec `clever domain diag`.

Mises à jour : `npm run check`, commit, puis `clever deploy` (déploie le dernier commit de la branche). Suivre le build : `clever logs`.

Si vous changez de version de Node, modifiez ensemble `.nvmrc`, `engines` dans `package.json` et `CC_NODE_VERSION`.
