"use client";

import { useState } from "react";

type Problem = {
  id: number;
  question: string;
  correctAnswer: string;
  hint: string;
  difficulty?: "easy" | "medium" | "challenge";
};

export default function QuizSet({
  title,
  subtitle,
  storageKey,
  problems,
}: {
  title: string;
  subtitle: string;
  storageKey: string;
  problems: Problem[];
}) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  async function submitQuiz() {
    setSubmitting(true);
    let correct = 0;
    const newResults: Record<number, boolean> = {};

    for (const problem of problems) {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/grade`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            student_answer: answers[problem.id] || "",
            correct_answer: problem.correctAnswer,
          }),
        });
        const data = await res.json();
        newResults[problem.id] = data.correct;
        if (data.correct) correct++;
      } catch {
        newResults[problem.id] = false;
      }
    }

    const scoreStr = `${correct}/${problems.length}`;
    setCorrectCount(correct);
    setResults(newResults);
    setSubmitted(true);
    setSubmitting(false);

    try {
      const raw = localStorage.getItem("radium-progress-v2");
      const progress = raw ? JSON.parse(raw) : {};
      progress[storageKey] = progress[storageKey] || {};
      progress[storageKey].quizScore = scoreStr;
      progress[storageKey].quizCorrect = correct;
      progress[storageKey].quizTotal = problems.length;
      progress[storageKey].quizCompleted = true;
      progress[storageKey].quizPassed = correct / problems.length >= 0.8;
      localStorage.setItem("radium-progress-v2", JSON.stringify(progress));
    } catch {}
  }

  function retake() {
    setAnswers({});
    setResults({});
    setSubmitted(false);
    setCorrectCount(0);
  }

  const pct = problems.length > 0 ? Math.round((correctCount / problems.length) * 100) : 0;
  const passed = pct >= 80;

  return (
    <main className="rr-main">
      <section className="rr-course-hero">
        <p className="rr-kicker">{subtitle}</p>
        <h1 className="rr-title small">{title}</h1>
        <p className="rr-subtitle compact">
          Answer every question, then submit for automatic grading. 80% or above passes.
        </p>
      </section>

      <div className="rr-quiz-content">
        <div className="rr-quiz-problems">
          {problems.map((problem) => (
            <div key={problem.id} className="rr-quiz-problem">
              <p className="rr-quiz-problem-num">
                Question {problem.id}
                {problem.difficulty ? ` · ${problem.difficulty}` : ""}
              </p>

              <p className="rr-quiz-question">{problem.question}</p>

              <input
                className="rr-hw-input"
                placeholder="Enter your answer"
                value={answers[problem.id] || ""}
                disabled={submitted}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, [problem.id]: e.target.value }))
                }
              />

              {submitted && results[problem.id] !== undefined && (
                <div className={`rr-quiz-result ${results[problem.id] ? "correct" : "incorrect"}`}>
                  {results[problem.id] ? "Correct" : `Incorrect — correct answer: ${problem.correctAnswer}`}
                </div>
              )}
            </div>
          ))}
        </div>

        {!submitted ? (
          <div className="rr-quiz-submit-bar">
            <button
              className="rr-button"
              onClick={submitQuiz}
              disabled={submitting}
              style={{ opacity: submitting ? 0.6 : 1 }}
            >
              {submitting ? "Grading..." : "Submit Quiz"}
            </button>
          </div>
        ) : (
          <div className="rr-score-box">
            <div>
              <div className="rr-score-number">{correctCount}/{problems.length}</div>
              <div className="rr-score-label">{pct}% — {passed ? "Passed" : "Not yet passing"}</div>
            </div>
            <span className={`rr-pass-badge ${passed ? "pass" : "fail"}`}>
              {passed ? "PASS" : "FAIL"}
            </span>
            <button className="rr-button-secondary" onClick={retake}>
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
