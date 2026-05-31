import Link from "next/link";

const courses = [
  ["College Algebra", "Foundations of algebraic thinking.", "64%", "/classes/algebra"],
  ["Trigonometry", "Trig functions and identities.", "58%", "/classes/trigonometry"],
  ["Calculus I", "Limits, derivatives, and applications.", "72%", "/classes/calculus-1"],
  ["Linear Algebra", "Matrices, vectors, and transformations.", "42%", "/classes/linear-algebra"],
  ["Differential Equations", "Rates of change and physics applications.", "30%", "/classes/differential-equations"],
];

export default function Home() {
  return (
    <main className="rr-main">
      <section className="rr-hero">
        <div className="rr-kicker">Welcome To</div>
        <h1 className="rr-title">The Radium Room</h1>
        <p className="rr-subtitle">
          Master mathematics.
          <br />
          Build intuition.
          <br />
          Get help anytime.
        </p>

        <div className="rr-actions">
          <Link className="rr-button" href="/classes">Browse Classes</Link>
          <Link className="rr-button secondary" href="/tutor">Ask the Tutor</Link>
        </div>
      </section>

      <section className="rr-content">
        <div>
          <h2 className="rr-section-title">My Classes</h2>

          <div className="rr-grid">
            {courses.map(([name, desc, progress, href]) => (
              <Link key={name} href={href} className="rr-card">
                <div className="rr-icon">*</div>
                <h3>{name}</h3>
                <p>{desc}</p>

                <div className="rr-progress">
                  <span style={{ width: progress }} />
                </div>

                <div className="rr-progress-text">{progress}</div>
              </Link>
            ))}
          </div>
        </div>

        <aside>
          <div className="rr-card rr-sidebox">
            <h3>Study Streak</h3>
            <p style={{ fontSize: "48px", color: "#f7e4c6", margin: "18px 0 0" }}>
              12
            </p>
            <p>days</p>
          </div>

          <div className="rr-card rr-sidebox">
            <h3>Upcoming</h3>
            <p>Calculus I - Week 1 Quiz</p>
            <p>Practice limits and continuity.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}