"use client";

import { useEffect, useState } from "react";

export default function ProgressPage() {
  const [quizScore, setQuizScore] = useState("Not taken yet");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const savedScore = localStorage.getItem("calculus-1-week-1-quiz-score");
    const isCompleted = localStorage.getItem("calculus-1-week-1-completed");

    if (savedScore) setQuizScore(savedScore);
    if (isCompleted === "true") setCompleted(true);
  }, []);

  return (
    <main className="rr-main">
      <section className="rr-course-hero">
        <p className="rr-kicker">Dashboard</p>
        <h1 className="rr-title small">Progress</h1>
        <p className="rr-subtitle compact">
          Track course completion, quiz scores, and weak topics.
        </p>
      </section>

      <section className="rr-content">
        <div className="rr-grid">
          <div className="rr-card">
            <h3>Courses Started</h3>
            <p style={{ fontSize: "42px", color: "#f7e4c6" }}>1</p>
            <p>Calculus I</p>
          </div>

          <div className="rr-card">
            <h3>Week 1 Quiz</h3>
            <p style={{ fontSize: "42px", color: "#f7e4c6" }}>{quizScore}</p>
            <p>{completed ? "Completed" : "Not completed"}</p>
          </div>

          <div className="rr-card">
            <h3>Weak Topics</h3>
            <p style={{ fontSize: "42px", color: "#f7e4c6" }}>None yet</p>
            <p>Detected after more quizzes.</p>
          </div>
        </div>

        <aside>
          <div className="rr-card rr-sidebox">
            <h3>Next Recommended Lesson</h3>
            <p>
              {completed
                ? "Calculus I - Week 2: Derivative Basics"
                : "Calculus I - Week 1: Limits and Continuity"}
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}