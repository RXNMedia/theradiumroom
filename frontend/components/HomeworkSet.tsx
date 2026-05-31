"use client";

import { useState } from "react";

type Problem = {
  id: number;
  question: string;
  correctAnswer: string;
  hint: string;
};

export default function HomeworkSet({
  title,
  subtitle,
  problems,
}: {
  title: string;
  subtitle: string;
  problems: Problem[];
}) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<Record<number, string>>({});

  async function checkAnswer(id: number, correctAnswer: string) {
    const studentAnswer = answers[id] || "";

    setResults((prev) => ({
      ...prev,
      [id]: "Checking...",
    }));

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/grade`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        student_answer: studentAnswer,
        correct_answer: correctAnswer,
      }),
    });

    const data = await res.json();

    setResults((prev) => ({
      ...prev,
      [id]: data.correct
        ? "-orrect!"
        : "-ot quite. Try the hint or ask the tutor.",
    }));
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-4xl mx-auto">
        <p className="text-blue-400 font-semibold">{subtitle}</p>

        <h1 className="text-4xl font-bold mt-2">{title}</h1>

        <div className="mt-8 space-y-6">
          {problems.map((problem) => (
            <section
              key={problem.id}
              className="rounded-xl bg-slate-900 border border-slate-800 p-6"
            >
              <h2 className="text-2xl font-semibold">Problem {problem.id}</h2>

              <p className="mt-4 text-slate-300">{problem.question}</p>

              <p className="mt-3 text-slate-500">Hint: {problem.hint}</p>

              <input
                className="mt-6 w-full rounded-xl p-4 bg-white text-black placeholder-slate-500"
                placeholder="Enter your answer, like 2x or x^2 + 1"
                value={answers[problem.id] || ""}
                onChange={(e) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [problem.id]: e.target.value,
                  }))
                }
              />

              <button
                onClick={() => checkAnswer(problem.id, problem.correctAnswer)}
                className="mt-4 rounded-xl bg-blue-500 px-5 py-3 font-semibold hover:bg-blue-400 transition"
              >
                Check Answer
              </button>

              <div className="mt-6 rounded-xl bg-slate-950 border border-slate-800 p-4">
                {results[problem.id] || "Your result will appear here."}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

