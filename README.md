# Tuteur IA Économétrie DSE

Plateforme d'apprentissage en économétrie et statistique appliquée, organisée autour de deux niveaux :
- **Master 1** : consolidation des prérequis et révision ;
- **Master 2** : approfondissement théorique et pratique.

Le projet prend Dakar School of Economics (DSE) comme établissement de référence. Les contenus développés dans ce dépôt sont des supports pédagogiques complémentaires originaux. Ils ne sont pas présentés comme des polycopiés officiels de DSE.

## État du contenu pédagogique

- Catalogue de travail : 15 matières M1 et 20 modules M2, construits à partir du cahier des charges transmis. Cette liste reste à confronter à la maquette pédagogique officielle.
- **M2-01 — Économétrie théorique avancée** : trois chapitres détaillés sur modélisation/identification, biais/variance/efficacité, consistance et normalité asymptotique.
- **M2-02 — Statistique asymptotique** : trois chapitres détaillés sur les modes de convergence, LGN/TCL, méthode delta et inférence asymptotique.
- API de tutorat contextuel indexant les chapitres M2-01 et M2-02.
- Exemples numériques fictifs explicitement identifiés.
- Applications Stata, R et Python dans les leçons détaillées.
- Diagnostic interactif, navigation par niveau et suivi local des chapitres.
- **Guide de construction d'un modèle économétrique pour un mémoire** : démarche en 10 étapes, du cadrage de la question à la reproductibilité, disponible dans [docs/modele-econometrie-memoire.md](docs/modele-econometrie-memoire.md).

## Recherche et traçabilité

Consulter [la note de recherche documentaire et les références](docs/recherche-et-references.md).

Une source institutionnelle du ministère sénégalais confirme l'existence du Master « économétrie, statistiques appliquées » à Dakar School of Economics. Les sources publiques retrouvées ne détaillent pas le découpage officiel des unités d'enseignement M1/M2. Les modules du catalogue sont donc une architecture pédagogique de travail, pas une transcription certifiée du syllabus DSE.

Les ressources universitaires externes (MIT OpenCourseWare et cours graduate librement accessibles) servent à structurer les notions et les exercices. Elles sont référencées dans la note documentaire. Les contenus rédigés dans l'application sont des synthèses originales, non des reproductions de cours protégés.

## Cours détaillé déjà intégré

- **M1-16 — Statistique descriptive et probabilités** : trois chapitres détaillés, exemples numériques corrigés, exercices, auto-évaluations et scripts Stata/R/Python. Le module est accessible depuis l'espace Master 1 et son contenu est indexé dans le tuteur IA.
- **M2-01 et M2-02** : contenus détaillés existants conservés et accessibles.

## Parcours pédagogique et recherche documentaire

- [Recherche documentaire et architecture des cours M1–M2](docs/recherche-curriculum-M1-M2.md) : synthèse de ressources universitaires MIT, OpenIntro, Tor Vergata et Tübingen, parcours de révision M1, familles de cours M2 et compétences attendues.
- [Plan de développement pédagogique](docs/plan-developpement-pedagogique.md) : priorités de production, format obligatoire des chapitres, laboratoire logiciel et exigences du tutorat.

La recherche confirme une progression cohérente entre probabilités, statistique inférentielle, régression, économétrie appliquée et méthodes avancées. Elle ne remplace pas le syllabus officiel de l'étudiant, qui reste nécessaire pour valider l'ordre et les intitulés exacts des enseignements.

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

## Structure utile

```text
app/
  api/tutor/route.ts
  components/TutorChat.tsx
  data/m2-01.ts
  data/m2-02.ts
  globals.css
  page.tsx
docs/
  modele-econometrie-memoire.md
  recherche-et-references.md
```

## Limites actuelles et prochaines étapes

1. Les supports M1 et les autres modules M2 doivent encore être développés chapitre par chapitre.
2. Les exercices et examens proposés sont des exercices pédagogiques originaux, pas des sujets officiels DSE.
3. Les commandes logicielles doivent être exécutées et testées dans les environnements Stata, R et Python avant utilisation sur des données réelles.
4. Le tutorat actuel recherche dans les cours intégrés ; il n'est pas encore connecté à un grand modèle d'IA externe.
5. Une base de données et une authentification seront nécessaires pour synchroniser la progression entre appareils.
6. La maquette officielle, les intitulés d'UE, les volumes horaires et les crédits doivent être vérifiés à partir des documents DSE transmis.
7. Le cahier des charges mentionne 22 rubriques pédagogiques, mais la liste complète de ces 22 rubriques doit être récupérée et validée avant d'affirmer que chaque cours les respecte toutes.

## Rigueur scientifique

Aucun résultat empirique, coefficient, effectif ou résultat d'examen DSE n'est inventé. Les exemples fictifs sont identifiés comme tels. Les limites des hypothèses et des méthodes sont expliquées dans les leçons.


## Parcours de statistique inférentielle

Une feuille de route progressive en 10 niveaux, des prérequis aux méthodes avancées, avec un calendrier indicatif de 16 semaines et des applications en économie, démographie et évaluation des politiques publiques : [Feuille de route complète de statistique inférentielle](docs/feuille-de-route-statistique-inferentielle.md).

Le parcours est également accessible dans l'interface de l'application via la rubrique **Statistique inférentielle**. Il comprend les 10 niveaux interactifs, des exercices avec corrections, un quiz par niveau, des exemples de commandes STATA/R/Python et un calendrier indicatif de 16 semaines.


## Portefeuille de sujets de mémoire Master 2 — emploi et chômage à Djibouti

Huit propositions de mémoire sont conservées pour comparaison avant le choix définitif : insertion professionnelle des jeunes, inégalités de genre, emploi informel, jeunes NEEF, disparités territoriales, rendements de l'éducation, évaluation des dispositifs publics d'insertion et déterminants macroéconomiques du chômage. Le document présente pour chaque sujet la problématique, les questions, objectifs, variables, méthodes envisageables, données nécessaires, apports, risques et faisabilité. Il comprend également une grille multicritère, un audit préalable des données et l'alignement indicatif avec les modules M2.

Consulter le [portefeuille des huit sujets de mémoire M2 sur l'emploi et le chômage à Djibouti](docs/portefeuille-8-sujets-memoire-m2-emploi-djibouti.md). Aucun sujet n'est encore arrêté : la sélection finale dépendra de l'accès effectif aux données, de leur qualité et de la validation académique.
