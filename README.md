# Tuteur IA Économétrie DSE

Plateforme d'apprentissage en économétrie et statistique appliquée, structurée autour de deux espaces :
- **Master 2** : apprentissage et approfondissement, niveau prioritaire ;
- **Master 1** : révision et consolidation des prérequis.

## Première version

- Tableau de bord responsive.
- Catalogue de 15 matières M1 et 20 modules M2 issus du cahier des charges.
- Navigation par niveau, recherche de matières et sélection de chapitres.
- Première trame de leçon et exemples pédagogiques explicitement signalés.
- Diagnostic interactif de cinq questions avec correction expliquée.
- Suivi local des chapitres terminés (stockage dans le navigateur).

## Lancer le projet

Prérequis : Node.js 20 ou version compatible.

```bash
npm install
npm run dev
```

Ouvrir ensuite http://localhost:3000.

Pour vérifier la compilation :

```bash
npm run build
```

## Structure initiale

```text
app/
  globals.css
  layout.tsx
  page.tsx
README.md
package.json
tsconfig.json
next.config.ts
```

## Prochaines étapes

1. Développer chaque cours selon les 22 rubriques pédagogiques du cahier des charges.
2. Ajouter les exercices progressifs, les corrigés détaillés et les examens blancs.
3. Ajouter les travaux pratiques Stata, R, Python et SPSS.
4. Intégrer les documents PDF, Word, PowerPoint, Excel, CSV et scripts.
5. Mettre en place une base de données et une authentification pour conserver la progression entre appareils.
6. Ajouter un moteur IA relié à une bibliothèque documentaire vérifiée (RAG), avec citations des supports.
7. Vérifier les matières et intitulés avec la maquette et les supports officiels DSE.

## Rigueur scientifique

Les intitulés de ce dépôt reprennent le référentiel du cahier des charges fourni. Ils ne sont pas présentés comme une maquette officielle certifiée de DSE. Aucun résultat empirique réel n'est inventé ; les exemples fictifs doivent être identifiés comme tels.