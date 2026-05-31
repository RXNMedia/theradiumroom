"use client";

import { useState } from "react";
import { calculus1Week1Problems } from "@/data/calculus-1/week-1";

export default function QuizPage() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [score, setScore] = useState<string>("");

  async function submitQuiz() {
    let correctCount = 0;
    const newResults: Record<number, boolean> = {};

    for (const problem of calculus1Week1Problems) {
      const res = await fetch("http://localhost:8000/grade", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          student_answer: answers[problem.id] || "",
          correct_answer: problem.correctAnswer,
        }),
      });

      const data = await res.json();

      newResults[problem.id] = data.correct;

      if (data.correct) {
        correctCount++;
      }
    }

    const finalScore = `${correctCount} / ${calculus1Week1Problems.length}`;

    setResults(newResults);
    setScore(finalScore);

    localStorage.setItem("calculus-1-week-1-quiz-score", finalScore);
    localStorage.setItem("calculus-1-week-1-completed", "true");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-4xl mx-auto">
        <p className="text-blue-400 font-semibold">Calculus I • Week 1</p>

        <h1 className="text-4xl font-bold mt-2">Quiz</h1>

        <p className="mt-3 text-slate-400">
          Answer each question, then submit the quiz for automatic grading.
        </p>

        <div className="mt-8 space-y-6">
          {calculus1Week1Problems.map((problem) => (
            <section
              key={problem.id}
              className="rounded-xl bg-slate-900 border border-slate-800 p-6"
            >
              <h2 className="text-2xl font-semibold">Question {problem.id}</h2>

              <p className="mt-4 text-slate-300">{problem.question}</p>

              <input
                className="mt-6 w-full rounded-xl p-4 bg-white text-black placeholder-slate-500"
                placeholder="Enter your answer..."
                value={answers[problem.id] || ""}
                onChange={(e) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [problem.id]: e.target.value,
                  }))
                }
              />

              {results[problem.id] !== undefined && (
                <div className="mt-4 rounded-xl bg-slate-950 border border-slate-800 p-4">
                  {results[problem.id] ? "✅ Correct" : "❌ Incorrect"}
                </div>
              )}
            </section>
          ))}
        </div>

        <button
          onClick={submitQuiz}
          className="mt-8 rounded-xl bg-blue-500 px-5 py-3 font-semibold hover:bg-blue-400 transition"
        >
          Submit Quiz
        </button>

        {score && (
          <div className="mt-6 rounded-xl bg-slate-900 border border-slate-800 p-6 text-2xl font-bold">
            Score: {score}
          </div>
        )}
      </div>
    </main>
  );
}