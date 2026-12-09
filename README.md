# Site Paraphe

Site vitrine statique (HTML/CSS/JS), fidèle à la maquette Claude Design « Paraphe — site vitrine » (desktop 1440 px + mobile 375 px).

## Fichiers
- `index.html` : la page d'accueil
- `styles.css` : styles desktop, puis tablette (≤ 960 px : menu hamburger) et mobile (≤ 767 px : maquette 375 px)
- `main.js` : menu mobile, onglets « Cas d'usage », envoi du formulaire, année du copyright
- `mentions-legales.html` : mentions légales et politique de confidentialité (à compléter)
- `favicon.svg` : icône d'onglet

## À remplacer avant la mise en ligne
| Quoi | Où |
|---|---|
| `[EMAIL]` et `contact@exemple.fr` | `index.html` (contact + JSON-LD), `mentions-legales.html` |
| `[TÉLÉPHONE]` et `+33000000000` | `index.html`, `mentions-legales.html` |
| `[DÉLAI DE RÉPONSE]` | `index.html` (formulaire) |
| `VOTRE_ID_FORMSPREE` | `index.html` : créer un formulaire gratuit sur formspree.io |
| `https://calendly.com/VOTRE-LIEN` | `index.html` : votre lien Calendly ou Cal.com |
| Logos des éditeurs | section `#solutions` : remplacer le texte par `<img src="assets/xxx.svg" alt="Nom">` |
| Tous les `[…]` | `mentions-legales.html` |
| Nom « Paraphe » | rechercher/remplacer dans tous les fichiers si vous changez de nom |

Logo Firma.dev : kit média sur firma.dev/fr/medias. Gardez ses proportions, sans le modifier.

Les textes desktop et mobile diffèrent comme dans la maquette : chaque variante est dans une balise `.d-only` (desktop) ou `.m-only` (mobile). Pensez à modifier les deux.

## Prévisualiser
Ouvrez `index.html` dans un navigateur.

## Mettre en ligne
- **Netlify** : app.netlify.com/drop, puis glissez-déposez le dossier
- **Vercel** ou **Cloudflare Pages** : importez le dossier, sans étape de build
- **OVH / o2switch** : envoyez les fichiers par FTP dans `www/`
