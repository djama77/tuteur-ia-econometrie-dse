import type { CourseChapter } from "./m2-01";

export const m202Course: CourseChapter[] = [
  {
    title: "Convergences en probabilité, presque sûre et en loi",
    objective: "Distinguer les principaux modes de convergence et comprendre leur rôle dans l'étude des estimateurs lorsque la taille de l'échantillon augmente.",
    sections: [
      { title: "1. Pourquoi étudier les convergences ?", body: [
        "Un estimateur dépend des observations disponibles. Si l'on répétait l'enquête avec de nouveaux échantillons, sa valeur pourrait changer. La théorie asymptotique étudie ce qui arrive à cet estimateur lorsque la taille n de l'échantillon devient très grande.",
        "Une convergence décrit une forme de rapprochement entre des variables aléatoires. Il existe plusieurs définitions : elles ne signifient pas toutes la même chose et ne sont pas interchangeables sans hypothèses.",
        "La moyenne d'un échantillon peut se rapprocher de la vraie moyenne de la population lorsque n augmente. La convergence en probabilité formalise ce rapprochement."
      ]},
      { title: "2. Convergence en probabilité", body: [
        "Une suite Xₙ converge en probabilité vers a si, pour toute marge positive ε, la probabilité que Xₙ s'écarte de a de plus de ε tend vers zéro. Les écarts importants deviennent de moins en moins probables."
      ], formula: "Xₙ →ᵖ a  si  ∀ ε > 0,  P(|Xₙ − a| > ε) → 0" },
      { title: "3. Convergence presque sûre", body: [
        "La convergence presque sûre signifie que, sauf sur un événement de probabilité nulle, la suite Xₙ converge vers a pour presque chaque réalisation de l'expérience. C'est une propriété plus forte que la convergence en probabilité."
      ], formula: "P(limₙ→∞ Xₙ = a) = 1", bullets: [
        "Presque sûrement implique convergence en probabilité.",
        "La réciproque n'est pas vraie en général.",
        "Ne pas confondre probabilité d'un écart à n donné et convergence trajectoire par trajectoire."
      ]},
      { title: "4. Convergence en distribution ou en loi", body: [
        "La convergence en loi concerne le rapprochement des fonctions de répartition aux points de continuité de la fonction de répartition limite. Elle ne demande pas que les variables aléatoires soient proches observation par observation.",
        "Elle est particulièrement utile pour l'inférence asymptotique : après centrage et normalisation, un estimateur peut avoir une distribution qui se rapproche d'une loi normale."
      ], formula: "Xₙ →ᵈ X  si  Fₙ(x) → F(x) aux points de continuité de F" },
      { title: "5. Relations entre les modes de convergence", body: [
        "Les implications classiques sont : convergence presque sûre implique convergence en probabilité ; convergence en probabilité implique convergence en loi. Les implications inverses sont fausses en général.",
        "Si la limite en loi est une constante, alors la convergence en loi vers cette constante implique aussi la convergence en probabilité."
      ], formula: "Xₙ →ᵃˢ a  ⇒  Xₙ →ᵖ a  ⇒  Xₙ →ᵈ a" },
      { title: "6. Application aux estimateurs", body: [
        "Un estimateur θ̂ₙ est consistant pour θ₀ si θ̂ₙ converge en probabilité vers θ₀. Cela signifie que l'estimation devient arbitrairement proche de la vraie valeur avec une probabilité qui tend vers un.",
        "La consistance ne donne pas à elle seule la vitesse de convergence et ne garantit pas une bonne performance en petit échantillon."
      ], formula: "θ̂ₙ →ᵖ θ₀" },
      { title: "7. Vérification avec Stata, R et Python", body: [
        "Les scripts simulent des observations indépendantes de moyenne 5 et variance 4. Ils illustrent la stabilisation de la moyenne empirique. Les résultats varient d'une exécution à l'autre."
      ], code: [
        { label: "Stata", language: "stata", value: "clear all\nset seed 2026\nset obs 10000\ngen x = rnormal(5, 2)\ngen moyenne_cumulee = sum(x)/_n\nlist _n moyenne_cumulee if mod(_n,1000)==0" },
        { label: "R", language: "r", value: "set.seed(2026)\nx <- rnorm(10000, mean = 5, sd = 2)\nniveaux <- c(50, 100, 500, 1000, 5000, 10000)\nsapply(niveaux, function(n) mean(x[1:n]))" },
        { label: "Python", language: "python", value: "import numpy as np\nrng = np.random.default_rng(2026)\nx = rng.normal(5, 2, 10_000)\nfor n in [50, 100, 500, 1000, 5000, 10000]:\n    print(n, x[:n].mean())" }
      ]},
      { title: "8. Exercices progressifs et corrigés", body: [
        "M1 — Définir la convergence en probabilité. Correction : pour toute tolérance ε positive, la probabilité d'un écart supérieur à ε tend vers zéro quand n augmente.",
        "M2 — Si Xₙ converge presque sûrement vers a, que peut-on conclure ? Correction : Xₙ converge aussi en probabilité, puis en loi vers a.",
        "M2 — La convergence en loi vers une variable aléatoire non constante implique-t-elle la convergence en probabilité ? Correction : non, pas en général."
      ]},
      { title: "9. Questions de type examen", body: [
        "Énoncer les définitions de convergence en probabilité et en loi, puis donner une différence d'interprétation.",
        "Énoncer les implications entre convergence presque sûre, convergence en probabilité et convergence en loi, en précisant que les réciproques ne sont pas générales.",
        "Expliquer pourquoi la consistance d'un estimateur est formulée en termes de convergence en probabilité."
      ]},
      { title: "10. Mini-projet d'application", body: [
        "Simuler des échantillons de tailles croissantes à partir d'une loi connue, calculer la moyenne empirique et comparer son évolution à la moyenne théorique.",
        "Présenter les graines aléatoires, la loi génératrice, les tailles d'échantillon, le code intégral et une interprétation qui distingue résultat de simulation et démonstration mathématique."
      ]}
    ],
    selfCheck: [
      { question: "Quelle convergence définit la consistance usuelle ?", answer: "La convergence en probabilité de l'estimateur vers la vraie valeur du paramètre." },
      { question: "La convergence presque sûre implique-t-elle la convergence en probabilité ?", answer: "Oui." },
      { question: "La convergence en loi décrit-elle nécessairement un rapprochement observation par observation ?", answer: "Non, elle porte sur les distributions." }
    ]
  },
  {
    title: "Loi des grands nombres et théorème central limite",
    objective: "Comprendre la stabilisation des moyennes empiriques et la normalité asymptotique, puis les utiliser pour construire des approximations statistiques.",
    sections: [
      { title: "1. La moyenne empirique", body: [
        "Soient X₁,...,Xₙ des variables indépendantes et identiquement distribuées, de moyenne μ et de variance finie σ². La moyenne empirique est X̄ₙ = (1/n)ΣXᵢ.",
        "La loi des grands nombres explique pourquoi cette moyenne se rapproche de μ lorsque le nombre d'observations augmente. Le théorème central limite décrit la distribution de ses fluctuations autour de μ."
      ], formula: "X̄ₙ = (1/n) Σᵢ₌₁ⁿ Xᵢ" },
      { title: "2. Loi faible et loi forte des grands nombres", body: [
        "Dans une version classique, sous indépendance et conditions de moments appropriées, la loi faible affirme que la moyenne empirique converge en probabilité vers μ. La loi forte affirme, sous des conditions adaptées, qu'elle converge presque sûrement.",
        "La LGN concerne la stabilisation de la moyenne. Elle ne dit pas que chaque observation individuelle se rapproche de μ. Les hypothèses exactes dépendent de la version du théorème utilisée."
      ], formula: "X̄ₙ →ᵖ μ  (LGN faible)    ;    X̄ₙ →ᵃˢ μ  (LGN forte)" },
      { title: "3. Théorème central limite", body: [
        "Lorsque les observations sont indépendantes et identiquement distribuées avec une moyenne et une variance finies, la moyenne centrée et multipliée par √n converge en loi vers une normale centrée réduite après division par σ.",
        "La LGN décrit la convergence de la moyenne vers μ. Le TCL décrit la forme approximative de sa distribution d'échantillonnage autour de μ pour de grands n."
      ], formula: "√n (X̄ₙ − μ) / σ →ᵈ N(0,1)", bullets: [
        "μ : moyenne de la population.",
        "σ² : variance de la population.",
        "√n : vitesse de normalisation classique.",
        "Le TCL est asymptotique, pas une affirmation de normalité exacte pour tout échantillon."
      ]},
      { title: "4. Erreur standard et intervalle de confiance", body: [
        "Sous indépendance et variance commune, la variance de la moyenne empirique est σ²/n. Son erreur standard est σ/√n. En pratique, σ est généralement inconnu et remplacé par l'écart-type empirique s.",
        "Pour un grand échantillon, un intervalle approximatif à 95 % est X̄ ± 1,96 × s/√n, sous les conditions justifiant l'approximation normale."
      ], formula: "SE(X̄) = s/√n ; IC₉₅% ≈ X̄ ± 1,96 × s/√n" },
      { title: "5. Exemple numérique entièrement résolu", body: [
        "Exemple fictif : une enquête donne une moyenne observée de 50 unités, un écart-type de 12 et un échantillon de 144 observations.",
        "L'erreur standard estimée vaut 12/√144 = 1. L'intervalle normal approximatif à 95 % est 50 ± 1,96, soit [48,04 ; 51,96].",
        "Cette formule suppose un plan d'échantillonnage compatible. Avec un sondage complexe, des poids ou des grappes, il faut une variance adaptée au plan."
      ], formula: "SE = 12/12 = 1 ; IC ≈ [48,04 ; 51,96]" },
      { title: "6. Mise en pratique logicielle", body: [
        "Les commandes calculent une moyenne et un intervalle de confiance pour une variable simulée. Pour une enquête réelle, le plan de sondage doit être pris en compte."
      ], code: [
        { label: "Stata", language: "stata", value: "clear\nset seed 2026\nset obs 144\ngen x = rnormal(50,12)\nci means x" },
        { label: "R", language: "r", value: "set.seed(2026)\nx <- rnorm(144, 50, 12)\nmean(x)\nsd(x) / sqrt(length(x))\nt.test(x)$conf.int" },
        { label: "Python", language: "python", value: "import numpy as np\nfrom scipy import stats\nrng = np.random.default_rng(2026)\nx = rng.normal(50, 12, 144)\nmean = x.mean()\nse = stats.sem(x)\nci = stats.t.interval(0.95, len(x)-1, loc=mean, scale=se)\nprint(mean, se, ci)" }
      ]},
      { title: "7. Exercices corrigés", body: [
        "M1 — Si σ=10 et n=100, calculer l'erreur standard. Correction : 10/√100=1.",
        "M2 — Distinguer LGN et TCL. Correction : la LGN donne un résultat de convergence de la moyenne vers μ ; le TCL donne une distribution limite des fluctuations normalisées.",
        "M2 — Pourquoi un grand échantillon ne corrige-t-il pas automatiquement un biais de sélection ? Correction : la taille réduit souvent l'erreur aléatoire, mais ne supprime pas un mécanisme systématique de sélection."
      ]},
      { title: "8. Questions de type examen", body: [
        "Énoncer une version classique de la loi faible des grands nombres et du TCL.",
        "Expliquer la différence entre écart-type et erreur standard.",
        "Discuter les limites de l'intervalle de confiance normal en présence d'un plan de sondage complexe."
      ]},
      { title: "9. Mini-projet d'application", body: [
        "Répéter 1 000 fois le tirage d'échantillons de tailles 25, 100 et 500, calculer la moyenne et comparer la dispersion des moyennes.",
        "Présenter les distributions simulées, l'erreur standard théorique, l'erreur standard empirique et les limites de l'expérience."
      ]}
    ],
    selfCheck: [
      { question: "Que décrit la loi des grands nombres ?", answer: "La stabilisation de la moyenne empirique autour de l'espérance lorsque n augmente." },
      { question: "Que décrit le TCL ?", answer: "La distribution limite des fluctuations centrées et normalisées." },
      { question: "L'erreur standard diminue-t-elle quand n augmente ?", answer: "Dans le cadre classique, elle diminue proportionnellement à 1/√n." }
    ]
  },
  {
    title: "Méthode delta et inférence asymptotique",
    objective: "Utiliser la méthode delta pour obtenir la distribution asymptotique d'une transformation d'estimateur et construire des tests et intervalles de confiance.",
    sections: [
      { title: "1. Pourquoi transformer un estimateur ?", body: [
        "Les paramètres économiques sont parfois exprimés sous une forme transformée : logarithme, rapport, probabilité, élasticité ou fonction non linéaire d'un vecteur de paramètres.",
        "Si un estimateur possède une distribution asymptotique connue, la méthode delta permet, sous régularité, d'étudier la distribution asymptotique d'une fonction suffisamment régulière de cet estimateur."
      ]},
      { title: "2. Énoncé de la méthode delta", body: [
        "Si √n(θ̂ₙ−θ₀) converge en loi vers une normale de variance V et si g est différentiable au voisinage de θ₀ avec une dérivée non nulle, alors g(θ̂ₙ) est asymptotiquement normale après centrage et normalisation.",
        "La variance asymptotique est multipliée par le carré de la dérivée de g évaluée en θ₀."
      ], formula: "√n[g(θ̂ₙ)−g(θ₀)] →ᵈ N(0, [g'(θ₀)]² V)" },
      { title: "3. Version multivariée", body: [
        "Pour un vecteur de paramètres θ et une fonction différentiable g(θ), la dérivée devient le gradient. La variance asymptotique de la transformation est obtenue par la forme quadratique du gradient et de la matrice de variance-covariance.",
        "Cette formule est utilisée pour calculer des erreurs standards d'élasticités, de rapports et d'effets marginaux."
      ], formula: "V_g = ∇g(θ₀)' V ∇g(θ₀)" },
      { title: "4. Exemple numérique : logarithme", body: [
        "Supposons que θ̂ estime θ₀=2 et que √n(θ̂−θ₀) soit asymptotiquement normal de variance V=0,16. Pour g(θ)=ln(θ), la dérivée vaut 1/θ, donc g'(2)=0,5.",
        "La variance asymptotique de √n[ln(θ̂)−ln(2)] vaut 0,5²×0,16=0,04. L'écart-type asymptotique normalisé vaut donc 0,2."
      ], formula: "V_g = (1/2)² × 0,16 = 0,04" },
      { title: "5. Tests asymptotiques et statistique z", body: [
        "Si un estimateur est asymptotiquement normal, une statistique construite en divisant l'écart entre l'estimation et la valeur hypothétique par son erreur standard peut être approximée par une loi normale centrée réduite sous l'hypothèse nulle.",
        "Pour tester H₀: θ=θ₀, la statistique z est (θ̂−θ₀)/SE(θ̂). Une valeur absolue élevée indique une incompatibilité plus forte avec H₀, sous les hypothèses du modèle."
      ], formula: "z = (θ̂ − θ₀) / SE(θ̂)" },
      { title: "6. Exemple de test et intervalle", body: [
        "Exemple fictif : θ̂=0,80 et erreur standard=0,20. Pour H₀: θ=0, la statistique vaut z=4. L'intervalle normal approximatif à 95 % est 0,80 ± 1,96×0,20, soit [0,408 ; 1,192].",
        "La significativité statistique ne prouve pas à elle seule un effet causal. L'interprétation dépend aussi de l'identification, de la spécification et de l'estimation de variance."
      ], formula: "z = 0,80/0,20 = 4 ; IC₉₅% ≈ [0,408 ; 1,192]" },
      { title: "7. Logiciels : calcul d'une transformation", body: [
        "Exemple pédagogique : calculer le logarithme d'un estimateur et appliquer la formule delta à son erreur standard. Ces commandes illustrent le calcul élémentaire et ne remplacent pas le calcul de la matrice de variance-covariance d'un modèle réel."
      ], code: [
        { label: "Stata", language: "stata", value: "scalar theta = 2\nscalar se_theta = 0.4\nscalar g = ln(theta)\nscalar se_g = (1/theta)*se_theta\ndisplay g\ndisplay se_g" },
        { label: "R", language: "r", value: "theta <- 2\nse_theta <- 0.4\ng <- log(theta)\nse_g <- abs(1/theta) * se_theta\nc(g = g, se_delta = se_g)" },
        { label: "Python", language: "python", value: "import numpy as np\ntheta = 2.0\nse_theta = 0.4\ng = np.log(theta)\nse_g = abs(1/theta) * se_theta\nprint(g, se_g)" }
      ]},
      { title: "8. Exercices corrigés", body: [
        "M1 — Pour g(θ)=θ², calculer g'(θ). Correction : g'(θ)=2θ.",
        "M2 — Si θ₀=3 et V=0,09 pour la limite de √n(θ̂−θ₀), quelle est la variance delta pour g(θ)=ln θ ? Correction : (1/3)²×0,09=0,01.",
        "M2 — Pourquoi faut-il une dérivabilité locale de g ? Correction : elle permet l'approximation linéaire locale qui transforme la distribution limite de θ̂ en celle de g(θ̂)."
      ]},
      { title: "9. Questions de type examen", body: [
        "Énoncer la méthode delta univariée et multivariée.",
        "Démontrer la variance asymptotique de ln(θ̂) à partir de celle de θ̂.",
        "Distinguer un test asymptotique d'un test exact en petit échantillon."
      ]},
      { title: "10. Mini-projet d'application", body: [
        "À partir d'une estimation économétrique, calculer l'erreur standard d'une élasticité ou d'un effet marginal par méthode delta.",
        "Documenter le vecteur de paramètres, le gradient, la matrice de variance-covariance, le résultat numérique et l'interprétation économique."
      ]}
    ],
    selfCheck: [
      { question: "À quoi sert la méthode delta ?", answer: "À obtenir la distribution asymptotique d'une transformation différentiable d'un estimateur." },
      { question: "Quelle quantité intervient dans la version multivariée ?", answer: "Le gradient de la fonction et la matrice de variance-covariance asymptotique." },
      { question: "La significativité prouve-t-elle la causalité ?", answer: "Non. Elle concerne le test statistique, pas à elle seule l'identification causale." }
    ]
  }
];
