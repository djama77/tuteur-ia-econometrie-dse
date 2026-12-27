# Portefeuille de huit sujets de mémoire de Master 2 — emploi et chômage à Djibouti

**Projet :** Tuteur IA Économétrie DSE  
**Champ :** économétrie et statistique appliquées  
**Territoire :** République de Djibouti  
**Statut :** portefeuille de sujets à étudier — aucun sujet n'est encore définitivement retenu  
**Version :** 1.0

> Ce document rassemble huit pistes de mémoire afin de permettre une comparaison progressive avant le choix définitif. Les propositions sont des sujets de recherche, non des résultats empiriques. Le choix final dépendra du syllabus réellement suivi, de l'avis du directeur de mémoire, de l'accès aux données et de la faisabilité de la méthode.

## 1. Objet du portefeuille

L'objectif est de conserver huit sujets comparables dans le dépôt GitHub, sans imposer de décision prématurée. Les huit propositions portent sur l'emploi, le chômage et l'insertion économique à Djibouti. Elles sont reliées au guide méthodologique du dépôt, qui recommande de passer de la question de recherche à la théorie, aux variables, à l'audit des données, au modèle, à l'identification, aux diagnostics, à l'interprétation et à la reproductibilité.

Le rapport statistique de diagnostic du chômage et de l'insertion économique des jeunes à Djibouti constitue un point de départ descriptif et institutionnel. Il peut aider à formuler les questions, documenter les tendances et situer les enjeux. Il ne remplace pas les fichiers individuels nécessaires à une estimation microéconométrique.

## 2. Les huit sujets proposés

### Sujet 1 — Déterminants de l'insertion professionnelle des jeunes

**Titre proposé :** *Déterminants socioéconomiques de l'insertion professionnelle des jeunes à Djibouti : une analyse microéconométrique des facteurs associés à l'accès à l'emploi.*

- **Problématique :** quels facteurs individuels, familiaux, éducatifs et territoriaux sont associés à l'accès à l'emploi des jeunes à Djibouti ?
- **Question principale :** dans quelle mesure le niveau d'instruction, la formation, le sexe, l'âge, l'expérience et le lieu de résidence sont-ils associés à la probabilité d'occuper un emploi ?
- **Objectif :** identifier et mesurer les associations entre caractéristiques socioéconomiques et situation d'emploi.
- **Variable dépendante possible :** indicateur binaire d'emploi, défini selon la période de référence et les normes statistiques retenues.
- **Variables explicatives possibles :** âge, sexe, niveau d'instruction, formation professionnelle, expérience, situation matrimoniale, handicap si la source permet un traitement approprié, milieu de résidence et région.
- **Méthodes envisageables :** Logit ou Probit, effets marginaux, spécifications alternatives et analyses de robustesse.
- **Données nécessaires :** microdonnées individuelles d'une enquête emploi ou ménage (par exemple EDST ou EDAM, sous réserve de disponibilité), questionnaire, dictionnaire des variables, pondérations, strates et grappes.
- **Apport :** sujet équilibré, directement lié à l'insertion des jeunes et adapté à une démarche de microéconométrie appliquée.
- **Risque principal :** une enquête transversale permet d'étudier des associations conditionnelles, mais ne démontre pas à elle seule des effets causaux.
- **Faisabilité provisoire :** bonne si les microdonnées et variables nécessaires sont accessibles.

### Sujet 2 — Inégalités de genre dans l'accès à l'emploi

**Titre proposé :** *Inégalités de genre sur le marché du travail à Djibouti : analyse économétrique des déterminants de l'écart d'accès à l'emploi entre les femmes et les hommes.*

- **Problématique :** quelles caractéristiques expliquent statistiquement les différences observées d'accès à l'emploi entre les femmes et les hommes ?
- **Question principale :** quelle part des écarts observés est associée aux différences de caractéristiques observables et quelle part demeure inexpliquée par la décomposition retenue ?
- **Objectif :** documenter les écarts et étudier leurs facteurs associés.
- **Variable dépendante :** emploi ou participation au marché du travail, en distinguant clairement les deux concepts.
- **Variables explicatives :** instruction, formation, âge, expérience, situation matrimoniale, présence d'enfants si disponible, région et milieu de résidence.
- **Méthodes envisageables :** Logit/Probit avec interactions entre sexe et caractéristiques individuelles ; estimations séparées ; décomposition Oaxaca-Blinder pour une variable continue pertinente, ou méthode de décomposition adaptée aux modèles non linéaires si les compétences et données le permettent.
- **Données nécessaires :** microdonnées individuelles comparables pour les femmes et les hommes, avec variables de situation professionnelle et plan de sondage.
- **Apport :** sujet pertinent pour l'analyse des inégalités et les politiques d'emploi inclusives.
- **Risque principal :** la décomposition dépend de choix méthodologiques et ne doit pas être interprétée comme une mesure automatique de discrimination.
- **Faisabilité provisoire :** bonne à moyenne, selon la qualité des variables et la taille des sous-échantillons.

### Sujet 3 — Déterminants de l'emploi informel

**Titre proposé :** *Déterminants de l'emploi informel à Djibouti : une analyse microéconométrique des facteurs associés à la vulnérabilité sur le marché du travail.*

- **Problématique :** quels profils de travailleurs sont davantage associés à l'emploi informel et comment ces profils varient-ils selon le sexe et le territoire ?
- **Question principale :** quelles caractéristiques individuelles et professionnelles sont associées à la probabilité d'occuper un emploi informel ?
- **Objectif :** analyser les facteurs associés à l'informalité et caractériser les groupes les plus exposés.
- **Variable dépendante :** statut formel/informel, construit à partir de la définition opérationnelle et des variables effectivement présentes dans l'enquête.
- **Variables explicatives :** sexe, âge, instruction, secteur d'activité, profession, statut dans l'emploi, taille de l'unité de production, région et milieu de résidence.
- **Méthodes envisageables :** Logit/Probit binaire ; Logit multinomial si plusieurs statuts d'emploi clairement définis et mutuellement exclusifs sont disponibles.
- **Données nécessaires :** microdonnées contenant des informations suffisamment détaillées sur le statut dans l'emploi et les critères de formalité.
- **Apport :** éclaire la qualité de l'emploi au-delà du seul taux de chômage.
- **Risque principal :** ne pas assimiler automatiquement travail indépendant, emploi précaire et emploi informel ; appliquer une définition statistique documentée.
- **Faisabilité provisoire :** moyenne à bonne, sous réserve du questionnaire.

### Sujet 4 — Jeunes ni en emploi, ni en études, ni en formation (NEEF)

**Titre proposé :** *Facteurs associés à la situation des jeunes ni en emploi, ni en études, ni en formation à Djibouti : une analyse économétrique.*

- **Problématique :** quels facteurs sont associés au risque de se trouver dans la situation NEEF et comment ce risque varie-t-il selon le sexe et le territoire ?
- **Question principale :** quelles caractéristiques socioéconomiques sont associées à la probabilité d'être NEEF ?
- **Objectif :** mesurer les associations entre caractéristiques individuelles et situation NEEF.
- **Variable dépendante :** indicateur NEEF défini pour une tranche d'âge précise, avec critères explicites d'emploi, d'études et de formation.
- **Variables explicatives :** âge, sexe, instruction, formation, situation matrimoniale, handicap si mesuré, région, milieu de résidence et caractéristiques du ménage.
- **Méthodes envisageables :** Logit/Probit ; modèle multinomial distinguant emploi, études/formation et NEEF si la classification des situations est cohérente.
- **Données nécessaires :** microdonnées renseignant simultanément emploi, études et formation, avec une tranche d'âge clairement définie.
- **Apport :** sujet utile pour les politiques de transition école-travail.
- **Risque principal :** vérifier que le dénominateur, la tranche d'âge et la définition NEEF sont identiques dans toutes les analyses.
- **Faisabilité provisoire :** bonne si les trois dimensions sont observées dans une même source.

### Sujet 5 — Disparités territoriales de l'emploi

**Titre proposé :** *Disparités territoriales de l'emploi à Djibouti : analyse économétrique des facteurs d'insertion professionnelle entre Djibouti-ville et les régions de l'intérieur.*

- **Problématique :** les facteurs associés à l'accès à l'emploi diffèrent-ils selon le territoire de résidence ?
- **Question principale :** dans quelle mesure les écarts territoriaux observés persistent-ils après prise en compte des caractéristiques individuelles et des ménages ?
- **Objectif :** mesurer les disparités territoriales et étudier les facteurs qui leur sont associés.
- **Variable dépendante :** situation d'emploi ou indicateur de chômage, selon un champ et un dénominateur rigoureusement définis.
- **Variables explicatives :** région, milieu urbain/rural, instruction, formation, sexe, âge, secteur et caractéristiques du ménage.
- **Méthodes envisageables :** Logit/Probit avec interactions territoriales ; modèles multiniveaux si le nombre et la structure des unités le justifient ; économétrie spatiale uniquement avec géolocalisation et structure spatiale adaptées.
- **Données nécessaires :** microdonnées représentatives et désagrégées au niveau territorial pertinent, documentation des plans de sondage et effectifs suffisants par domaine.
- **Apport :** relie les enjeux nationaux aux réalités des régions de l'intérieur.
- **Risque principal :** ne pas attribuer aux régions d'Ali-Sabieh ou de Dikhil des taux qui ne sont pas publiés à ce niveau. Un agrégat « autres régions » ne permet pas de produire des estimations régionales fiables sans données adaptées.
- **Faisabilité provisoire :** moyenne ; elle dépend fortement de la précision géographique autorisée et de la représentativité.

### Sujet 6 — Éducation, qualification et revenus du travail

**Titre proposé :** *Éducation, qualification et revenus du travail à Djibouti : une analyse économétrique des rendements de l'éducation.*

- **Problématique :** comment le niveau d'instruction et les qualifications sont-ils associés aux revenus du travail ?
- **Question principale :** quel différentiel de revenu est associé à une année ou à un niveau supplémentaire d'études, toutes choses observables égales par ailleurs ?
- **Objectif :** estimer les rendements privés associés à l'éducation et examiner leur hétérogénéité.
- **Variable dépendante :** revenu du travail, salaire ou revenu horaire, selon la disponibilité et la comparabilité des mesures.
- **Variables explicatives :** années d'études ou niveaux d'instruction, expérience et expérience au carré, sexe, secteur, profession, région et statut d'emploi.
- **Méthodes envisageables :** régression MCO sur logarithme du revenu ; régression quantile ; correction de sélection de Heckman uniquement si les hypothèses et variables d'exclusion sont défendables.
- **Données nécessaires :** microdonnées avec revenus fiables, heures travaillées, instruction, expérience et statut d'activité.
- **Apport :** apporte un angle économique sur la valorisation des compétences.
- **Risque principal :** sélection des personnes en emploi, revenus manquants ou sous-déclarés, endogénéité de l'éducation et erreur de mesure.
- **Faisabilité provisoire :** moyenne, selon la qualité des variables de revenu et d'heures travaillées.

### Sujet 7 — Évaluation des dispositifs publics d'insertion

**Titre proposé :** *Évaluation économétrique des dispositifs publics d'insertion professionnelle des jeunes à Djibouti : effets sur l'accès à l'emploi et la stabilité professionnelle.*

- **Problématique :** les dispositifs d'accompagnement, de formation, de stage ou d'intermédiation améliorent-ils les résultats professionnels des bénéficiaires ?
- **Question principale :** quel est l'effet des dispositifs étudiés sur la probabilité d'emploi, la durée d'accès à l'emploi ou la stabilité professionnelle ?
- **Objectif :** évaluer les résultats d'un ou plusieurs dispositifs publics avec une stratégie d'identification crédible.
- **Variable de résultat :** emploi, durée avant emploi, maintien dans l'emploi, revenu ou qualité de l'emploi.
- **Variable de traitement :** participation à un dispositif précisément identifié, avec date, intensité et critères d'éligibilité documentés.
- **Méthodes envisageables :** différences-en-différences, appariement, pondération par score de propension, régression sur discontinuité ou variables instrumentales, uniquement si le dispositif fournit les conditions nécessaires.
- **Données nécessaires :** fichiers de bénéficiaires et non-bénéficiaires, résultats avant/après, dates d'entrée, règles de sélection et variables de contrôle comparables.
- **Apport :** forte utilité pour la décision publique et l'amélioration des programmes.
- **Risque principal :** le biais de sélection est majeur ; une simple comparaison bénéficiaires/non-bénéficiaires ne permet pas de conclure à un effet causal.
- **Faisabilité provisoire :** exigeante ; à retenir seulement après confirmation de l'accès aux données administratives ou à un dispositif d'évaluation adéquat.

### Sujet 8 — Déterminants macroéconomiques du chômage

**Titre proposé :** *Évolution et déterminants macroéconomiques du chômage à Djibouti : une analyse en séries temporelles.*

- **Problématique :** comment l'évolution de l'activité économique et des autres variables macroéconomiques est-elle associée à l'évolution du chômage à Djibouti ?
- **Question principale :** quelles relations dynamiques de long et de court terme peuvent être établies entre chômage et variables macroéconomiques disponibles ?
- **Objectif :** analyser la dynamique temporelle du chômage et ses relations avec des agrégats économiques.
- **Variable dépendante :** taux de chômage construit à partir d'une série statistique homogène et documentée.
- **Variables explicatives possibles :** croissance du PIB réel, inflation, investissement, dépenses publiques, population active, structure sectorielle et autres indicateurs disponibles.
- **Méthodes envisageables :** analyse descriptive temporelle, tests de stationnarité, ARDL et modèle à correction d'erreur si les propriétés des séries le permettent ; VAR/VECM si les conditions sont réunies.
- **Données nécessaires :** séries suffisamment longues, cohérentes et comparables, avec métadonnées, définitions et ruptures de série documentées.
- **Apport :** relie marché du travail et conjoncture macroéconomique.
- **Risque principal :** séries courtes, ruptures méthodologiques, changements de définition du chômage et faible nombre d'observations annuelles.
- **Faisabilité provisoire :** moyenne à faible tant que l'homogénéité et la longueur des séries ne sont pas vérifiées.

## 3. Comparaison synthétique

| Sujet | Domaine principal | Méthodes centrales | Exigence de données | Faisabilité initiale |
|---|---|---|---|---|
| 1. Insertion des jeunes | Microéconométrie | Logit/Probit, effets marginaux | Microdonnées emploi/ménage | Bonne si accès microdonnées |
| 2. Genre et emploi | Microéconométrie / inégalités | Logit/Probit, interactions, décomposition | Microdonnées comparables | Bonne à moyenne |
| 3. Emploi informel | Microéconométrie du travail | Logit/Probit, multinomial | Variables de formalité | Moyenne à bonne |
| 4. NEEF | Économie de l'éducation et du travail | Logit/Probit, multinomial | Emploi + études + formation | Bonne si données intégrées |
| 5. Territoires | Économie régionale | Logit/Probit, interactions, éventuellement spatial | Microdonnées géographiques | Moyenne |
| 6. Rendements de l'éducation | Économie du travail | MCO, quantiles, éventuellement Heckman | Revenus et heures fiables | Moyenne |
| 7. Programmes publics | Évaluation d'impact | DiD, appariement, RD/IV selon le cas | Données traitement et comparaison | Exigeante |
| 8. Chômage macroéconomique | Macroéconométrie | ARDL, ECM, VAR/VECM selon les séries | Séries longues homogènes | Moyenne à faible |

## 4. Grille de sélection à utiliser avant toute décision

Les huit sujets doivent être notés sur une échelle de 1 à 5, après vérification des données et échange avec le directeur de mémoire. Les pondérations proposées sont indicatives et peuvent être adaptées.

| Critère | Pondération indicative | Question de contrôle |
|---|---:|---|
| Disponibilité réelle des données | 25 % | Les fichiers, autorisations et métadonnées sont-ils accessibles ? |
| Adéquation au niveau Master 2 | 20 % | La méthode permet-elle de démontrer une maîtrise avancée sans complexité artificielle ? |
| Pertinence pour Djibouti | 15 % | Le sujet répond-il à un enjeu documenté du pays ? |
| Faisabilité dans le calendrier | 15 % | Le nettoyage, l'estimation et la rédaction sont-ils réalisables ? |
| Qualité de l'identification / validité statistique | 15 % | Les hypothèses de l'estimateur peuvent-elles être défendues ? |
| Intérêt scientifique et originalité | 10 % | Le sujet apporte-t-il une contribution clairement délimitée ? |

**Règle de décision :** ne pas choisir un sujet uniquement parce que sa méthode paraît sophistiquée. Un modèle simple bien identifié, avec des données fiables et une interprétation honnête, est préférable à une méthode avancée appliquée à des données inadéquates.

## 5. Audit des données : étape obligatoire avant le choix final

Avant de figer un sujet, établir une fiche de disponibilité pour chaque source envisagée :

1. Nom exact de l'enquête ou du fichier, organisme producteur, année et version.
2. Conditions d'accès, autorisation d'utilisation et niveau d'anonymisation.
3. Population cible, tranche d'âge, champ géographique et période de référence.
4. Unité d'observation : individu, ménage, établissement, programme ou année.
5. Taille de l'échantillon total et effectifs par sous-groupe utile.
6. Variables disponibles et modalités exactes, notamment emploi, chômage, activité, formation, revenu, informalité et territoire.
7. Pondérations, strates, grappes et consignes de calcul des erreurs-types.
8. Valeurs manquantes, non-réponses, ruptures de série et cohérence des définitions.
9. Possibilité de comparer les périodes ou les groupes sans mélanger des indicateurs non comparables.
10. Restrictions de publication et de partage du code ou des données dans GitHub.

### Point de vigilance sur les indicateurs déjà mobilisés

Les taux issus de sources ou de méthodes différentes ne doivent pas être assemblés comme une série unique sans harmonisation. Les tranches d'âge, périodes de référence, définitions et dénominateurs doivent être explicités.

Le rapport de diagnostic utilisé comme contexte signale notamment une divergence interne à vérifier dans la publication EDST 2025 concernant certains taux de chômage par âge : les valeurs du graphique et celles de l'annexe ne concordent pas. Il faut demander une clarification au producteur statistique ou revenir aux tableaux/microdonnées validés avant d'utiliser ces valeurs dans le mémoire.

De même, un résultat agrégé pour « autres régions » ne permet pas de produire un taux spécifique pour Ali-Sabieh ou Dikhil. Toute désagrégation doit être soutenue par un échantillon et un plan de sondage adaptés.

## 6. Alignement avec le parcours de Master 2 du dépôt

Le tableau ci-dessous relie les sujets aux familles de modules déjà répertoriées dans le document de recherche M1–M2. Cette correspondance est pédagogique et indicative ; elle ne certifie pas la maquette officielle de l'établissement.

| Famille / module du dépôt | Utilisation possible dans les sujets |
|---|---|
| M2-01 Économétrie théorique avancée | Justification des modèles, hypothèses et propriétés des estimateurs |
| M2-02 Statistique asymptotique | Inférence, lois limites et précision des estimateurs |
| M2-03 Maximum de vraisemblance | Estimation Logit/Probit et modèles non linéaires |
| M2-04 Endogénéité et variables instrumentales | Sujet 6 ou 7 si une stratégie crédible est disponible |
| M2-05 2SLS | Sujet 6 ou 7 sous conditions d'identification |
| M2-06 GMM | Extensions adaptées à une question et des données spécifiques |
| M2-07 Données de panel | Sujet 7 si suivi longitudinal des bénéficiaires ou unités |
| M2-08 Séries temporelles avancées | Sujet 8 |
| M2-09 VAR/VECM | Sujet 8 si séries et propriétés statistiques compatibles |
| M2-10 Microéconométrie | Sujets 1 à 6 |
| M2-11 Inférence causale | Sujet 7 principalement ; autres sujets seulement si stratégie crédible |
| M2-12 Évaluation d'impact | Sujet 7 |
| M2-13 Économétrie spatiale | Sujet 5 si données géographiques adaptées |
| M2-14 ARCH/GARCH | Pas prioritaire pour ces huit sujets ; à mobiliser seulement si une question de volatilité pertinente apparaît |
| M2-15 Régression quantile | Sujet 6 et éventuellement analyse d'hétérogénéité |
| M2-16 Machine learning et économétrie | Analyse complémentaire de prédiction, sans remplacer l'objectif explicatif |
| M2-17 Données complexes | Enquêtes complexes, données administratives ou sources appariées |
| M2-18 Programmation statistique | Nettoyage, estimation, visualisation et reproductibilité |
| M2-19 Méthodologie de recherche | Problématique, hypothèses, revue de littérature et protocole |
| M2-20 Mémoire et communication scientifique | Rédaction, tableaux, présentation et soutenance |

## 7. Orientation provisoire — sans décision définitive

À ce stade, trois sujets méritent une étude prioritaire, mais aucun n'est validé :

1. **Sujet 1** : compromis intéressant entre pertinence, faisabilité et apprentissage de la microéconométrie.
2. **Sujet 2** : approfondissement pertinent si l'analyse des écarts femmes-hommes est une priorité et si les effectifs permettent les estimations.
3. **Sujet 7** : contribution potentiellement forte pour les politiques publiques, mais dépendante de données de programme et d'une identification crédible.

Le sujet 4 constitue également une alternative sérieuse si les variables emploi, études et formation sont disponibles dans une même enquête. Le sujet 5 est à privilégier si la désagrégation régionale est suffisamment fiable. Les sujets 6 et 8 nécessitent un audit spécifique des revenus et des séries temporelles. Le sujet 3 dépend de la qualité de la mesure de l'informalité.

Cette orientation n'est pas un classement définitif. Le classement final sera produit après l'audit des données et l'examen du programme de Master 2.

## 8. Protocole de travail pour choisir le sujet

### Phase A — Conservation et compréhension
- Lire les huit fiches.
- Vérifier les notions et méthodes dans les cours M2 correspondants.
- Identifier les deux ou trois sujets qui suscitent le plus d'intérêt scientifique.

### Phase B — Vérification documentaire et statistique
- Rassembler les rapports, questionnaires, dictionnaires et métadonnées.
- Établir la liste des variables réellement disponibles.
- Vérifier les autorisations d'accès aux microdonnées.
- Vérifier les définitions et les ruptures de comparabilité.

### Phase C — Pré-faisabilité économétrique
- Définir l'échantillon et l'unité d'observation.
- Définir précisément la variable dépendante.
- Écrire le modèle de base et ses hypothèses.
- Identifier les risques d'endogénéité, de sélection et de biais de mesure.
- Prévoir les diagnostics et analyses de robustesse.

### Phase D — Validation académique
- Confronter les deux meilleurs sujets au syllabus réel.
- Présenter au directeur de mémoire une note comparative courte.
- Ne retenir le sujet final qu'après validation de la question, des données et de la méthode.

### Phase E — Développement du mémoire dans le dépôt
Pour le sujet retenu, créer un dossier de travail distinct contenant :
- proposition de sujet validable ;
- revue de littérature ;
- protocole de données et dictionnaire des variables ;
- spécification économétrique ;
- scripts Stata/R/Python ;
- résultats et diagnostics ;
- annexes, bibliographie et versions de rédaction.

Aucune donnée confidentielle ou microdonnée sous restriction ne doit être publiée dans le dépôt. GitHub peut conserver le code, la documentation et des données publiques ou synthétiques clairement étiquetées.

## 9. Liens internes

- [Guide de construction d'un modèle économétrique pour un mémoire](modele-econometrie-memoire.md)
- [Recherche documentaire et architecture des cours M1–M2](recherche-curriculum-M1-M2.md)
- [README du projet](../README.md)

## 10. Checklist avant validation du sujet final

- [ ] Les huit sujets ont été examinés.
- [ ] Le sujet retenu correspond au niveau et aux objectifs du Master 2.
- [ ] Le syllabus réellement suivi a été vérifié.
- [ ] La source de données et les autorisations sont confirmées.
- [ ] La population, la période et le territoire sont définis.
- [ ] La variable dépendante est opérationnalisée sans ambiguïté.
- [ ] Le modèle et l'estimateur sont justifiés.
- [ ] Les hypothèses d'identification sont explicites si une causalité est revendiquée.
- [ ] Les pondérations et le plan de sondage sont pris en compte si nécessaire.
- [ ] Les limites et les risques de comparabilité sont documentés.
- [ ] Le directeur de mémoire a validé le cadrage.

---
**Principe directeur :** conserver les huit options, comparer méthodiquement leur intérêt et leur faisabilité, puis choisir le meilleur sujet sur la base des données réellement accessibles et des exigences académiques du Master 2.
