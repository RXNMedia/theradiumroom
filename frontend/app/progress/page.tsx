"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type WeekRecord = {
  quizScore?: string;
  quizCorrect?: number;
  quizTotal?: number;
  quizCompleted?: boolean;
  quizPassed?: boolean;
  hwCorrect?: number;
};

type Progress = Record<string, WeekRecord>;

function readProgress(): Progress {
  try {
    const raw = localStorage.getItem("radium-progress-v2");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function ProgressPage() {
  const [progress, setProgress] = useState<Progress>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProgress(readProgress());
    setLoaded(true);
  }, []);

  function resetProgress() {
    if (!confirm("Reset all progress? This cannot be undone.")) return;
    const keys = Object.keys(localStorage);
    keys.forEach((k) => {
      if (k.startsWith("radium-")) localStorage.removeItem(k);
    });
    window.location.reload();
  }

  const quizKeys = Object.keys(progress).filter(
    (k) => progress[k].quizCompleted
  );

  const totalQuizzes = quizKeys.length;
  const totalPassed = quizKeys.filter((k) => progress[k].quizPassed).length;
  const avgPct =
    totalQuizzes === 0
      ? 0
      : Math.round(
          quizKeys.reduce((sum, k) => {
            const r = progress[k];
            return sum + (r.quizCorrect ?? 0) / (r.quizTotal ?? 1);
          }, 0) /
            totalQuizzes *
            100
        );

  return (
    <main className="rr-main">
      <section className="rr-course-hero">
        <p className="rr-kicker">Dashboard</p>
        <h1 className="rr-title small">Progress</h1>
        <p className="rr-subtitle compact">
          Track quiz scores, completions, and weak topics across all courses.
        </p>
      </section>

      <div className="rr-progress-content">
        {!loaded ? (
          <p style={{ color: "#8a7a6e" }}>Loading...</p>
        ) : (
          <>
            <div className="rr-stat-grid">
              <div className="rr-stat-card">
                <h3>Quizzes Taken</h3>
                <div className="rr-stat-number">{totalQuizzes}</div>
                <div className="rr-stat-sub">across all courses</div>
              </div>
              <div className="rr-stat-card">
                <h3>Quizzes Passed</h3>
                <div className="rr-stat-number">{totalPassed}</div>
                <div className="rr-stat-sub">80% threshold</div>
              </div>
              <div className="rr-stat-card">
                <h3>Avg Score</h3>
                <div className="rr-stat-number">{totalQuizzes === 0 ? "—" : `${avgPct}%`}</div>
                <div className="rr-stat-sub">{totalQuizzes === 0 ? "No quizzes yet" : "across completed quizzes"}</div>
              </div>
            </div>

            {totalQuizzes === 0 ? (
              <div className="rr-stat-card" style={{ marginBottom: 20 }}>
                <p style={{ color: "#8a7a6e", margin: 0 }}>
                  No quiz scores yet.{" "}
                  <Link href="/classes" style={{ color: "#e6c08b" }}>
                    Start a course
                  </Link>{" "}
                  to see progress here.
                </p>
              </div>
            ) : (
              <div style={{ marginBottom: 32 }}>
                <p style={{ color: "#e6c08b", fontFamily: "Georgia, serif", fontSize: 20, marginBottom: 14 }}>
                  Quiz Results
                </p>
                {quizKeys.map((key) => {
                  const r = progress[key];
                  const label = key
                    .replace(/-/g, " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase());
                  return (
                    <div key={key} className="rr-score-row">
                      <span className="rr-score-row-label">{label}</span>
                      <span className="rr-score-row-value">
                        {r.quizScore}
                        {r.quizPassed ? (
                          <span style={{ color: "#6fcf7f", marginLeft: 10 }}>PASS</span>
                        ) : (
                          <span style={{ color: "#e87a8a", marginLeft: 10 }}>FAIL</span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <button className="rr-reset-btn" onClick={resetProgress}>
              Reset All Progress
            </button>
          </>
        )}
      </div>
    </main>
  );
}
