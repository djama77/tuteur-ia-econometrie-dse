/* eslint-disable react/no-unescaped-entities */
"use client";

import { FormEvent, useState } from "react";

type Message = { role: "student" | "tutor"; text: string; source?: string };

export default function TutorChat({ moduleCode, chapterIndex }: { moduleCode: string; chapterIndex: number }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "tutor", text: "Bonjour ! Posez une question sur la leçon affichée. Je recherche d'abord dans le contenu pédagogique disponible et je vous indique la section utilisée." }
  ]);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = question.trim();
    if (!text || loading) return;
    setMessages(old => [...old, { role: "student", text }]);
    setQuestion("");
    setLoading(true);
    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text, moduleCode, chapterIndex })
      });
      const data = await response.json() as { answer?: string; source?: string; error?: string };
      if (!response.ok) throw new Error(data.error ?? "Une erreur est survenue.");
      setMessages(old => [...old, { role: "tutor", text: data.answer ?? "Aucune réponse disponible.", source: data.source }]);
    } catch (error) {
      setMessages(old => [...old, { role: "tutor", text: error instanceof Error ? error.message : "Impossible de joindre le tuteur." }]);
    } finally {
      setLoading(false);
    }
  }

  return <section className="tutor-box">
    <div className="tutor-heading"><div><span className="module-code">ASSISTANT PÉDAGOGIQUE</span><h3>Interroger le tuteur</h3></div><span className="tutor-status">Mode contextuel</span></div>
    <p className="tutor-disclaimer">Version initiale : réponses retrouvées dans le cours intégré. Ce module n'est pas encore connecté à un grand modèle d'IA externe.</p>
    <div className="tutor-messages" aria-live="polite">
      {messages.map((message, index) => <div className={"tutor-message " + message.role} key={index}>
        <strong>{message.role === "student" ? "Vous" : "Tuteur"}</strong>
        <p>{message.text}</p>
        {message.source && <small>Source pédagogique : {message.source}</small>}
      </div>)}
      {loading && <div className="tutor-message tutor"><strong>Tuteur</strong><p>Recherche dans le cours…</p></div>}
    </div>
    <form className="tutor-form" onSubmit={submit}>
      <textarea value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ex. : Quelle est la différence entre biais et variance ?" maxLength={1200} rows={3} />
      <button className="primary-btn" type="submit" disabled={loading || question.trim().length < 3}>{loading ? "Recherche…" : "Envoyer la question →"}</button>
    </form>
  </section>;
}
