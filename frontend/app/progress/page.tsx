"use client";

import { useEffect, useState } from "react";

export default function ProgressPage() {
  const [quizScore, setQuizScore] = useState("Not taken yet");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const savedScore = localStorage.getItem("calculus-1-week-1-quiz-score");
    const isCompleted = localStorage.getItem("calculus-1-week-1-completed");

    if (savedScore) {
      setQuizScore(savedScore);
    }

    if (isCompleted === "true") {
      setCompleted(true);
    }
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-blue-400 font-semibold">Dashboard</p>

        <h1 className="text-5xl font-bold mt-2">
          Progress
        </h1>

        <p className="mt-4 text-slate-400 text-lg">
          Track course completion, quiz scores, and weak topics.
        </p>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6">
            <h2 className="text-2xl font-semibold">Courses Started</h2>
            <p className="mt-4 text-4xl font-bold">1</p>
            <p className="mt-2 text-slate-400">Calculus I</p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6">
            <h2 className="text-2xl font-semibold">Week 1 Quiz</h2>
            <p className="mt-4 text-4xl font-bold">{quizScore}</p>
            <p className="mt-2 text-slate-400">
              {completed ? "Completed" : "Not completed"}
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6">
            <h2 className="text-2xl font-semibold">Weak Topics</h2>
            <p className="mt-4 text-4xl font-bold">â€”</p>
            <p className="mt-2 text-slate-400">Detected after more quizzes</p>
          </div>
        </div>

        <section className="mt-10 rounded-xl bg-slate-900 border border-slate-800 p-6">
          <h2 className="text-2xl font-semibold">Next Recommended Lesson</h2>

          <p className="mt-4 text-slate-300">
            {completed
              ? "Calculus I â€¢ Week 2: Derivative Basics"
              : "Calculus I â€¢ Week 1: Limits and Continuity"}
          </p>
        </section>
      </div>
    </main>
  );
}
