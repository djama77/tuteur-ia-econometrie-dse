export type CourseSection = {
  title: string;
  body: string[];
  formula?: string;
  bullets?: string[];
  code?: { label: string; language: string; value: string }[];
};

export type CourseChapter = {
  title: string;
  objective: string;
  sections: CourseSection[];
  selfCheck: { question: string; answer: string }[];
};

export const m201Course: CourseChapter[] = [
  {
    title: "Modélisation et identification",
    objective: "Passer d'une question économique à un modèle probabiliste clairement spécifié, distinguer les paramètres des variables observées et comprendre les conditions qui permettent d'identifier les paramètres.",
    sections: [
      { title: "1. Pourquoi construire un modèle économétrique ?", body: [
        "L'économétrie combine la théorie économique, les outils statistiques et les données pour quantifier des relations économiques. Elle ne consiste pas seulement à calculer une régression : il faut d'abord formuler une question, définir les variables, préciser les hypothèses et déterminer ce que les données permettent réellement d'apprendre.",
        "Exemple de question : quel est le lien entre le nombre d'années de formation et le revenu mensuel ? La théorie suggère une relation possible, mais les données seules ne prouvent pas automatiquement que la formation cause une hausse du revenu.",
        "Un modèle est une représentation simplifiée de la réalité. Il retient les mécanismes jugés pertinents et regroupe dans un terme d'erreur les facteurs non explicitement modélisés."
      ]},
      { title: "2. De la question économique à l'équation", body: [
        "On commence par identifier l'unité d'observation : individu, ménage, entreprise, région ou période. On définit ensuite la variable expliquée Y, les variables explicatives X et la population sur laquelle on souhaite raisonner.",
        "Dans le modèle linéaire simple, l'indice i désigne l'observation i. Le paramètre β₀ représente la constante et β₁ la pente. Le terme uᵢ rassemble les déterminants non observés de Yᵢ qui ne figurent pas explicitement dans l'équation."
      ], formula: "Yᵢ = β₀ + β₁ Xᵢ + uᵢ", bullets: [
        "Yᵢ : variable dépendante ou expliquée.",
        "Xᵢ : variable explicative.",
        "β₀ et β₁ : paramètres inconnus de la population.",
        "uᵢ : terme d'erreur structurelle.",
        "i : indice de l'unité statistique."
      ]},
      { title: "3. Modèle théorique, modèle statistique et modèle estimé", body: [
        "Le modèle théorique exprime une relation postulée par le raisonnement économique. Le modèle statistique ajoute une structure probabiliste aux variables et aux erreurs. Le modèle estimé remplace les paramètres inconnus par des estimations calculées à partir de l'échantillon.",
        "Il faut distinguer β₁, paramètre de population, de son estimateur β̂₁, qui est une variable aléatoire avant l'observation de l'échantillon, puis une valeur numérique après estimation.",
        "Une association statistique peut être descriptive sans être causale. Si une variable omise influence simultanément X et Y, l'interprétation causale de β₁ peut être compromise."
      ], formula: "Modèle : Yᵢ = β₀ + β₁Xᵢ + uᵢ    |    Estimation : Ŷᵢ = β̂₀ + β̂₁Xᵢ" },
      { title: "4. Identification : le sens du concept", body: [
        "Un paramètre est identifié lorsque la distribution des variables observables implique une valeur unique de ce paramètre, compte tenu des hypothèses du modèle. En termes simples, deux valeurs différentes du paramètre ne doivent pas pouvoir expliquer exactement la même information observable sous le modèle retenu.",
        "Dans une régression simple, une condition centrale est que X possède une variation suffisante : si toutes les observations ont exactement la même valeur de X, on ne peut pas distinguer correctement la pente de la constante.",
        "L'identification dépend aussi des hypothèses reliant X au terme d'erreur. La condition E(uᵢ | Xᵢ)=0 est une hypothèse d'exogénéité conditionnelle forte, qui implique notamment Cov(Xᵢ,uᵢ)=0 lorsque les moments existent. Elle ne doit pas être présentée comme une vérité automatiquement vérifiée par les données."
      ], formula: "E(uᵢ | Xᵢ) = 0    ⇒    Cov(Xᵢ, uᵢ) = 0", bullets: [
        "Variation : X doit varier dans l'échantillon.",
        "Absence de colinéarité parfaite dans le modèle multiple.",
        "Exogénéité : les régresseurs ne doivent pas contenir d'information systématiquement liée à l'erreur, selon la condition retenue.",
        "La causalité exige une stratégie d'identification défendable, pas uniquement un coefficient significatif."
      ]},
      { title: "5. Exemple numérique entièrement résolu", body: [
        "Exemple fictif d'apprentissage : on observe cinq unités. X représente un indice de formation et Y un indice de revenu. Ces nombres sont inventés pour illustrer le calcul ; ils ne décrivent aucune population réelle.",
        "Données : (X,Y) = (1,3), (2,5), (3,4), (4,6), (5,7). Les moyennes sont X̄=3 et Ȳ=5.",
        "La pente MCO est la somme des produits centrés divisée par la somme des carrés centrés : le numérateur vaut 9 et le dénominateur vaut 10. Donc β̂₁=0,9. La constante vaut β̂₀=Ȳ−β̂₁X̄=5−0,9×3=2,3.",
        "L'équation estimée est Ŷ=2,3+0,9X. Pour X=4, la valeur prédite est 5,9. La valeur observée est 6 ; le résidu est donc 6−5,9=0,1."
      ], formula: `β̂₁ = Σ(Xᵢ−X̄)(Yᵢ−Ȳ) / Σ(Xᵢ−X̄)² = 9/10 = 0,9\nβ̂₀ = Ȳ − β̂₁X̄ = 2,3` },
      { title: "6. Application économique et limites", body: [
        "Une application possible consiste à étudier la relation entre formation et revenu, ou entre dépenses d'éducation et réussite scolaire. Il faut définir la population, la période, les variables, les sources et les facteurs de confusion potentiels.",
        "Si la motivation, l'origine sociale ou l'expérience influencent à la fois la formation et le revenu, leur omission peut rendre X corrélé avec u. Le coefficient MCO ne peut alors pas être interprété automatiquement comme un effet causal.",
        "Avant toute conclusion, documenter la qualité des données, les valeurs manquantes, les valeurs extrêmes, la définition des variables et la représentativité de l'échantillon."
      ]},
      { title: "7. Mise en pratique avec les logiciels", body: [
        "Les commandes ci-dessous reproduisent uniquement l'exemple fictif à cinq observations. Elles servent à apprendre la syntaxe ; pour une analyse réelle, il faut d'abord importer et documenter une base de données adaptée."
      ], code: [
        { label: "Stata", language: "stata", value: "clear\ninput x y\n1 3\n2 5\n3 4\n4 6\n5 7\nend\nregress y x\npredict yhat\ngenerate residu = y - yhat\nlist x y yhat residu" },
        { label: "R", language: "r", value: "donnees <- data.frame(\n  x = c(1, 2, 3, 4, 5),\n  y = c(3, 5, 4, 6, 7)\n)\nmodele <- lm(y ~ x, data = donnees)\nsummary(modele)\ndonnees$prediction <- fitted(modele)\ndonnees$residu <- resid(modele)\ndonnees" },
        { label: "SPSS (syntaxe)", language: "spss", value: "DATA LIST FREE / x y.\nBEGIN DATA\n1 3\n2 5\n3 4\n4 6\n5 7\nEND DATA.\nREGRESSION\n  /DEPENDENT y\n  /METHOD=ENTER x.\n" }
      ]},
      { title: "8. Exercices progressifs et corrigés", body: [
        "Exercice niveau M1 : définir Y, X, β₀, β₁ et u dans une étude du lien entre revenu et consommation.",
        "Correction : Y est la consommation, X le revenu, β₀ la consommation théorique lorsque X=0, β₁ la variation moyenne conditionnelle de Y associée à une unité supplémentaire de X dans le modèle, et u regroupe les déterminants non observés.",
        "Exercice niveau M2 : expliquer pourquoi une pente peut être estimée numériquement sans être causalement identifiée.",
        "Correction : le calcul MCO fournit une association dans l'échantillon. Si X est corrélé avec le terme d'erreur, par exemple à cause d'une variable omise ou d'une causalité inverse, les conditions d'interprétation causale ne sont pas satisfaites."
      ]},
      { title: "9. Questions de type examen", body: [
        "Question : distinguer identification et estimation.",
        "Réponse : l'identification est une propriété du modèle et des hypothèses qui permet de déterminer un paramètre de façon unique à partir de la distribution observable. L'estimation est la procédure qui utilise un échantillon pour calculer une valeur approchée de ce paramètre.",
        "Question : la significativité statistique d'un coefficient prouve-t-elle la causalité ?",
        "Réponse : non. La significativité concerne l'incertitude statistique sous un modèle donné. La causalité dépend de la crédibilité de la stratégie d'identification et des hypothèses qui la soutiennent."
      ]},
      { title: "10. Mini-projet d'application", body: [
        "Sujet pédagogique : étudier la relation entre niveau de formation et revenu dans une base d'enquête sur les ménages.",
        "Livrables attendus : une question de recherche, une définition de la population, un dictionnaire des variables, une équation économétrique, une discussion des facteurs de confusion, un script reproductible et une note d'interprétation.",
        "Ne pas inventer de résultats. Si aucune base n'est disponible, remettre un protocole d'analyse et un jeu de données fictif explicitement étiqueté."
      ]}
    ],
    selfCheck: [
      { question: "Quelle est la différence entre β₁ et β̂₁ ?", answer: "β₁ est le paramètre inconnu de la population ; β̂₁ est son estimateur calculé à partir de l'échantillon." },
      { question: "Une régression significative identifie-t-elle automatiquement un effet causal ?", answer: "Non. Il faut justifier la stratégie d'identification et les hypothèses d'exogénéité." },
      { question: "Pourquoi faut-il une variation de X ?", answer: "Sans variation suffisante, la pente ne peut pas être distinguée et estimée correctement." }
    ]
  },
  {
    title: "Biais, variance et efficacité",
    objective: "Comprendre les propriétés en échantillon fini des estimateurs, la décomposition biais-variance et les conditions du théorème de Gauss-Markov.",
    sections: [
      { title: "1. Estimateur et estimation", body: [
        "Un estimateur est une règle de calcul qui transforme les données d'un échantillon en une valeur destinée à approcher un paramètre inconnu. Avant de disposer des données, l'estimateur varie d'un échantillon à l'autre : il possède donc une distribution d'échantillonnage.",
        "Une estimation est la valeur numérique obtenue pour l'échantillon effectivement observé. Cette distinction est essentielle pour comprendre le biais, la variance et les intervalles de confiance."
      ]},
      { title: "2. Biais d'un estimateur", body: [
        "Le biais mesure l'écart entre l'espérance de l'estimateur et la vraie valeur du paramètre. Un estimateur est sans biais si son espérance est égale au paramètre estimé.",
        "Un estimateur sans biais n'est pas nécessairement proche du paramètre dans chaque échantillon. Il peut être très dispersé. Inversement, un estimateur légèrement biaisé peut parfois présenter une erreur quadratique moyenne plus faible."
      ], formula: "Biais(θ̂) = E(θ̂) − θ    ;    sans biais si E(θ̂)=θ" },
      { title: "3. Variance et précision", body: [
        "La variance mesure la dispersion de l'estimateur autour de son espérance. Une variance faible signifie que les estimations obtenues à partir d'échantillons répétés sont relativement regroupées.",
        "La précision dépend des informations contenues dans les données, de la taille de l'échantillon, de la variabilité des régresseurs et de la structure de l'erreur."
      ], formula: "Var(θ̂) = E[(θ̂ − E(θ̂))²]" },
      { title: "4. Erreur quadratique moyenne et compromis biais-variance", body: [
        "L'erreur quadratique moyenne combine la dispersion et le biais. Elle pénalise à la fois les estimateurs très variables et les estimateurs systématiquement éloignés de la vraie valeur.",
        "Cette décomposition aide à comparer des estimateurs, mais la comparaison doit porter sur le même paramètre et le même cadre probabiliste."
      ], formula: "EQM(θ̂) = E[(θ̂−θ)²] = Var(θ̂) + [Biais(θ̂)]²" },
      { title: "5. Théorème de Gauss-Markov", body: [
        "Dans le modèle linéaire classique, sous les hypothèses appropriées — linéarité en paramètres, rang complet de la matrice des régresseurs, exogénéité conditionnelle et erreurs sphériques — l'estimateur des moindres carrés ordinaires est BLUE : meilleur estimateur linéaire sans biais.",
        "Meilleur signifie ici qu'il possède la variance la plus faible parmi les estimateurs qui sont à la fois linéaires en Y et sans biais, dans la classe considérée. Cela ne signifie pas qu'il est meilleur parmi absolument toutes les méthodes possibles.",
        "La normalité des erreurs n'est pas nécessaire au théorème de Gauss-Markov. Elle intervient dans certains résultats exacts d'inférence en petit échantillon."
      ], formula: "Var(β̂ | X) = σ²(X'X)⁻¹  (si Var(u|X)=σ²I)" },
      { title: "6. Exemple d'interprétation", body: [
        "Supposons deux estimateurs du même paramètre. L'estimateur A est sans biais et possède une variance de 4. L'estimateur B a un biais de 1 et une variance de 1. L'EQM de A vaut 4 ; celle de B vaut 1+1²=2.",
        "Dans cet exemple pédagogique, B a une EQM plus faible malgré son biais. Cela montre pourquoi l'absence de biais ne suffit pas à elle seule pour choisir un estimateur."
      ], formula: "EQM(A)=4 ; EQM(B)=1+1²=2" },
      { title: "7. Exercices et corrigés", body: [
        "Exercice M1 : un estimateur a une espérance égale à 12 alors que le paramètre vaut 10. Calculer son biais.",
        "Correction : biais = 12−10 = 2. L'estimateur surestime en moyenne le paramètre de 2 unités.",
        "Exercice M2 : comparer A, sans biais et de variance 9, à B, de biais 1 et de variance 4.",
        "Correction : EQM(A)=9. EQM(B)=4+1=5. Selon le critère EQM, B est préférable dans cet exemple, sous réserve que les deux estimateurs ciblent le même paramètre."
      ]},
      { title: "8. Application informatique", body: [
        "Les logiciels fournissent des erreurs-types et des estimations de variance sous des hypothèses données. Il faut lire la documentation de la commande et préciser si les erreurs-types sont classiques, robustes à l'hétéroscédasticité ou regroupées par cluster.",
        "Pour une régression simple, les commandes de base sont regress y x dans Stata, lm(y ~ x) dans R et REGRESSION dans SPSS. Les options d'erreurs-types robustes ne sont pas identiques selon les logiciels et versions ; elles doivent être vérifiées avant utilisation."
      ], code: [
        { label: "Stata", language: "stata", value: "regress y x\nregress y x, vce(robust)" },
        { label: "R", language: "r", value: "modele <- lm(y ~ x, data = donnees)\nsummary(modele)\n# Pour des erreurs-types robustes, utiliser un package adapté\n# et documenter le type de matrice de variance-covariance." },
        { label: "SPSS", language: "spss", value: "REGRESSION\n  /DEPENDENT y\n  /METHOD=ENTER x." }
      ]},
      { title: "9. Questions d'examen", body: [
        "Question : que signifie BLUE ? Réponse : Best Linear Unbiased Estimator, soit meilleur estimateur linéaire sans biais au sens de la variance minimale dans la classe considérée.",
        "Question : la normalité des erreurs est-elle une hypothèse nécessaire à Gauss-Markov ? Réponse : non. Elle peut être utile pour l'inférence exacte en petit échantillon, mais n'est pas requise pour le résultat BLUE.",
        "Question : un estimateur sans biais est-il toujours le meilleur ? Réponse : non. Il faut aussi examiner sa variance et, selon le critère retenu, son erreur quadratique moyenne."
      ]},
      { title: "10. Mini-projet", body: [
        "Construire une note comparant deux estimateurs d'un même paramètre. Définir le critère de comparaison, calculer biais, variance et EQM sur un exercice simulé, puis expliquer les limites de la comparaison.",
        "Toute simulation doit préciser la loi génératrice des données, les paramètres choisis, le nombre de répétitions et la graine aléatoire."
      ]}
    ],
    selfCheck: [
      { question: "Un estimateur sans biais a-t-il nécessairement une faible variance ?", answer: "Non. L'absence de biais concerne son espérance, tandis que la variance mesure sa dispersion." },
      { question: "Que compare le théorème de Gauss-Markov ?", answer: "La variance des estimateurs linéaires sans biais, sous les hypothèses du théorème." },
      { question: "La normalité est-elle nécessaire à Gauss-Markov ?", answer: "Non, pas pour le résultat BLUE." }
    ]
  },
  {
    title: "Consistance et normalité asymptotique",
    objective: "Distinguer convergence en probabilité et convergence en loi, comprendre la consistance, la normalité asymptotique et leur rôle dans l'inférence lorsque la taille de l'échantillon augmente.",
    sections: [
      { title: "1. Pourquoi étudier le comportement asymptotique ?", body: [
        "En pratique, on ne dispose généralement que d'un échantillon fini. La théorie asymptotique étudie ce qui arrive aux estimateurs lorsque la taille n de l'échantillon augmente. Elle fournit des approximations permettant de construire des erreurs-types, des intervalles de confiance et des tests.",
        "Un résultat asymptotique n'est pas automatiquement exact pour un petit échantillon. Sa qualité dépend des hypothèses, de la taille disponible et de la structure des données."
      ]},
      { title: "2. Convergence en probabilité", body: [
        "Une suite d'estimateurs θ̂ₙ converge en probabilité vers θ si, pour tout seuil positif ε, la probabilité que l'écart absolu dépasse ε tend vers zéro lorsque n augmente.",
        "En langage simple, lorsque l'échantillon devient grand, il devient de moins en moins probable que l'estimateur soit éloigné de la vraie valeur."
      ], formula: "θ̂ₙ →ᵖ θ  si  P(|θ̂ₙ−θ|>ε) → 0 pour tout ε>0" },
      { title: "3. Consistance", body: [
        "Un estimateur est consistant s'il converge en probabilité vers le paramètre qu'il cherche à estimer. La consistance décrit donc une propriété de long terme, et non une garantie d'exactitude dans chaque échantillon.",
        "Pour les MCO, la consistance peut être obtenue sous des conditions de régularité, notamment une exogénéité appropriée, une matrice de moments des régresseurs bien comportée et l'absence de colinéarité parfaite à la limite.",
        "Si un régresseur est endogène, augmenter la taille de l'échantillon ne corrige pas nécessairement le problème : l'estimateur peut converger vers une valeur différente du vrai paramètre."
      ], formula: "plim(β̂ₙ) = β₀" },
      { title: "4. Convergence en distribution et théorème central limite", body: [
        "La convergence en distribution signifie que la fonction de répartition de la variable aléatoire converge vers une distribution limite aux points de continuité de celle-ci. Elle permet d'obtenir une approximation de la distribution d'un estimateur normalisé.",
        "Le théorème central limite explique, sous des conditions adaptées, pourquoi une somme ou une moyenne convenablement centrée et réduite peut être approximée par une loi normale."
      ], formula: "√n(β̂ₙ−β₀) →ᵈ N(0, V)" },
      { title: "5. Consistance et normalité asymptotique : ne pas confondre", body: [
        "La consistance dit que l'estimateur se rapproche du paramètre lorsque n augmente. La normalité asymptotique décrit la forme de sa distribution après centrage et changement d'échelle.",
        "La formule √n(β̂ₙ−β₀) →ᵈ N(0,V) implique typiquement que β̂ₙ−β₀ devient petit en probabilité, donc la consistance, sous les conditions usuelles. Mais la seule consistance ne garantit pas une limite normale."
      ]},
      { title: "6. Construire un intervalle de confiance asymptotique", body: [
        "Si un estimateur est asymptotiquement normal et si son erreur-type estimée est cohérente, un intervalle de confiance approximatif à 95 % peut être construit en ajoutant et en retranchant environ 1,96 erreur-type à l'estimation.",
        "Cette règle repose sur l'approximation normale et sur les conditions du modèle. Elle ne doit pas être appliquée mécaniquement si l'échantillon est petit, si la dépendance des observations est ignorée ou si l'estimation de la variance est inadaptée."
      ], formula: "IC₉₅% ≈ β̂ ± 1,96 × SE(β̂)" },
      { title: "7. Exemple numérique", body: [
        "Exemple fictif : un coefficient estimé vaut 0,80 et son erreur-type estimée vaut 0,20. L'intervalle normal approximatif à 95 % est 0,80 ± 1,96×0,20, soit [0,408 ; 1,192].",
        "L'interprétation correcte est que cette procédure produit un intervalle qui, sous les hypothèses répétées du modèle, couvre le vrai paramètre dans environ 95 % des échantillons. Il ne faut pas dire que le paramètre aléatoire a 95 % de probabilité de se trouver dans cet intervalle fréquentiste déjà calculé."
      ], formula: "0,80 ± 1,96 × 0,20 = [0,408 ; 1,192]" },
      { title: "8. Travaux pratiques Stata, R et SPSS", body: [
        "Estimer le modèle sur les données disponibles, relever le coefficient et son erreur-type, puis calculer l'intervalle. Les commandes ci-dessous montrent l'estimation de base ; la méthode d'inférence doit être choisie en fonction du plan d'échantillonnage et de la structure des erreurs."
      ], code: [
        { label: "Stata", language: "stata", value: "regress y x\nlincom x\n* L'intervalle de confiance du coefficient apparaît dans la table." },
        { label: "R", language: "r", value: "modele <- lm(y ~ x, data = donnees)\ncoef(summary(modele))\nconfint(modele, level = 0.95)" },
        { label: "SPSS", language: "spss", value: "REGRESSION\n  /DEPENDENT y\n  /METHOD=ENTER x\n  /STATISTICS COEFF CI(95) R ANOVA." }
      ]},
      { title: "9. Exercices et corrigés", body: [
        "Exercice M1 : expliquer avec des mots simples la consistance.",
        "Correction : plus la taille de l'échantillon augmente, plus la probabilité que l'estimateur soit proche de la vraie valeur tend vers 1.",
        "Exercice M2 : un estimateur converge vers β₀ et, après multiplication par √n, sa distribution converge vers une loi normale centrée de variance V. Identifier les deux propriétés.",
        "Correction : la première propriété est la consistance ; la seconde est la normalité asymptotique. Elles sont distinctes mais liées sous les conditions usuelles."
      ]},
      { title: "10. Questions d'examen et mini-projet", body: [
        "Question : la consistance implique-t-elle la normalité asymptotique ? Réponse : non. Elle indique la convergence vers la vraie valeur, mais ne détermine pas à elle seule la distribution limite normalisée.",
        "Question : pourquoi utiliser une erreur-type ? Réponse : elle estime la dispersion de l'estimateur et permet de quantifier l'incertitude autour de l'estimation.",
        "Mini-projet : simuler plusieurs échantillons de tailles croissantes, estimer une pente MCO, représenter la distribution des estimations et comparer leur dispersion et leur proximité avec la vraie valeur. Documenter le mécanisme générateur, les hypothèses et les limites."
      ]}
    ],
    selfCheck: [
      { question: "La consistance est-elle une propriété d'un seul échantillon ?", answer: "Non. C'est une propriété du comportement de l'estimateur lorsque la taille de l'échantillon augmente." },
      { question: "La consistance suffit-elle pour justifier un intervalle normal ?", answer: "Non. Il faut notamment un résultat de distribution asymptotique et une estimation cohérente de la variance." },
      { question: "Que représente 1,96 dans un intervalle normal à 95 % ?", answer: "C'est approximativement le quantile 97,5 % de la loi normale centrée réduite." }
    ]
  }
];
