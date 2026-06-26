"use client";

import { useState } from "react";

type Problem = {
  id: number;
  question: string;
  correctAnswer: string;
  hint: string;
  difficulty?: "easy" | "medium" | "challenge";
};

export default function HomeworkSet({
  title,
  subtitle,
  storageKey,
  problems,
}: {
  title: string;
  subtitle: string;
  storageKey?: string;
  problems: Problem[];
}) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<Record<number, "correct" | "incorrect" | "checking">>({});
  const [showHints, setShowHints] = useState<Record<number, boolean>>({});

  async function checkAnswer(id: number, correctAnswer: string) {
    const studentAnswer = answers[id] || "";
    setResults((prev) => ({ ...prev, [id]: "checking" }));

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/grade`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ student_answer: studentAnswer, correct_answer: correctAnswer }),
      });
      const data = await res.json();
      const verdict: "correct" | "incorrect" = data.correct ? "correct" : "incorrect";
      setResults((prev) => ({ ...prev, [id]: verdict }));

      if (storageKey && data.correct) {
        try {
          const raw = localStorage.getItem("radium-progress-v2");
          const progress = raw ? JSON.parse(raw) : {};
          const key = storageKey;
          progress[key] = progress[key] || {};
          progress[key].hwCorrect = (progress[key].hwCorrect || 0) + 1;
          localStorage.setItem("radium-progress-v2", JSON.stringify(progress));
        } catch {}
      }
    } catch {
      setResults((prev) => ({ ...prev, [id]: "incorrect" }));
    }
  }

  function toggleHint(id: number) {
    setShowHints((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const resultText: Record<string, string> = {
    correct: "Correct!",
    incorrect: "Not quite. Try again or ask the tutor.",
    checking: "Checking...",
  };

  return (
    <main className="rr-main">
      <section className="rr-course-hero">
        <p className="rr-kicker">{subtitle}</p>
        <h1 className="rr-title small">{title}</h1>
        <p className="rr-subtitle compact">
          Check each answer individually. Use the hint if you get stuck, then ask the tutor.
        </p>
      </section>

      <div className="rr-hw-content">
        <div className="rr-hw-problems">
          {problems.map((problem) => {
            const status = results[problem.id];
            return (
              <div key={problem.id} className="rr-hw-problem">
                <p className="rr-hw-problem-num">
                  Problem {problem.id}
                  {problem.difficulty ? ` · ${problem.difficulty}` : ""}
                </p>

                <p className="rr-hw-question">{problem.question}</p>

                {showHints[problem.id] && (
                  <p className="rr-hw-hint">Hint: {problem.hint}</p>
                )}

                <input
                  className="rr-hw-input"
                  placeholder="Enter your answer, e.g. 2x or x^2 + 1"
                  value={answers[problem.id] || ""}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [problem.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") checkAnswer(problem.id, problem.correctAnswer);
                  }}
                />

                <div className="rr-hw-actions">
                  <button
                    className="rr-button"
                    onClick={() => checkAnswer(problem.id, problem.correctAnswer)}
                  >
                    Check Answer
                  </button>
                  <button
                    className="rr-button-secondary"
                    onClick={() => toggleHint(problem.id)}
                  >
                    {showHints[problem.id] ? "Hide Hint" : "Show Hint"}
                  </button>
                </div>

                {status && (
                  <div className={`rr-hw-result ${status === "checking" ? "pending" : status}`}>
                    {resultText[status]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
