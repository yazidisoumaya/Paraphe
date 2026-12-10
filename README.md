# Site Paraphe

Site vitrine statique (HTML/CSS/JS), fidèle à la maquette Claude Design « Paraphe — site vitrine » (desktop 1440 px + mobile 375 px).

## Fichiers
- `index.html` : la page d'accueil
- `styles.css` : styles desktop, puis tablette (≤ 960 px : menu hamburger) et mobile (≤ 767 px : maquette 375 px)
- `main.js` : menu mobile, onglets « Cas d'usage », année du copyright
- `mentions-legales.html` : mentions légales et politique de confidentialité
- `404.html` : page d'erreur (chemins absolus, car servie à n'importe quelle adresse)
- `favicon.svg`, `apple-touch-icon.png` : icônes d'onglet et d'écran d'accueil
- `og-image.png` : aperçu 1200 × 630 affiché lors d'un partage (LinkedIn, Slack, WhatsApp…)
- `robots.txt`, `sitemap.xml` : référencement
- `sws.toml` : configuration du serveur Clever Cloud (page 404, cache, en-têtes de sécurité)
- `assets/fonts/` : polices Inter et Manrope (latin et latin étendu) hébergées avec le site, aucune requête vers Google ; licences `OFL-*.txt`

## Contact
- Seul moyen de contact : prise de rendez-vous sur Cal.com (`https://cal.com/aurelien-audelin/paraphe-rencontre-aurelien`) et bouton « Contactez-moi » qui ouvre un email vers `aurelien+paraphe@audelin.com`. Pas de formulaire ni de téléphone.
- Pour changer ces liens : section `#contact` de `index.html`, données structurées (`application/ld+json`) et `mentions-legales.html`.

## Domaine
`paraphe.tech` et `www.paraphe.tech` pointent tous deux vers l'app, comme pour arsheo.com. L'adresse canonique est **`https://paraphe.tech/`** : elle figure dans `index.html` (`canonical`, `og:url`, `og:image`, données structurées), `robots.txt` et `sitemap.xml`. À remplacer partout si le domaine change.

Logos des éditeurs (`assets/`), affichés sans modification :
- `firma-dev.svg` : kit média officiel (firma.dev/fr/medias), version sombre pour fond clair, avec lien vers firma.dev comme le demandent ses consignes
- `youtrust.svg` : site officiel youtrust.com (Yousign s'appelle désormais Youtrust)
- `pandadoc.svg` : site officiel pandadoc.com
- `docusign.svg` et `adobe.svg` : Wikimedia Commons (Docusign_Full_Color.svg, Adobe_Corporate_logo.svg)

Les textes desktop et mobile diffèrent comme dans la maquette : chaque variante est dans une balise `.d-only` (desktop) ou `.m-only` (mobile). Pensez à modifier les deux.

## Prévisualiser
Ouvrez `index.html` dans un navigateur. Pour tester la page 404 et les chemins absolus, lancez plutôt un serveur local : `python3 -m http.server 8000`, puis http://localhost:8000.

## Mettre en ligne sur Clever Cloud
Hébergement en France (région Paris), dans l'organisation Arsheo, à côté de `arsheo-website`.

Première fois :
```bash
clever create --type static --org "Arsheo" --region par paraphe-website
clever env set SERVER_CONFIG_FILE sws.toml
clever domain add paraphe.tech
clever domain add www.paraphe.tech
clever deploy
```
Puis, chez le registrar de `paraphe.tech`, créer les enregistrements DNS indiqués par `clever domain diag`.

Mises à jour suivantes : `clever deploy` (déploie le dernier commit de la branche).

Quand une page change, mettez à jour `<lastmod>` dans `sitemap.xml`.
