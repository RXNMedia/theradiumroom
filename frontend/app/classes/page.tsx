import Link from "next/link";
import { courses } from "@/data/courseData";

export default function ClassesPage() {
  return (
    <main className="rr-main">
      <section className="rr-course-hero">
        <p className="rr-kicker">Curriculum</p>
        <h1 className="rr-title small">Classes</h1>
        <p className="rr-subtitle compact">
          Choose a course to view lessons, homework, quizzes, and tutor help.
        </p>
      </section>

      <section className="rr-course-content">
        <div className="rr-course-grid">
          {courses.map((course) => (
            <Link
              key={course.slug}
              href={`/classes/${course.slug}`}
              className="rr-week-card"
            >
              <p className="rr-week-label">Course</p>
              <h2>{course.name}</h2>
              <p className="rr-week-desc">{course.description}</p>
              <div className="rr-week-actions">
                <span className="primary">View Syllabus</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
