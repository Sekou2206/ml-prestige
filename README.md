# ML Prestige

Site 3D (Vite + Three.js + GSAP).

```bash
npm install
npm run dev
```

Build de production : `npm run build` puis déployer le dossier `dist` (Hostinger, Netlify, Vercel).

## Mise en ligne GitHub Pages

Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque push sur `main`.
Dans le dépôt : Settings, Pages, Source : GitHub Actions.
Adresse : https://sekou2206.github.io/ml-prestige/

## Où modifier

| Quoi | Fichier |
| --- | --- |
| Lien de réservation, Instagram, email | `src/data.js` (`CONFIG`) |
| Textes des 3 univers, flotte, services atelier, réseau | `src/data.js` |
| Scène 3D, caméras, lumières, scanner | `src/scene.js` |
| Interface, routes, formulaires | `src/main.js` |
| Styles | `src/style.css` |
| Modèle 3D | `public/models/` |

Si `email` est vide dans `CONFIG`, les formulaires copient la demande et ouvrent Instagram. Si un email est renseigné, ils ouvrent la messagerie avec la demande préremplie.

## Modèles 3D

Tous sous licence CC BY 4.0 (crédit affiché en bas de chaque page) :

| Véhicule | Auteur | Source |
| --- | --- | --- |
| Lamborghini Urus | Ddiaz Design | sketchfab.com/3d-models/cc113385b7e34481af5e50a2fb8b6b2e |
| Ferrari F8 Spider | tonielpro520 | sketchfab.com/3d-models/9dca76e8b71f4c279b3584148d6bfe90 |
| Mercedes AMG GT | Márcio Meireles | sketchfab.com/3d-models/4d9e0a8cf9a844149bf6630da83eb97b |
| Mercedes G63 | Black Snow | sketchfab.com/3d-models/e5e2a1d2238048a1a494b3df983c16bb |
| Audi RS6 | tonielpro520 | sketchfab.com/3d-models/3d9072a19a3a4c1189bccb49d314e8ce |
| Audi RS3 | tonielpro520 | sketchfab.com/3d-models/279fe0ed0a8741f1aa55b57ca0aff4ce |

Les fichiers sont recoloriés (couleurs de l'ancien site) et compressés (Draco + WebP) dans `public/models/fleet/`.
