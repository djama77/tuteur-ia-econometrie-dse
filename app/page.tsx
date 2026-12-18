/* eslint-disable react/no-unescaped-entities */
"use client";

import { useEffect, useMemo, useState } from "react";
import { m201Course } from "./data/m2-01";
import { m202Course } from "./data/m2-02";
import { m116Course } from "./data/m1-16";
import TutorChat from "./components/TutorChat";
import InferenceRoadmap from "./components/InferenceRoadmap";

type Level = "M1" | "M2";
type Module = { code: string; title: string; description: string; chapters: string[]; duration: string };

const modules: Record<Level, Module[]> = {
  M1: [
    { code:"M1-01", title:"Initiation aux logiciels statistiques", description:"Prendre en main les outils, les bases de données et les premières analyses.", chapters:["Environnement de travail et types de données","Importation, nettoyage et préparation","Statistiques descriptives et graphiques"], duration:"3 chapitres" },
    { code:"M1-02", title:"Modèle linéaire général", description:"Comprendre la régression, les hypothèses MCO et les tests statistiques.", chapters:["Régression linéaire simple","Régression linéaire multiple et MCO","Tests de Student et Fisher, R²","Multicolinéarité et hétéroscédasticité"], duration:"4 chapitres" },
    { code:"M1-03", title:"Bases de données", description:"Organiser les données et interroger une base avec SQL.", chapters:["Modèle relationnel","Clés et relations entre tables","Requêtes SQL et jointures"], duration:"3 chapitres" },
    { code:"M1-04", title:"Techniques de sondage", description:"Maîtriser les plans de sondage, pondérations et estimateurs.", chapters:["Population, échantillon et base de sondage","Sondage aléatoire et stratifié","Pondérations et variance"], duration:"3 chapitres" },
    { code:"M1-05", title:"Datamining", description:"Explorer les données, réduire les dimensions et classifier.", chapters:["Préparation et exploration","Analyse en composantes principales","Classification et arbres de décision"], duration:"3 chapitres" },
    { code:"M1-06", title:"Communication de crise", description:"Communiquer l'information et les résultats statistiques.", chapters:["Communication institutionnelle","Gestion de l'information sensible","Rédaction de notes et rapports"], duration:"3 chapitres" },
    { code:"M1-07", title:"Évaluation d'impact des projets", description:"Comprendre le contrefactuel et les méthodes d'identification causale.", chapters:["Théorie du changement et chaîne de résultats","Biais de sélection et contrefactuel","PSM, différences-en-différences et variables instrumentales"], duration:"3 chapitres" },
    { code:"M1-08", title:"Cartographie", description:"Relier données statistiques, coordonnées et analyses spatiales.", chapters:["Données vectorielles et raster","Projection et géoréférencement","Cartographie thématique avec QGIS"], duration:"3 chapitres" },
    { code:"M1-09", title:"Traitement des données d'enquêtes", description:"Contrôler, nettoyer, pondérer et documenter les données d'enquête.", chapters:["Questionnaire et codification","Contrôle de cohérence et nettoyage","Pondération et tableaux statistiques"], duration:"3 chapitres" },
    { code:"M1-10", title:"Analyse des données de panel", description:"Distinguer effets fixes, effets aléatoires et modèles poolés.", chapters:["Structure des données de panel","Effets fixes et effets aléatoires","Test de Hausman"], duration:"3 chapitres" },
    { code:"M1-11", title:"Variables qualitatives", description:"Modéliser les choix binaires, ordinaux et multinomiaux.", chapters:["Variables binaires et qualitatives","Logit et Probit","Effets marginaux et interprétation"], duration:"3 chapitres" },
    { code:"M1-12", title:"Séries temporelles", description:"Étudier stationnarité, autocorrélation et modèles ARIMA.", chapters:["Tendance et saisonnalité","Stationnarité et tests de racine unitaire","AR, MA, ARMA et ARIMA"], duration:"3 chapitres" },
    { code:"M1-13", title:"Analyse statistique et inférence", description:"Maîtriser estimation, tests d'hypothèses et ANOVA.", chapters:["Lois statistiques et échantillonnage","Estimation et intervalles de confiance","Tests d'hypothèses et ANOVA"], duration:"3 chapitres" },
    { code:"M1-14", title:"Communication et rédaction statistique", description:"Présenter une problématique, des tableaux et des résultats.", chapters:["Problématique et objectifs","Tableaux et graphiques","Rapport et présentation orale"], duration:"3 chapitres" },
    { code:"M1-15", title:"Compléments mathématiques", description:"Consolider algèbre linéaire, dérivées et optimisation.", chapters:["Matrices et systèmes d'équations","Dérivées partielles","Optimisation et conditions du premier ordre"], duration:"3 chapitres" },
    { code:"M1-16", title:"Statistique descriptive et probabilités", description:"Décrire les données, raisonner sur les événements aléatoires et maîtriser les lois utiles à l’inférence.", chapters:["Statistique descriptive et exploration des données","Probabilités : événements et règles fondamentales","Variables aléatoires et lois usuelles"], duration:"3 chapitres" }
  ],
  M2: [
    { code:"M2-01", title:"Économétrie théorique avancée", description:"Étudier identification, propriétés et comportement des estimateurs.", chapters:["Modélisation et identification","Biais, variance et efficacité","Consistance et normalité asymptotique"], duration:"3 chapitres" },
    { code:"M2-02", title:"Statistique asymptotique", description:"Comprendre les convergences et les grands théorèmes limites.", chapters:["Convergence en probabilité et en loi","Loi des grands nombres et TCL","Méthode delta et inférence asymptotique"], duration:"3 chapitres" },
    { code:"M2-03", title:"Maximum de vraisemblance", description:"Construire la vraisemblance et étudier les tests associés.", chapters:["Vraisemblance et log-vraisemblance","Score et information de Fisher","Tests LR, Wald et LM"], duration:"3 chapitres" },
    { code:"M2-04", title:"Endogénéité et variables instrumentales", description:"Identifier les sources d'endogénéité et les instruments valides.", chapters:["Sources et conséquences de l'endogénéité","Pertinence et exogénéité","Identification et instruments faibles"], duration:"3 chapitres" },
    { code:"M2-05", title:"Doubles moindres carrés (2SLS)", description:"Mettre en œuvre les deux étapes et interpréter les estimations.", chapters:["Principe des 2SLS","Première et deuxième étapes","Tests et interprétation économique"], duration:"3 chapitres" },
    { code:"M2-06", title:"Méthode des moments généralisés", description:"Utiliser les conditions de moments et les estimateurs GMM.", chapters:["Conditions de moments","GMM à une et deux étapes","Tests de suridentification"], duration:"3 chapitres" },
    { code:"M2-07", title:"Économétrie des panels avancée", description:"Approfondir panels dynamiques et estimateurs GMM.", chapters:["Hétérogénéité non observée","GMM en différence et système","Tests d'autocorrélation et instruments"], duration:"3 chapitres" },
    { code:"M2-08", title:"Séries temporelles avancées", description:"Analyser racines unitaires, cointégration et modèles ARDL.", chapters:["Processus stochastiques et stationnarité","Tests ADF et PP, cointégration","Modèles ECM et ARDL"], duration:"3 chapitres" },
    { code:"M2-09", title:"Modèles VAR et VECM", description:"Étudier les systèmes dynamiques et les chocs.", chapters:["Spécification et retards du VAR","Causalité de Granger et réponses impulsionnelles","Cointégration et VECM"], duration:"3 chapitres" },
    { code:"M2-10", title:"Microéconométrie avancée", description:"Approfondir choix discrets, comptage, durée et sélection.", chapters:["Logit, Probit et modèles ordonnés","Tobit et modèles de comptage","Modèles de durée et sélection"], duration:"3 chapitres" },
    { code:"M2-11", title:"Inférence causale", description:"Construire une stratégie d'identification causale crédible.", chapters:["Contrefactuel et identification","Différences-en-différences et discontinuité","Appariement et estimateurs doubles robustes"], duration:"3 chapitres" },
    { code:"M2-12", title:"Évaluation d'impact avancée", description:"Concevoir une évaluation et tester la robustesse des résultats.", chapters:["Plan d'évaluation et randomisation","Méthodes quasi expérimentales","Robustesse, sensibilité et validité"], duration:"3 chapitres" },
    { code:"M2-13", title:"Économétrie spatiale", description:"Modéliser dépendances spatiales et effets de débordement.", chapters:["Matrice de pondération et Moran","Modèles SAR, SEM et SDM","Effets directs et indirects"], duration:"3 chapitres" },
    { code:"M2-14", title:"Modèles de volatilité", description:"Estimer ARCH/GARCH et prévoir la volatilité.", chapters:["Hétéroscédasticité conditionnelle","Modèles ARCH et GARCH","Diagnostic et prévision"], duration:"3 chapitres" },
    { code:"M2-15", title:"Régression quantile", description:"Analyser les effets aux différents quantiles de la distribution.", chapters:["Quantiles et fonction de perte","Estimation de la régression quantile","Interprétation et hétérogénéité"], duration:"3 chapitres" },
    { code:"M2-16", title:"Machine Learning et économétrie", description:"Comparer régularisation, arbres et méthodes d'ensemble.", chapters:["Apprentissage supervisé et non supervisé","LASSO, Ridge et Elastic Net","Validation croisée et interprétabilité"], duration:"3 chapitres" },
    { code:"M2-17", title:"Données complexes et Big Data", description:"Préparer, fusionner et analyser des données à grande échelle.", chapters:["Données administratives et longitudinales","Prétraitement et fusion de bases","Qualité, confidentialité et reproductibilité"], duration:"3 chapitres" },
    { code:"M2-18", title:"Programmation statistique avancée", description:"Automatiser les analyses avec Stata, R et Python.", chapters:["Stata : estimation et automatisation","R : manipulation et modélisation","Python : pandas, Statsmodels et Scikit-learn"], duration:"3 chapitres" },
    { code:"M2-19", title:"Méthodologie de recherche scientifique", description:"Construire une problématique, une méthode et une revue de littérature.", chapters:["Question, objectifs et hypothèses","Revue de littérature et cadre conceptuel","Données, variables et stratégie empirique"], duration:"3 chapitres" },
    { code:"M2-20", title:"Mémoire et communication scientifique", description:"Préparer l'analyse empirique, la rédaction et la soutenance.", chapters:["Construction du plan et préparation des données","Analyse, interprétation et rédaction","Références et préparation de la soutenance"], duration:"3 chapitres" }
  ]
};

const diagnostic = [
  { question:"Dans une régression linéaire, que représente le résidu ?", options:["La valeur prédite par le modèle","La différence entre valeur observée et valeur prédite","La moyenne de la variable expliquée"], answer:1, explanation:"Le résidu est eᵢ = yᵢ − ŷᵢ. Il mesure l'écart entre l'observation réelle et la prédiction du modèle." },
  { question:"Quelle condition caractérise l'endogénéité d'un régresseur X ?", options:["Cov(X, u) ≠ 0","La moyenne de X est nulle","La variable Y est toujours binaire"], answer:0, explanation:"Un régresseur est endogène lorsque sa corrélation avec le terme d'erreur n'est pas nulle." },
  { question:"À quoi sert le test de Hausman dans un modèle de panel ?", options:["À tester la normalité","À comparer effets fixes et effets aléatoires","À mesurer la multicolinéarité"], answer:1, explanation:"Le test de Hausman aide à choisir entre effets fixes et effets aléatoires sous les hypothèses du modèle." },
  { question:"Quelle propriété est nécessaire pour qu'une série soit stationnaire au sens faible ?", options:["Une moyenne et une variance constantes, une covariance dépendant du retard","Une tendance strictement croissante","Une variance qui augmente avec le temps"], answer:0, explanation:"La stationnarité faible exige notamment une moyenne et une variance constantes et une covariance fonction du seul décalage temporel." },
  { question:"Dans une stratégie de variables instrumentales, un instrument valide doit notamment être :", options:["Corrélé avec l'erreur structurelle","Pertinent et exogène","Identique à la variable dépendante"], answer:1, explanation:"L'instrument doit expliquer le régresseur endogène (pertinence) sans être corrélé à l'erreur structurelle (exogénéité)." }
];

const intro = {
  "M1-02": { intro:"Le modèle linéaire général permet d'expliquer une variable quantitative à partir d'une ou de plusieurs variables explicatives. Il constitue un socle de l'économétrie appliquée.", formula:"Yᵢ = β₀ + β₁Xᵢ + εᵢ", symbols:["Yᵢ : variable expliquée pour l'individu i.","β₀ : constante du modèle.","β₁ : effet associé à Xᵢ, toutes choses égales par ailleurs.","Xᵢ : variable explicative.","εᵢ : terme d'erreur, qui regroupe les facteurs non observés."], example:"Exemple pédagogique fictif : on cherche à expliquer la dépense mensuelle d'un ménage par son revenu. Si le coefficient estimé du revenu est 0,35, une hausse d'une unité monétaire du revenu est associée à une hausse moyenne estimée de 0,35 unité de dépense, dans le cadre du modèle." },
  "M2-04": { intro:"L'endogénéité apparaît lorsqu'une variable explicative est corrélée avec le terme d'erreur. Dans ce cas, les conditions usuelles des moindres carrés ordinaires ne sont plus satisfaites et l'estimation peut être biaisée et non convergente.", formula:"Cov(Xᵢ, uᵢ) ≠ 0", symbols:["Xᵢ : régresseur potentiellement endogène.","uᵢ : terme d'erreur structurelle.","Cov(Xᵢ, uᵢ) : covariance entre le régresseur et l'erreur."], example:"Exemple pédagogique : mesurer l'effet de la formation sur le salaire. Si la motivation influence à la fois la participation à la formation et le salaire, mais n'est pas observée, elle peut créer un biais de variable omise." },
  "M2-02": { intro:"La statistique asymptotique étudie le comportement des estimateurs et des statistiques lorsque la taille de l'échantillon augmente. Elle permet de justifier des approximations utiles pour l'inférence.", formula:"√n (θ̂ₙ − θ₀) →ᵈ N(0, V)", symbols:["n : taille de l'échantillon.","θ̂ₙ : estimateur de θ₀.","θ₀ : vraie valeur du paramètre.","→ᵈ : convergence en distribution.","N(0, V) : loi normale centrée de variance V."], example:"À mesure que n augmente, la distribution de l'estimateur correctement normalisé peut être approchée par une loi normale, sous des conditions précises." }
};

function getLesson(module: Module, chapterIndex: number) {
  const details = intro[module.code as keyof typeof intro];
  return {
    intro: details?.intro ?? `Ce chapitre présente les notions essentielles de « ${module.title} ». Le cours complet sera enrichi à partir des supports pédagogiques réellement fournis afin de respecter le contenu enseigné.`,
    formula: details?.formula ?? "Notations et formules à établir selon le modèle étudié",
    symbols: details?.symbols ?? ["Définir chaque variable et chaque paramètre avant tout calcul.","Préciser les hypothèses nécessaires à l'application de la méthode.","Distinguer le résultat mathématique de son interprétation économique."],
    example: details?.example ?? "Exemple pédagogique à construire progressivement : préciser la question étudiée, les données nécessaires, la méthode, les calculs, puis l'interprétation. Aucune donnée réelle ni aucun résultat empirique n'est supposé ici."
  };
}

export default function Home() {
  const [level,setLevel] = useState<Level>("M2");
  const [page,setPage] = useState("dashboard");
  const [selectedCode,setSelectedCode] = useState("M2-01");
  const [chapterIndex,setChapterIndex] = useState(0);
  const [search,setSearch] = useState("");
  const [completed,setCompleted] = useState<string[]>([]);
  const [answers,setAnswers] = useState<number[]>([]);
  const [submitted,setSubmitted] = useState(false);

  useEffect(()=>{ const saved=window.localStorage.getItem("dse-progress"); if(saved){try{setCompleted(JSON.parse(saved) as string[])}catch{setCompleted([])}} },[]);
  useEffect(()=>{ window.localStorage.setItem("dse-progress",JSON.stringify(completed)); },[completed]);

  const list = modules[level];
  const selected = list.find(m=>m.code===selectedCode) ?? list[0];
  const lesson = getLesson(selected,chapterIndex);
  const detailedCourse = selected.code === "M1-16" ? m116Course : selected.code === "M2-02" ? m202Course : m201Course;
  const filtered = useMemo(()=>list.filter(m=>(m.title+" "+m.code+" "+m.description).toLowerCase().includes(search.toLowerCase())),[list,search]);
  const total = Object.values(modules).flat().reduce((sum, module) => sum + module.chapters.length, 0);
  const percent = Math.round(completed.length/total*100);
  const score = diagnostic.reduce((sum,q,i)=>sum+(answers[i]===q.answer?1:0),0);

  function changeLevel(next:Level){setLevel(next);setSelectedCode(next==="M1"?"M1-02":"M2-01");setChapterIndex(0);setSearch("");}
  function openModule(module:Module){setSelectedCode(module.code);setChapterIndex(0);setPage("courses");}
  function markComplete(){const key=selected.code+"-"+chapterIndex;if(!completed.includes(key))setCompleted(old=>[...old,key]);}
  function startDiagnostic(){setAnswers([]);setSubmitted(false);setPage("diagnostic");}
  function nav(next:string){setPage(next);}

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">DSE</div><div><div className="brand-name">TUTEUR IA<br/>ÉCONOMÉTRIE</div><div className="brand-sub">Master 1 & Master 2</div></div></div>
      <nav>
        <div className="nav-label">ESPACE D'APPRENTISSAGE</div>
        <div className="nav-list">
          <button className={page==="dashboard"?"nav-btn active":"nav-btn"} onClick={()=>nav("dashboard")}><span className="nav-icon">⌂</span>Tableau de bord</button>
          <button className={page==="courses"?"nav-btn active":"nav-btn"} onClick={()=>nav("courses")}><span className="nav-icon">▤</span>Cours et matières</button>
          <button className={page==="inference"?"nav-btn active":"nav-btn"} onClick={()=>nav("inference")}><span className="nav-icon">∑</span>Statistique inférentielle</button>
          <button className={page==="diagnostic"?"nav-btn active":"nav-btn"} onClick={startDiagnostic}><span className="nav-icon">◎</span>Diagnostic initial</button>
          <button className={page==="progress"?"nav-btn active":"nav-btn"} onClick={()=>nav("progress")}><span className="nav-icon">↗</span>Ma progression</button>
        </div>
        <div className="nav-label" style={{marginTop:28}}>NIVEAUX</div>
        <div className="nav-list">
          <button className="nav-btn" onClick={()=>{changeLevel("M1");nav("courses")}}><span className="nav-icon">01</span>Master 1 · Consolidation</button>
          <button className="nav-btn" onClick={()=>{changeLevel("M2");nav("courses")}}><span className="nav-icon">02</span>Master 2 · Approfondissement</button>
        </div>
      </nav>
      <div className="sidebar-bottom"><strong>Un apprentissage progressif</strong><p>Le Master 2 est prioritaire. Le Master 1 sert à revoir les prérequis lorsqu'une difficulté apparaît.</p></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="breadcrumb">DSE <span> / </span><b>{page==="dashboard"?"Tableau de bord":page==="courses"?"Cours et matières":page==="diagnostic"?"Diagnostic initial":"Ma progression"}</b></div><div className="profile"><div className="avatar">É</div><span>Mon espace étudiant</span></div></header>
      <div className="content">
        {page==="dashboard" && <>
          <div className="eyebrow">Dakar School of Economics · Espace personnel</div>
          <h1>Bonjour et bienvenue dans votre tuteur IA.</h1>
          <p className="lead">Apprenez l'économétrie et la statistique appliquée avec une progression structurée, des explications accessibles et des exercices de niveau Master.</p>
          <section className="hero"><div><span className="hero-tag">PARCOURS PERSONNALISÉ · M1 + M2</span><h1>Comprendre les méthodes. Maîtriser les raisonnements. Savoir les appliquer.</h1><p>Un espace pour consolider les fondamentaux du Master 1 et approfondir les enseignements du Master 2, avec des liens explicites entre les deux niveaux.</p><button className="primary-btn" onClick={()=>nav("courses")}>Continuer mon apprentissage →</button></div><div className="hero-stat"><strong>60 %</strong><span>Priorité indicative au Master 2</span></div></section>
          <div className="stats">
            <div className="stat-card"><div className="stat-top"><span>Matières Master 1</span><span>◫</span></div><div className="stat-number">16</div><div className="stat-note">Référentiel de consolidation</div></div>
            <div className="stat-card"><div className="stat-top"><span>Modules Master 2</span><span>⌁</span></div><div className="stat-number">20</div><div className="stat-note">Parcours d'approfondissement</div></div>
            <div className="stat-card"><div className="stat-top"><span>Chapitres terminés</span><span>✓</span></div><div className="stat-number">{completed.length}</div><div className="stat-note">Progression enregistrée sur cet appareil</div></div>
            <div className="stat-card"><div className="stat-top"><span>Progression globale</span><span>↗</span></div><div className="stat-number">{percent}%</div><div className="progress-track"><div className="progress-fill" style={{width:percent+"%"}}/></div></div>
          </div>
          <div className="section-head"><div><h2>Accéder aux matières</h2><p>Choisissez un niveau et ouvrez un module pour étudier.</p></div><div className="level-switch"><button className={level==="M1"?"selected":""} onClick={()=>changeLevel("M1")}>Master 1</button><button className={level==="M2"?"selected":""} onClick={()=>changeLevel("M2")}>Master 2</button></div></div>
          <div className="module-grid">{list.slice(0,6).map(m=><article className="module-card" key={m.code} onClick={()=>openModule(m)}><span className="module-code">{m.code}</span><h3>{m.title}</h3><p>{m.description}</p><div className="module-foot"><span>{m.duration}</span><span>Ouvrir →</span></div></article>)}</div>
          <div className="two-col"><section className="panel"><div className="panel-head"><h3>Votre méthode de travail</h3><span>Progression recommandée</span></div>{["Vérifier les prérequis du chapitre","Étudier le cours et les démonstrations","Résoudre un exercice avant la correction","Faire une synthèse et un test d'évaluation"].map((x,i)=><div className="activity-row" key={x}><div className="activity-icon">{["01","02","03","04"][i]}</div><div><strong>{x}</strong><small>{["Diagnostic ciblé","Explication progressive","Apprentissage actif","Mémorisation et vérification"][i]}</small></div></div>)}</section><section className="panel"><div className="panel-head"><h3>Évaluer mes acquis</h3><span>5 questions</span></div><p className="lead">Un premier diagnostic permet d'identifier les notions à consolider avant d'aborder les chapitres avancés.</p><button className="primary-btn" onClick={startDiagnostic}>Commencer le diagnostic →</button></section></div>
        </>}
        {page==="courses" && <>
          <div className="eyebrow">Bibliothèque pédagogique</div><h1>Cours et matières</h1><p className="lead">Sélectionnez un niveau, recherchez une matière puis choisissez un chapitre. Les contenus seront progressivement enrichis avec les supports officiels transmis.</p>
          <div className="section-head"><div className="level-switch"><button className={level==="M1"?"selected":""} onClick={()=>changeLevel("M1")}>Master 1 · 16 matières</button><button className={level==="M2"?"selected":""} onClick={()=>changeLevel("M2")}>Master 2 · 20 modules</button></div><input className="search" placeholder="Rechercher une matière..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
          <div className="course-layout"><div className="course-list">{filtered.map(m=><button key={m.code} className={selected.code===m.code?"course-item selected":"course-item"} onClick={()=>{setSelectedCode(m.code);setChapterIndex(0)}}><strong>{m.title}</strong><small>{m.code} · {m.chapters.length} chapitres</small></button>)}{filtered.length===0&&<div className="empty">Aucune matière trouvée.</div>}</div>
            <article className="lesson"><span className="module-code">{selected.code} · {level==="M2"?"APPROFONDISSEMENT":"CONSOLIDATION"}</span><h2>{selected.title}</h2><p>{selected.description}</p><h3>Chapitres du module</h3>{selected.chapters.map((c,i)=><button key={c} className={chapterIndex===i?"course-item selected":"course-item"} style={{width:"100%",margin:"5px 0",textAlign:"left"}} onClick={()=>setChapterIndex(i)}><strong>Chapitre {i+1} — {c}</strong><small>{completed.includes(selected.code+"-"+i)?"✓ Terminé":"À étudier"}</small></button>)}
              <div className="section-head"><div><h3>Leçon sélectionnée</h3><p>Chapitre {chapterIndex+1} : {selected.chapters[chapterIndex]}</p></div></div>{(selected.code==="M1-16" || selected.code==="M2-01" || selected.code==="M2-02") ? <div className="course-content"><div className="callout"><b>Objectif du chapitre :</b> {detailedCourse[chapterIndex].objective}</div>{detailedCourse[chapterIndex].sections.map((section,index)=><section className="course-section" key={section.title}><h3>{section.title}</h3>{section.body.map((paragraph,i)=><p key={i}>{paragraph}</p>)}{section.formula&&<div className="formula">{section.formula}</div>}{section.bullets&&<ul>{section.bullets.map(item=><li key={item}>{item}</li>)}</ul>}{section.code&&<div className="code-grid">{section.code.map(snippet=><div className="code-panel" key={snippet.label}><div className="code-label">{snippet.label} · {snippet.language}</div><pre><code>{snippet.value}</code></pre></div>)}</div>}</section>)}<section className="course-section"><h3>Auto-évaluation</h3>{detailedCourse[chapterIndex].selfCheck.map((item,i)=><details className="self-check" key={i}><summary>{i+1}. {item.question}</summary><p>{item.answer}</p></details>)}</section></div> : <><div className="callout">{lesson.intro}</div><h3>Relation ou formule centrale</h3><div className="formula">{lesson.formula}</div><h3>Comprendre les symboles</h3><ul>{lesson.symbols.map(s=><li key={s}>{s}</li>)}</ul><h3>Exemple et application</h3><p>{lesson.example}</p><div className="callout"><b>Exigence pédagogique :</b> les démonstrations complètes, exercices corrigés, applications Stata/R/Python et références seront ajoutés chapitre par chapitre. Les exemples fictifs seront identifiés comme tels.</div></>}<TutorChat moduleCode={selected.code} chapterIndex={chapterIndex} />
              <button className="primary-btn" onClick={markComplete}>{completed.includes(selected.code+"-"+chapterIndex)?"Chapitre déjà marqué comme terminé":"Marquer ce chapitre comme terminé ✓"}</button>
            </article></div>
        </>}
        {page==="inference" && <InferenceRoadmap />}
        {page==="diagnostic" && <>
          <div className="eyebrow">Évaluation de départ</div><h1>Diagnostic initial</h1><p className="lead">Répondez aux cinq questions. Le résultat donne une première indication de vos acquis en statistique et économétrie ; il ne remplace pas une évaluation universitaire complète.</p>
          <section className="panel" style={{maxWidth:850,marginTop:20}}><div className="panel-head"><h3>Test de positionnement M1 / M2</h3><span>{answers.length} / {diagnostic.length} réponses</span></div>{diagnostic.map((q,i)=><div key={i} style={{padding:"15px 0",borderBottom:"1px solid #edf0f5"}}><h3>{i+1}. {q.question}</h3>{q.options.map((o,j)=><button key={j} disabled={submitted} className={"quiz-option "+(answers[i]===j?"chosen ":"")+(submitted&&j===q.answer?"correct ":"")+(submitted&&answers[i]===j&&j!==q.answer?"wrong":"")} onClick={()=>setAnswers(old=>{const n=[...old];n[i]=j;return n})}>{String.fromCharCode(65+j)}. {o}</button>)}{submitted&&<div className={"feedback "+(answers[i]===q.answer?"good":"bad")}>{answers[i]===q.answer?"Bonne réponse. ":"À revoir. "}{q.explanation}</div>}</div>)}{!submitted?<button className="primary-btn" style={{marginTop:18}} disabled={answers.filter(a=>a!==undefined).length!==diagnostic.length} onClick={()=>setSubmitted(true)}>Corriger mes réponses</button>:<><div className="callout"><b>Votre résultat : {score} / {diagnostic.length}</b><br/>{score>=4?"Très bon point de départ. Poursuivez avec les modules avancés et vérifiez les prérequis propres à chaque chapitre.":score>=2?"Des acquis sont présents. Consolidez les notions indiquées dans les corrections avant de poursuivre.":"Commencez par les fondamentaux de statistique, de régression et d'inférence avant les méthodes avancées."}</div><button className="secondary-btn" onClick={startDiagnostic}>Recommencer le test</button></>}</section>
        </>}
        {page==="progress" && <>
          <div className="eyebrow">Tableau de suivi</div><h1>Ma progression</h1><p className="lead">Les chapitres que vous marquez comme terminés sont enregistrés localement sur cet appareil.</p><section className="panel" style={{marginTop:20}}><div className="panel-head"><h3>Progression pédagogique</h3><strong>{percent}%</strong></div><div className="progress-track" style={{height:10}}><div className="progress-fill" style={{width:percent+"%"}}/></div><p className="lead">{completed.length} chapitre(s) marqué(s) terminé(s) sur {total} chapitres prévus dans cette première architecture.</p><h3 style={{marginTop:24}}>Chapitres validés</h3>{completed.length===0?<div className="empty" style={{marginTop:12}}>Aucun chapitre terminé pour le moment. Ouvrez une matière et marquez un chapitre après l'avoir étudié.</div>:completed.map(key=><div className="activity-row" key={key}><div className="activity-icon">✓</div><div><strong>{key}</strong><small>Marqué comme terminé</small></div></div>)}<button className="secondary-btn" style={{marginTop:18}} onClick={()=>{if(window.confirm("Effacer toute la progression enregistrée sur cet appareil ?"))setCompleted([])}}>Réinitialiser ma progression</button></section>
        </>}
        <p className="footer-note">Version initiale de démonstration · Référentiel pédagogique construit à partir du cahier des charges fourni. Les modules ne constituent pas une reproduction certifiée de la maquette officielle de Dakar School of Economics. Les contenus scientifiques détaillés seront validés et enrichis à partir des supports de cours transmis.</p>
      </div>
    </main>
  </div>;
}