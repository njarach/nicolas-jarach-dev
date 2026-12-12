# Nicolas Jarach · page personnelle

Page unique en [Astro](https://docs.astro.build), statique, sans framework JS, sans cookie ni traceur.

## Installation et lancement

Prérequis : Node.js ≥ 22.23.4 (voir `.nvmrc`, donc `nvm use` suffit).

```sh
npm install
npm run dev       # serveur de développement : http://localhost:4321
npm run build     # génère le site statique dans dist/
npm run preview   # sert dist/ en local pour vérifier le build
```

## Structure

```
src/
├── assets/        # logo, captures des sites, visuels abstraits (SVG)
├── components/    # Hero, Activite, Experiences, Carte, Contact
├── data/
│   ├── experiences.ts   # les cartes du portfolio
│   └── site.ts          # email de contact, liens vers les profils
├── layouts/Base.astro   # <head>, polices, script d'apparition au scroll
├── pages/
│   ├── index.astro            # page unique
│   └── etudes-de-cas/         # alm-automation, atelier-utopique, jean-luc-delblat
└── styles/global.css    # couleurs, polices, styles communs
```

Le dossier `docs/carriere/` contient les textes hors site (profil Malt, posts LinkedIn,
prospection ESN, plan de compétences). Il n'est pas publié.

## Ajouter une expérience

Tout se passe dans `src/data/experiences.ts` :

1. Déposer le visuel dans `src/assets/` (PNG, JPG, WebP ou SVG).
2. L'importer en haut du fichier : `import monVisuel from '../assets/mon-visuel.png';`
3. Ajouter un objet au tableau `experiences`, à l'endroit voulu (l'ordre du tableau = l'ordre d'affichage) :

```ts
{
  id: 'mon-projet',
  titre: 'Mon projet',
  periode: '2026',
  accroche: 'Une phrase imagée.',
  description: 'Deux à quatre lignes sur ce qui a été fait.',
  technos: ['Symfony', 'htmx'],
  visuel: monVisuel,
  alt: 'Ce que montre le visuel, pour les lecteurs d’écran.', // '' si purement décoratif
}
```

## Modifier un visuel

- **Remplacer un visuel** : déposer la nouvelle image dans `src/assets/`, l'importer dans `experiences.ts` et la mettre dans le champ `visuel`. Mettre à jour `alt` (texte descriptif pour une capture, `''` pour un visuel purement décoratif).
- Les visuels abstraits (`visuel-*.svg`) sont de simples fichiers SVG modifiables à la main ou dans n'importe quel éditeur vectoriel.
- Les images sont optimisées automatiquement au build (`astro:assets`).

## Contact

Renseigner l'adresse dans `src/data/site.ts` (`CONTACT_EMAIL`). Tant qu'elle vaut `'TODO'`, un marqueur jaune remplace le bouton.

## Mise en ligne

Renseigner `site` dans `astro.config.mjs` : cela active l'URL canonique et l'image Open Graph (générée depuis `src/assets/banniere.png`).
