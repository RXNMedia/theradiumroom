import Link from "next/link";
import { courses } from "@/data/courseData";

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
            {courses.map((course) => (
              <Link key={course.slug} href={`/classes/${course.slug}`} className="rr-card">
                <div className="rr-icon">*</div>
                <h3>{course.name}</h3>
                <p>{course.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <aside>
          <div className="rr-card rr-sidebox">
            <h3>Get Started</h3>
            <p>Pick a course and open Week 1 to begin.</p>
            <div style={{ marginTop: 16 }}>
              <Link href="/classes/calculus-1" className="rr-button" style={{ display: "inline-block", fontSize: 14 }}>
                Start Calculus I
              </Link>
            </div>
          </div>

          <div className="rr-card rr-sidebox">
            <h3>Upcoming</h3>
            <p>Calculus I - Week 1: Limits and Continuity</p>
            <p style={{ marginTop: 8, color: "#8a7a6e", fontSize: 13 }}>
              Complete the lesson, homework, and quiz to track your progress.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
