# Natation avec Stéphanie – Site vitrine (Astro + TypeScript)

## Lancer en local
```
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
```
Node 18.20+ requis.

Sous Windows, vous pouvez aussi double-cliquer sur `Lancer le site.exe` pour démarrer le site et l'ouvrir dans votre navigateur. Node.js 18.20+ et les dépendances installées (`npm install`) restent nécessaires. Fermez la fenêtre du terminal ouverte par le lanceur pour arrêter le serveur.

## Modifier le contenu
Tout (horaires, lieux, tarifs, FAQ, présentation du professeur, coordonnées) est dans `src/data/site.ts`.
Les créneaux du formulaire sont générés automatiquement depuis les horaires.
Photos : `public/images/` (les images actuelles sont provisoires, extraites de l'affiche : à remplacer par de vraies photos et le logo en SVG/PNG).
À compléter avant la mise en ligne : `src/pages/mentions-legales.astro` et `src/pages/confidentialite.astro` (champs entre crochets).

## Mise en ligne (GitHub Pages, gratuit)
1. Publier le dépôt sur GitHub (GitHub Desktop : *Publish repository*).
2. Sur GitHub : *Settings → Pages → Source : GitHub Actions*.
3. Chaque `push` sur `main` redéploie le site automatiquement (1 à 2 min) : modifier les fichiers, *Commit*, puis *Push origin*.

## Formulaire de contact
Le formulaire utilise Web3Forms (gratuit). Saisir `stephanie.natation@proton.me` sur https://web3forms.com : la clé d'accès est envoyée par mail. La coller dans `formConfig.accessKey` (`src/data/site.ts`).
