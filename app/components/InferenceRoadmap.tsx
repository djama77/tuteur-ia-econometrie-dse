/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState } from "react";
import { inferenceLevels, studyWeeks, practiceByLevel, softwareExamples } from "../data/inference-roadmap";

export default function InferenceRoadmap() {
  const [selectedId, setSelectedId] = useState(1);
  const [showCheckpoint, setShowCheckpoint] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const selected = inferenceLevels.find(level => level.id === selectedId) ?? inferenceLevels[0];
  const practice = practiceByLevel[selectedId - 1];

  return <div>
    <div className="eyebrow">Parcours complémentaire · 10 niveaux</div>
    <h1>Statistique inférentielle</h1>
    <p className="lead">Un apprentissage progressif, des bases probabilistes jusqu'à l'analyse autonome des données économiques, démographiques et sociales.</p>
    <section className="hero">
      <div>
        <span className="hero-tag">FONDAMENTAUX → MÉTHODES AVANCÉES</span>
        <h2>Comprendre, calculer, appliquer et interpréter.</h2>
        <p>Chaque niveau présente un objectif, les notions à maîtriser, une application concrète et un point de contrôle pour vérifier les acquis.</p>
        <button className="primary-btn" onClick={() => { setSelectedId(1); setShowCheckpoint(false); setQuizChoice(null); setQuizSubmitted(false); }}>Commencer le niveau 1 →</button>
      </div>
      <div className="hero-stat"><strong>10</strong><span>niveaux de progression</span></div>
    </section>

    <div className="section-head">
      <div><h2>Les 10 niveaux d'apprentissage</h2><p>Sélectionnez un niveau pour afficher son contenu pédagogique.</p></div>
      <button className="secondary-btn" onClick={() => setShowCalendar(value => !value)}>{showCalendar ? "Masquer le calendrier" : "Voir le calendrier · 16 semaines"}</button>
    </div>

    <div className="course-layout">
      <div className="course-list">
        {inferenceLevels.map(level => <button key={level.id} className={selectedId === level.id ? "course-item selected" : "course-item"} onClick={() => { setSelectedId(level.id); setShowCheckpoint(false); setQuizChoice(null); setQuizSubmitted(false); }}>
          <strong>Niveau {level.id} — {level.title}</strong>
          <small>{level.subtitle}</small>
        </button>)}
      </div>
      <article className="lesson">
        <span className="module-code">NIVEAU {selected.id} / 10</span>
        <h2>{selected.title}</h2>
        <p>{selected.subtitle}</p>
        <div className="callout"><b>Objectif pédagogique :</b> {selected.objective}</div>
        <section className="course-section">
          <h3>Notions à étudier</h3>
          <ol>{selected.topics.map(topic => <li key={topic}>{topic}</li>)}</ol>
        </section>
        <section className="course-section">
          <h3>Application pratique</h3>
          <p>{selected.application}</p>
        </section>
        <section className="course-section">
          <h3>Vérifier ses acquis</h3>
          <p>À la fin de ce niveau, vous devez être capable de répondre à cette consigne :</p>
          <button className="secondary-btn" onClick={() => setShowCheckpoint(value => !value)}>{showCheckpoint ? "Masquer le point de contrôle" : "Afficher le point de contrôle"}</button>
          {showCheckpoint && <div className="feedback good">{selected.checkpoint}</div>}
        </section>
        <section className="course-section">
          <h3>Exercice d'application avec correction</h3>
          <p>{practice.exercise}</p>
          <details className="self-check"><summary>Afficher la correction détaillée</summary><p>{practice.correction}</p></details>
        </section>
        <section className="course-section">
          <h3>Quiz de vérification</h3>
          <p>{practice.question}</p>
          {practice.options.map((option, index) => <button key={option} className={"quiz-option " + (quizChoice === index ? "chosen " : "") + (quizSubmitted && index === practice.answer ? "correct " : "") + (quizSubmitted && quizChoice === index && index !== practice.answer ? "wrong" : "")} disabled={quizSubmitted} onClick={() => setQuizChoice(index)}>{String.fromCharCode(65 + index)}. {option}</button>)}
          {!quizSubmitted ? <button className="primary-btn" style={{marginTop:12}} disabled={quizChoice === null} onClick={() => setQuizSubmitted(true)}>Valider ma réponse</button> : <><div className={"feedback " + (quizChoice === practice.answer ? "good" : "bad")}>{quizChoice === practice.answer ? "Bonne réponse. " : "À revoir. "}{practice.explanation}</div><button className="secondary-btn" onClick={() => { setQuizChoice(null); setQuizSubmitted(false); }}>Recommencer le quiz</button></>}
        </section>
        <section className="course-section">
          <h3>Premiers essais sur logiciel</h3>
          <p>Exemple de commandes pour explorer une variable de revenu et réaliser un premier test sur des données locales. Remplacez le nom du fichier et des variables par ceux de votre base, puis vérifiez le plan de sondage avant toute inférence.</p>
          <div className="code-grid">
            <div className="code-panel"><div className="code-label">STATA</div><pre><code>{softwareExamples.stata}</code></pre></div>
            <div className="code-panel"><div className="code-label">R</div><pre><code>{softwareExamples.r}</code></pre></div>
            <div className="code-panel"><div className="code-label">Python</div><pre><code>{softwareExamples.python}</code></pre></div>
          </div>
          <p className="lead">Ces commandes sont des points de départ pédagogiques. Le test t à un échantillon compare la moyenne à 50 000 dans Python uniquement ; adaptez l'hypothèse à votre question et utilisez les commandes d'enquête complexe lorsque les données proviennent d'un sondage stratifié ou en grappes.</p>
        </section>
        <div className="section-head">
          <button className="secondary-btn" disabled={selected.id === 1} onClick={() => { setSelectedId(id => Math.max(1, id - 1)); setShowCheckpoint(false); setQuizChoice(null); setQuizSubmitted(false); }}>← Niveau précédent</button>
          <button className="primary-btn" disabled={selected.id === 10} onClick={() => { setSelectedId(id => Math.min(10, id + 1)); setShowCheckpoint(false); setQuizChoice(null); setQuizSubmitted(false); }}>Niveau suivant →</button>
        </div>
      </article>
    </div>

    {showCalendar && <section className="panel" style={{marginTop:24}}>
      <div className="panel-head"><h2>Calendrier indicatif sur 16 semaines</h2><span>Parcours intensif</span></div>
      <p className="lead">Ce calendrier donne un rythme de première découverte. Les méthodes avancées et les logiciels demandent souvent des séances supplémentaires pour être réellement maîtrisés.</p>
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"collapse",textAlign:"left"}}>
          <thead><tr><th style={{padding:12}}>Période</th><th style={{padding:12}}>Contenu</th><th style={{padding:12}}>Niveau</th></tr></thead>
          <tbody>{studyWeeks.map(row => <tr key={row[0]} style={{borderTop:"1px solid #e8edf3"}}>{row.map(cell => <td key={cell} style={{padding:12}}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <div className="callout"><b>Méthode de travail :</b> pour chaque notion, suivre quatre étapes : comprendre la définition, réaliser des calculs, appliquer sur STATA/R/Python, puis interpréter les résultats dans un contexte réel.</div>
    </section>}
    <section className="panel" style={{marginTop:24}}>
      <div className="panel-head"><h2>Compétences visées</h2><span>À l'issue du parcours</span></div>
      <div className="two-col">
        <div><h3>Raisonnement statistique</h3><p>Formuler une question, définir la population, choisir une méthode et vérifier les hypothèses.</p></div>
        <div><h3>Pratique logicielle</h3><p>Préparer les données, produire des analyses reproductibles et contrôler les résultats.</p></div>
        <div><h3>Interprétation</h3><p>Lire les coefficients, les intervalles et les valeurs-p sans confondre association et causalité.</p></div>
        <div><h3>Aide à la décision</h3><p>Présenter les résultats, leurs limites et des recommandations adaptées aux décideurs.</p></div>
      </div>
    </section>
  </div>;
}
