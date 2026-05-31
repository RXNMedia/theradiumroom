"use client";

import { useState } from "react";

export default function TutorBox({
  title,
  subtitle,
  placeholder,
}: {
  title: string;
  subtitle: string;
  placeholder: string;
}) {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function askTutor() {
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tutor`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question })
      });

      const data = await res.json();
      setResponse(data.response);
    } catch {
      setResponse("Could not connect to the tutor backend.");
    }

    setLoading(false);
  }

  return (
    <main className="rr-main">
      <section className="rr-course-hero">
        <p className="rr-kicker">{subtitle}</p>
        <h1 className="rr-title small">{title}</h1>
        <p className="rr-subtitle compact">
          Ask for hints, explanations, or step-by-step help.
        </p>
      </section>

      <section className="rr-tutor-wrap">
        <div className="rr-tutor-card">
          <label className="rr-tutor-label">Your Question</label>

          <textarea
            className="rr-tutor-textarea"
            placeholder={placeholder}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button onClick={askTutor} className="rr-button rr-tutor-button">
            {loading ? "Thinking..." : "Ask Tutor"}
          </button>
        </div>

        <div className="rr-tutor-card">
          <h2 className="rr-tutor-heading">Tutor Response</h2>

          <div className="rr-tutor-response">
            {response || "Your tutor response will appear here."}
          </div>
        </div>
      </section>
    </main>
  );
}