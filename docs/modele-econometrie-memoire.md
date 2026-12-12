# Construire un modèle économétrique pour un mémoire — guide méthodologique

> **Support pédagogique complémentaire (Master 1–Master 2).** Ce guide aide à passer d'une question de mémoire à un modèle empirique défendable. Il ne remplace ni le cours, ni les consignes du directeur de mémoire, ni l'examen critique des données. Les exemples sont illustratifs.

## Objectif d'apprentissage

À la fin de ce guide, l'étudiant doit pouvoir formuler une question empirique, définir l'objet estimé, choisir et justifier une spécification, documenter les données, réaliser les diagnostics adaptés, interpréter les résultats sans surpromettre et rendre l'analyse reproductible.

## Les 10 étapes

### 1. Délimiter la question de recherche

Transformer un thème général en question précise, mesurable et traitable avec les données disponibles. Préciser la population étudiée, l'unité d'observation, le territoire ou champ, la période, ainsi que l'objet de l'analyse (description, association, prédiction ou effet causal).

**Exemple de formulation :** « Quels facteurs sont associés à la probabilité d'emploi des jeunes de la population étudiée sur la période retenue ? » Cette question est un exemple générique, à adapter aux données et à la littérature.

### 2. Mobiliser la théorie et la littérature

Présenter le mécanisme économique attendu et les résultats antérieurs pertinents. Déduire des hypothèses explicites (H1, H2…), leurs signes attendus lorsqu'ils sont justifiés, et les éventuelles hypothèses concurrentes. La littérature guide la spécification; elle ne dispense pas de l'adapter au contexte et aux données.

### 3. Définir l'objet estimé et les variables

Établir un dictionnaire de variables comprenant au minimum : nom, définition conceptuelle, mesure opérationnelle, unité, source, période, traitement des valeurs manquantes et rôle dans le modèle.

- **Variable dépendante (Y)** : résultat à expliquer ou à prédire.
- **Variable explicative d'intérêt (X)** : variable centrale liée à la question.
- **Variables de contrôle (Z)** : facteurs pertinents, justifiés théoriquement et par le dessin de recherche.
- **Variables de traitement, instruments, effets fixes ou interactions** : seulement lorsque la stratégie et les hypothèses correspondantes le justifient.

Éviter l'inclusion automatique de toutes les variables disponibles. Une variable de contrôle mal choisie (par exemple un médiateur ou un collider dans une analyse causale) peut détériorer l'interprétation.

### 4. Examiner les données et le plan d'observation

Décrire la source, la couverture, la structure (coupe transversale, série temporelle, panel, enquête complexe), la population cible, l'échantillonnage, les pondérations éventuelles, les critères d'inclusion/exclusion et la taille de l'échantillon final. Documenter les étapes de nettoyage, les données manquantes, les valeurs aberrantes, les unités et les limites de représentativité.

### 5. Choisir la forme fonctionnelle et la méthode

Le choix découle d'abord de la question, du type de Y, du processus de données et de la stratégie d'identification, et non d'une recherche de significativité.

| Situation de Y / données | Méthodes envisageables (à justifier) |
|---|---|
| Y quantitative, relation conditionnelle linéaire | MCO / régression linéaire |
| Y binaire | Logit ou Probit; effets marginaux pour l'interprétation |
| Y de comptage | Poisson ou binomiale négative selon les hypothèses |
| Données de panel | Effets fixes / aléatoires, modèles dynamiques selon le cadre |
| Séries temporelles | Modèles adaptés à la stationnarité, dynamique et cointégration |
| Question causale avec dispositif crédible | Différences-en-différences, discontinuité, variables instrumentales, expérimentation, etc., selon les conditions |

Ne pas appliquer une méthode avancée sans comprendre son estimand, ses hypothèses, ses limites et les diagnostics pertinents.

### 6. Écrire et justifier le modèle de base

Forme générale illustrative :

\[
Y_i = \beta_0 + \beta_1 X_i + \boldsymbol{\gamma}'\mathbf{Z}_i + u_i
\]

Définir chaque symbole, l'unité d'observation, le paramètre principal d'intérêt, l'échelle de mesure et les hypothèses. Le modèle de base doit être parcimonieux et motivé. Pour un modèle non linéaire, panel ou temporel, écrire la forme correspondant réellement à la méthode retenue (indices, effets, distribution, dynamique).

**Attention :** la spécification d'une équation n'établit pas à elle seule une relation causale. L'interprétation causale requiert une stratégie d'identification et des hypothèses défendables.

### 7. Définir la stratégie d'estimation et d'identification

Indiquer l'estimateur, les conditions qui le rendent approprié, le traitement des erreurs-types (classiques, robustes ou clusterisées selon la structure), les hypothèses d'exogénéité, et la source de variation permettant d'identifier le paramètre. Pour une analyse non causale, déclarer clairement que l'objectif est descriptif, associatif ou prédictif.

Expliquer les menaces possibles : variables omises, causalité inverse, sélection, erreur de mesure, simultanéité, attrition, mauvaise forme fonctionnelle ou dépendance des observations. Mentionner lesquelles peuvent être évaluées et lesquelles restent des limites.

### 8. Prévoir les diagnostics et tests adaptés

Planifier les vérifications avant de présenter les résultats. Le choix dépend du modèle et du plan de données; ne pas appliquer mécaniquement une liste unique.

- Régression linéaire : forme fonctionnelle, résidus, hétéroscédasticité, colinéarité, observations influentes.
- Séries temporelles : stationnarité, autocorrélation, dynamique et stabilité selon le modèle.
- Panel : structure des effets, dépendance et tests pertinents à l'estimateur.
- Logit/Probit : adéquation du modèle, interprétation des effets marginaux et diagnostics adaptés.
- Modèles causaux : vérification des hypothèses de dessin (tendances parallèles, continuité, validité des instruments, etc.) et analyses de sensibilité pertinentes.

Les diagnostics ne « prouvent » pas la validité du modèle. Toute correction ou variante doit être documentée et interprétée.

### 9. Présenter, interpréter et discuter les résultats

Organiser les résultats autour de la question et des hypothèses. Pour le coefficient central, préciser signe, grandeur, unité, incertitude (erreur-type ou intervalle), et signification économique/pratique. Distinguer systématiquement :

- significativité statistique et importance substantielle;
- corrélation conditionnelle et effet causal;
- résultat estimé et hypothèse du modèle;
- résultat principal, analyses de robustesse et limites.

Ne pas sélectionner uniquement les spécifications qui confirment l'hypothèse. Les résultats non significatifs ou contradictoires doivent aussi être rapportés avec honnêteté.

### 10. Assurer la reproductibilité et conclure

Conserver un script commenté (Stata, R ou Python), un dictionnaire des variables, les sources et versions des données, les règles de nettoyage, les tableaux/figures générés et les choix méthodologiques. Protéger les données confidentielles et respecter les conditions d'accès.

Conclure en répondant précisément à la question, en reliant les résultats à la théorie et à la littérature, en exposant les limites, puis en formulant des pistes de recherche ou de politique publique proportionnées aux éléments établis.

## Trame prête à adapter dans un mémoire

1. Question de recherche, objectifs et hypothèses.
2. Cadre théorique et revue de littérature.
3. Données, champ, échantillon et dictionnaire des variables.
4. Présentation du modèle économétrique et justification de chaque variable.
5. Méthode d'estimation et stratégie d'identification (si causalité visée).
6. Diagnostics, tests et plan d'analyses de robustesse.
7. Résultats, interprétation économique et discussion.
8. Limites, reproductibilité et conclusion.

## Checklist d'auto-évaluation

- [ ] La question est précise et alignée sur les données.
- [ ] Y, X et chaque contrôle sont définis et justifiés.
- [ ] La forme fonctionnelle et l'estimateur sont motivés.
- [ ] L'objet estimé et les hypothèses sont explicités.
- [ ] La causalité n'est pas affirmée sans stratégie d'identification.
- [ ] Les diagnostics sont adaptés au modèle et planifiés.
- [ ] Les résultats sont présentés avec unités et incertitude.
- [ ] Les limites et résultats non concluants sont reconnus.
- [ ] Le code et les étapes de préparation permettent la reproduction.

## Références méthodologiques de consultation

- University of Zurich, *Guidelines for empirical work / thesis*: recommandations sur délimitation de la question, description des données, justification des procédures et documentation du code.
- University of Basel, *Guidelines for Empirical Master Theses*: échantillon, statistiques descriptives, approche méthodologique et discussion des hypothèses.
- University of Kassel, *Procedure Overview*: définition des variables, parcimonie, identification, cohérence et reproductibilité.
- MIT Economics, *Misspecification Review Article*: distinction entre spécification économétrique et statistique, estimand, et inférence robuste.

Ces références servent de repères pédagogiques; les exigences du programme et du directeur de mémoire restent prioritaires.
