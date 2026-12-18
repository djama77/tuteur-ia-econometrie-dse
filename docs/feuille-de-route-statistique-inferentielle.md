# Feuille de route complète pour maîtriser la statistique inférentielle

**Des fondamentaux aux méthodes avancées : une progression pour les statisticiens, économistes, démographes et analystes de données**

> Ressource pédagogique complémentaire du projet Tuteur IA Économétrie DSE. Cette feuille de route est un parcours de formation général ; elle ne constitue pas un syllabus officiel de Dakar School of Economics.

## Introduction générale

La statistique inférentielle permet d'utiliser les informations issues d'un échantillon pour tirer des conclusions sur une population. Contrairement à la statistique descriptive, qui organise, résume et présente les données observées, elle permet d'estimer des caractéristiques inconnues, de tester des hypothèses, de mesurer des relations, de comparer des groupes et de quantifier l'incertitude.

Elle est notamment utile pour :
- estimer des caractéristiques inconnues d'une population ;
- tester des hypothèses scientifiques ou économiques ;
- mesurer les relations entre plusieurs variables ;
- comparer différents groupes ou populations ;
- évaluer les effets d'un programme ou d'une politique publique ;
- quantifier l'incertitude liée aux résultats statistiques ;
- appuyer les décisions sur des éléments mesurables et vérifiables.

**Exemple :** pour estimer le revenu moyen des ménages de la région d'Ali-Sabieh, on peut sélectionner un échantillon de 400 ménages, recueillir leurs informations et calculer une moyenne. L'inférence statistique permet ensuite d'estimer la moyenne de la population, de construire un intervalle de confiance et d'évaluer la précision de l'estimation. La validité de la généralisation dépend toutefois du plan de sondage, de la qualité des données, de la non-réponse et des pondérations éventuelles.

---

## Niveau 1 — Maîtriser les prérequis indispensables

Avant d'aborder les tests et les méthodes d'estimation, il faut maîtriser les concepts suivants.

### 1.1. Notions statistiques de base
- **Population statistique :** ensemble des unités sur lesquelles porte l'étude.
- **Échantillon :** sous-ensemble de la population sélectionné pour l'analyse.
- **Individu statistique :** unité élémentaire observée (ménage, personne, entreprise, exploitation agricole, etc.).
- **Paramètre :** caractéristique numérique de la population, par exemple sa moyenne ou sa proportion.
- **Statistique :** indicateur calculé à partir des observations de l'échantillon.

### 1.2. Types de variables
**Variables qualitatives**
- Nominales : sexe, région, nationalité, situation matrimoniale.
- Ordinales : niveau d'instruction, catégorie socioprofessionnelle, niveau de satisfaction.

**Variables quantitatives**
- Discrètes : nombre d'enfants, nombre de salariés, nombre de véhicules.
- Continues : revenu, âge mesuré précisément, superficie agricole, poids.

### 1.3. Échelles de mesure
- Nominale : catégories sans ordre.
- Ordinale : catégories ordonnées.
- Intervalle : écarts comparables, sans zéro absolu.
- Rapport : présence d'un zéro absolu permettant les comparaisons de rapports.

### 1.4. Méthodes d'échantillonnage
**Probabilistes :** aléatoire simple, systématique, stratifié, par grappes et à plusieurs degrés.

**Non probabilistes :** convenance, quotas, choix raisonné et boule de neige.

Le mécanisme de sélection influence la possibilité de généraliser les résultats. Un échantillon de grande taille ne corrige pas, à lui seul, un biais de sélection.

### 1.5. Mesures descriptives
Moyenne, médiane, mode, minimum, maximum, étendue, variance, écart-type, coefficient de variation, quartiles et déciles.

### 1.6. Liaison entre variables
Covariance, corrélation, corrélation positive ou négative, indépendance statistique et association entre variables. Une corrélation ne démontre pas à elle seule une causalité.

### 1.7. Bases du calcul des probabilités
Expérience aléatoire, univers, événements, probabilité, événements incompatibles ou indépendants, probabilité conditionnelle, formule de Bayes et probabilités composées.

**Objectif du niveau 1 :** comprendre la structure des données, identifier les variables, connaître les caractéristiques d'une population et maîtriser les bases probabilistes nécessaires à l'inférence.

---

## Niveau 2 — Comprendre les lois de probabilité

Les lois de probabilité décrivent le comportement aléatoire d'une variable et permettent de calculer des probabilités.

### A. Lois discrètes
- **Bernoulli :** expérience à deux résultats possibles, succès ou échec.
- **Binomiale :** nombre de succès dans une série d'essais indépendants de même probabilité de succès.
- **Poisson :** nombre d'événements dans un intervalle donné, sous les hypothèses du modèle.
- **Géométrique :** nombre d'essais jusqu'au premier succès.
- **Hypergéométrique :** nombre de succès dans un tirage sans remise.

*Exemple :* modéliser le nombre de ménages ayant accès à l'eau potable dans un échantillon, en tenant compte du mécanisme d'observation.

### B. Lois continues
- Loi uniforme.
- Loi normale (Gauss).
- Loi exponentielle.
- Loi du Khi-deux (χ²).
- Loi de Student.
- Loi de Fisher-Snedecor.

*Exemple :* analyser la distribution des revenus, des superficies agricoles ou des dépenses des ménages. Les distributions observées doivent être étudiées avant de choisir un modèle.

### C. Concepts complémentaires
Fonction de masse, fonction de densité, fonction de répartition, espérance mathématique, variance, écart-type, quantiles, percentiles et probabilités associées aux distributions.

L'espérance est la moyenne théorique d'une variable aléatoire ; la variance mesure sa dispersion autour de cette espérance ; la fonction de répartition donne la probabilité qu'une variable soit inférieure ou égale à une valeur donnée.

**Objectif du niveau 2 :** identifier les lois adaptées aux situations étudiées et comprendre leur rôle dans les calculs statistiques.

---

## Niveau 3 — Maîtriser les distributions d'échantillonnage

Un échantillon n'est qu'une représentation partielle d'une population. Plusieurs échantillons tirés selon le même mécanisme donnent généralement des résultats différents. Les distributions d'échantillonnage décrivent cette variabilité.

### Notions à maîtriser
- Distribution d'échantillonnage d'une moyenne.
- Distribution d'échantillonnage d'une proportion.
- Erreur-type et erreur d'échantillonnage.
- Théorème central limite (TCL).
- Loi des grands nombres (LGN).
- Distribution d'échantillonnage d'une variance.
- Distribution de la différence entre deux moyennes.
- Distribution de la différence entre deux proportions.

### Deux principes fondamentaux
**1. Loi des grands nombres :** sous des conditions adaptées, lorsque la taille de l'échantillon augmente, la moyenne observée tend à se rapprocher de la moyenne théorique de la population.

**2. Théorème central limite :** sous certaines conditions, la distribution de la moyenne d'un échantillon suffisamment grand, une fois centrée et normalisée, tend vers une loi normale. La normalité n'est donc pas nécessairement celle de la population d'origine.

*Exemple :* plusieurs échantillons de 100 ménages sont tirés dans une même population. Chacun produit une moyenne de revenu différente. La distribution de ces moyennes permet d'étudier leur variabilité et leur erreur-type.

**Objectif du niveau 3 :** comprendre le comportement des statistiques d'échantillon lorsque l'échantillonnage est répété.

---

## Niveau 4 — Apprendre l'estimation statistique

L'estimation utilise les informations d'un échantillon pour approcher les caractéristiques inconnues d'une population : moyenne, proportion, variance ou autres paramètres.

### A. Estimation ponctuelle
Elle utilise une valeur unique pour approcher un paramètre inconnu.

Notions :
- Estimateur et estimation.
- Biais et absence de biais.
- Convergence et consistance.
- Efficacité d'un estimateur.
- Suffisance statistique.
- Méthode des moments.
- Méthode du maximum de vraisemblance.

*Exemple :* un revenu moyen observé de 75 000 FDJ dans un échantillon de 300 ménages constitue une estimation ponctuelle du revenu moyen de la population visée.

### B. Estimation par intervalle
Elle fournit un ensemble de valeurs plausibles pour le paramètre, en tenant compte de l'incertitude d'échantillonnage.

Notions :
- Intervalle de confiance d'une moyenne.
- Intervalle de confiance d'une proportion.
- Intervalle de confiance d'une variance.
- Intervalle de confiance d'une différence entre deux moyennes.
- Intervalle de confiance d'une différence entre deux proportions.
- Marge d'erreur et niveau de confiance.

Un intervalle de confiance à 95 % signifie que, dans une répétition du plan d'échantillonnage et de la procédure de calcul, environ 95 % des intervalles ainsi construits contiendraient le vrai paramètre, sous les hypothèses de la méthode. Il ne signifie pas que le paramètre fixe a 95 % de probabilité de se trouver dans l'intervalle déjà calculé.

**Objectif du niveau 4 :** estimer les paramètres d'une population, mesurer la précision des estimations et interpréter correctement les intervalles de confiance.

---

## Niveau 5 — Maîtriser les tests d'hypothèses statistiques

Les tests d'hypothèses évaluent si les données apportent suffisamment d'éléments contre une hypothèse formulée sur une population ou un modèle.

### A. Fondements
- Hypothèse nulle (H₀) et hypothèse alternative (H₁).
- Tests unilatéraux et bilatéraux.
- Niveau de signification (α).
- Valeur-p (*p-value*).
- Région critique et règle de décision.
- Erreurs de première et de deuxième espèce.
- Puissance statistique.

H₀ représente souvent l'absence de différence, d'effet ou de relation ; H₁ représente l'hypothèse concurrente. La valeur-p est la probabilité, sous H₀ et les hypothèses du test, d'obtenir une statistique au moins aussi extrême que celle observée. Elle n'est pas la probabilité que H₀ soit vraie.

*Exemple :* pour évaluer un programme de formation, on peut poser H₀ : l'effet moyen du programme sur le revenu est nul ; H₁ : l'effet moyen est différent de zéro. La formulation doit correspondre au plan d'étude et à la stratégie d'identification.

### B. Tests paramétriques
- Test Z.
- Test t de Student à un échantillon.
- Test t pour deux échantillons indépendants.
- Test t pour échantillons appariés.
- Test Z de comparaison de proportions.
- Analyse de variance (ANOVA).
- Test F de Fisher.
- Comparaison de plusieurs moyennes.

### C. Tests non paramétriques ou fondés sur des rangs
- Khi-deux d'indépendance.
- Khi-deux d'ajustement.
- Test exact de Fisher.
- Mann-Whitney.
- Wilcoxon.
- Kruskal-Wallis.
- Friedman.
- McNemar.
- Corrélation de Spearman.

Le Khi-deux et le test exact de Fisher sont des tests sur des tableaux de contingence ; ils ne sont pas simplement des tests de rangs. Le choix dépend de la question, du plan d'étude et des conditions d'application.

### D. Vérifications avant de choisir un test
Nature des variables, indépendance ou structure de dépendance des observations, normalité lorsque nécessaire, homogénéité des variances, taille de l'échantillon, valeurs extrêmes et structure du plan d'étude. Pour les enquêtes complexes, il faut utiliser des méthodes tenant compte des strates, grappes et poids.

**Objectif du niveau 5 :** formuler des hypothèses, choisir un test adapté, vérifier ses conditions, réaliser le calcul et interpréter les résultats sans conclusion abusive.

---

## Niveau 6 — Approfondir les méthodes d'analyse des relations

Ces méthodes servent à étudier les relations entre variables et à identifier les facteurs associés à un phénomène en économie, démographie, agriculture, santé publique et sciences sociales.

### A. Corrélation
- Corrélation de Pearson.
- Corrélation de Spearman.

Elles mesurent l'intensité et le sens d'une association selon des hypothèses différentes. Elles ne suffisent pas à établir une relation causale.

### B. Régressions
- **Régression linéaire simple :** relation entre une variable dépendante et une variable explicative. Exemple : relation entre niveau d'instruction et revenu.
- **Régression linéaire multiple :** explique une variable à partir de plusieurs facteurs. Exemple : revenu selon l'âge, l'instruction, la taille du ménage et la situation professionnelle.
- **Régression logistique binaire :** modélise la probabilité d'un événement binaire. Exemple : accès au crédit (oui/non).
- **Régression logistique multinomiale :** variable dépendante à plusieurs catégories sans ordre naturel.
- **Régression logistique ordinale :** variable dépendante comportant plusieurs catégories ordonnées.

### C. Méthodes complémentaires
ANOVA, ANCOVA, interactions, variables de confusion, diagnostic et validation des modèles, analyse des résidus et multicolinéarité.

**Objectif du niveau 6 :** expliquer les relations entre variables, identifier les facteurs associés et construire des modèles adaptés aux questions de recherche.

---

## Niveau 7 — Découvrir les méthodes inférentielles avancées

Ce niveau ouvre sur des méthodes utilisées dans les études économiques, enquêtes nationales, recherches et évaluations de politiques publiques.

1. **Modèles linéaires généralisés (GLM) :** adaptés à différentes familles de distributions, notamment les réponses binaires, les comptages et certaines proportions.
2. **Modèles multiniveaux et modèles mixtes :** prennent en compte des données hiérarchisées, par exemple des élèves regroupés dans des établissements et des régions.
3. **Analyse de survie :** étudie le temps avant un événement, par exemple le délai avant le premier emploi ou l'abandon scolaire.
4. **Données de panel :** suivent plusieurs unités sur différentes périodes.
5. **Séries temporelles et prévisions :** étudient les évolutions dans le temps, par exemple l'inflation, la population ou la production agricole.
6. **Bootstrap :** évalue l'incertitude par rééchantillonnage, en respectant autant que possible la structure du plan d'étude.
7. **Tests par permutation :** construisent une distribution de référence par réattribution des observations selon un mécanisme justifié.
8. **Inférence bayésienne :** combine une distribution a priori et les données pour obtenir une distribution a posteriori.
9. **Modèles à effets fixes et aléatoires :** prennent en compte l'hétérogénéité individuelle ou structurelle, notamment en panel.
10. **Méthodes quasi expérimentales :** évaluent des interventions lorsque la randomisation n'est pas disponible, sous des hypothèses d'identification spécifiques.
11. **Analyse et inférence causales :** cherchent à déterminer si une intervention ou un facteur produit réellement un effet, en explicitant le contrefactuel et les hypothèses.

**Objectif du niveau 7 :** traiter des problématiques complexes et mobiliser des méthodes avancées pour les études économiques, démographiques, agricoles, sanitaires et les évaluations de projets.

---

## Niveau 8 — Maîtriser les logiciels statistiques

La théorie doit être accompagnée d'une pratique régulière sur des logiciels spécialisés.

### 8.1. SPSS
Outil courant dans les enquêtes et les sciences sociales : statistiques descriptives, tableaux croisés, tests, ANOVA, corrélations, régressions et analyses multivariées.

### 8.2. STATA
Outil particulièrement adapté à l'économétrie, aux enquêtes et aux analyses économiques : gestion des bases, statistiques descriptives, tests, régressions linéaires et logistiques, données de panel, séries temporelles et analyses d'enquêtes complexes.

### 8.3. R et RStudio
Environnement puissant pour la statistique et la recherche reproductible : manipulation des données, inférence, simulations, tests, modélisation, visualisation et rapports automatisés.

### 8.4. Python
Langage polyvalent pour l'analyse et le traitement des données :
- NumPy : calcul numérique.
- Pandas : manipulation des données.
- SciPy : calcul scientifique et tests.
- Statsmodels : modèles statistiques et économétriques.
- Pingouin : analyses statistiques.
- Scikit-learn : apprentissage automatique.

**Objectif du niveau 8 :** préparer une base, réaliser des analyses, vérifier les résultats et produire des tableaux et graphiques exploitables. Les scripts doivent être testés et documentés avant usage sur des données réelles.

---

## Niveau 9 — Réaliser des projets pratiques

La maîtrise passe par des études de cas fondées sur des données d'enquêtes, des recensements, des études économiques ou des projets de développement.

### Projets d'application
1. **Agriculture :** comparer le rendement moyen de deux groupes de producteurs. Méthodes : descriptif, test t et intervalle de confiance.
2. **Adoption des technologies agricoles :** identifier les facteurs associés à l'adoption. Méthodes : Khi-deux et régression logistique.
3. **Accès au crédit :** étudier les déterminants de l'accès au crédit des ménages. Méthodes : tableaux croisés et régression logistique.
4. **Santé publique :** comparer une prévalence entre deux populations. Méthodes : estimation de proportions, intervalles et tests.
5. **Éducation :** analyser les facteurs associés à la réussite et à l'abandon scolaire. Méthodes : Khi-deux, régression logistique et éventuellement modèles multiniveaux.
6. **Économie des ménages :** étudier les déterminants du revenu. Méthodes : corrélation et régression linéaire multiple.
7. **Évaluation de projets :** évaluer l'effet d'une formation sur l'insertion professionnelle. Méthodes : comparaison de groupes, régression et méthodes quasi expérimentales selon les données disponibles.

### Structure de chaque projet
1. Problématique de recherche.
2. Objectifs général et spécifiques.
3. Hypothèses de recherche.
4. Présentation de la population et de l'échantillon.
5. Définition des variables.
6. Méthodologie statistique.
7. Analyse descriptive.
8. Analyse inférentielle.
9. Interprétation des résultats.
10. Conclusion et recommandations.

**Objectif du niveau 9 :** conduire une étude complète, de la formulation de la problématique à l'interprétation des résultats.

---

## Niveau 10 — Développer une véritable expertise statistique

Un statisticien confirmé doit pouvoir :
- traduire une question de recherche en hypothèses statistiques ;
- définir correctement la population cible ;
- déterminer une méthode d'échantillonnage adaptée ;
- calculer une taille d'échantillon appropriée ;
- identifier les variables dépendantes et indépendantes ;
- choisir le test statistique approprié ;
- vérifier les conditions d'application ;
- réaliser les analyses avec un logiciel ;
- interpréter les coefficients, intervalles de confiance et valeurs-p ;
- distinguer association statistique et relation causale ;
- identifier les biais et les limites méthodologiques ;
- présenter les résultats dans un mémoire, une thèse, un article ou un rapport ;
- défendre les choix méthodologiques et statistiques.

**Objectif du niveau 10 :** devenir autonome dans la conception, la réalisation, l'analyse et la présentation d'études statistiques.

---

## Proposition de calendrier d'apprentissage sur 16 semaines

Ce calendrier est une première planification intensive. Les méthodes avancées du niveau 7 demandent généralement un approfondissement supplémentaire au-delà de ces 16 semaines.

| Période | Contenu de formation |
|---|---|
| Semaines 1–2 | Probabilités et prérequis statistiques |
| Semaines 3–4 | Lois de probabilité |
| Semaine 5 | Distributions d'échantillonnage |
| Semaines 6–7 | Estimation statistique |
| Semaines 8–10 | Tests d'hypothèses |
| Semaines 11–12 | Corrélation et régression |
| Semaine 13 | Méthodes non paramétriques et ANOVA |
| Semaine 14 | Introduction aux méthodes avancées |
| Semaine 15 | Pratique sur les logiciels statistiques |
| Semaine 16 | Projet pratique intégrateur |

### Méthode de travail recommandée

Pour chaque notion, suivre quatre étapes :
1. **Comprendre :** apprendre la définition et le principe statistique.
2. **Calculer :** comprendre les formules et réaliser des exercices manuels.
3. **Appliquer :** utiliser un logiciel statistique pour effectuer les calculs.
4. **Interpréter :** expliquer les résultats dans un contexte économique, démographique ou social.

---

## Conseil final — Comment devenir un bon statisticien ?

Il ne suffit pas de mémoriser les formules et les noms des tests. Un bon statisticien se distingue par sa capacité à répondre correctement à une question de recherche en mobilisant une méthode appropriée.

Cinq compétences sont complémentaires :

1. **Fondements mathématiques et statistiques :** probabilités, distributions, estimateurs et tests.
2. **Maîtrise méthodologique :** choix d'une méthode adaptée à la problématique, aux variables et aux données.
3. **Maîtrise des logiciels :** capacité à utiliser STATA, SPSS, R ou Python.
4. **Interprétation :** expliquer les résultats, identifier leurs limites et éviter les conclusions abusives.
5. **Aide à la décision :** transformer les résultats en informations utiles aux décideurs, responsables de projets et institutions publiques.

Pour un parcours orienté vers l'économie du développement, la démographie et la production statistique publique, il est recommandé d'accorder une priorité particulière à :
- l'échantillonnage et aux enquêtes auprès des ménages ;
- l'estimation statistique ;
- aux tests d'hypothèses ;
- aux régressions linéaires et logistiques ;
- à l'économétrie ;
- aux données de panel ;
- à l'analyse démographique ;
- à l'évaluation d'impact des politiques publiques ;
- à la maîtrise de STATA et de R.

Ces compétences permettent d'exploiter les données des enquêtes nationales, des recensements et des études socioéconomiques pour produire des analyses utiles à la planification et à l'évaluation des politiques de développement.

**STATISTICSOFHOME — La donnée au service de la connaissance, de l'innovation et de la décision.**
