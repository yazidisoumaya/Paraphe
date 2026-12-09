# Site Paraphe

Site vitrine statique (HTML/CSS/JS), fidèle à la maquette Claude Design « Paraphe — site vitrine » (desktop 1440 px + mobile 375 px).

## Fichiers
- `index.html` : la page d'accueil
- `styles.css` : styles desktop, puis tablette (≤ 960 px : menu hamburger) et mobile (≤ 767 px : maquette 375 px)
- `main.js` : menu mobile, onglets « Cas d'usage », année du copyright
- `mentions-legales.html` : mentions légales et politique de confidentialité (à compléter)
- `favicon.svg` : icône d'onglet

## À remplacer avant la mise en ligne
| Quoi | Où |
|---|---|
| `[TÉLÉPHONE]` et `+33000000000` | `index.html`, `mentions-legales.html` |
| `https://calendly.com/VOTRE-LIEN` | `index.html` : votre lien Calendly ou Cal.com |
| Tous les `[…]` | `mentions-legales.html` |
| Nom « Paraphe » | rechercher/remplacer dans tous les fichiers si vous changez de nom |

Logos des éditeurs (`assets/`), affichés sans modification :
- `firma-dev.svg` : kit média officiel (firma.dev/fr/medias), version sombre pour fond clair, avec lien vers firma.dev comme le demandent ses consignes
- `youtrust.svg` : site officiel youtrust.com (Yousign s'appelle désormais Youtrust)
- `pandadoc.svg` : site officiel pandadoc.com
- `docusign.svg` et `adobe.svg` : Wikimedia Commons (Docusign_Full_Color.svg, Adobe_Corporate_logo.svg)

Les textes desktop et mobile diffèrent comme dans la maquette : chaque variante est dans une balise `.d-only` (desktop) ou `.m-only` (mobile). Pensez à modifier les deux.

## Prévisualiser
Ouvrez `index.html` dans un navigateur.

## Mettre en ligne
- **Netlify** : app.netlify.com/drop, puis glissez-déposez le dossier
- **Vercel** ou **Cloudflare Pages** : importez le dossier, sans étape de build
- **OVH / o2switch** : envoyez les fichiers par FTP dans `www/`
