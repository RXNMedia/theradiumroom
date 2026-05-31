import Link from "next/link";
import { courses } from "@/data/courseData";

const courseSlug = "differential-equations";
const course = courses.find((item) => item.slug === courseSlug);

export default function CoursePage() {
  if (!course) {
    return <main className="rr-main">Course not found.</main>;
  }

  return (
    <main className="rr-main">
      <section className="rr-course-hero">
        <p className="rr-kicker">Course</p>
        <h1 className="rr-title small">{course.name}</h1>
        <p className="rr-subtitle compact">{course.description}</p>
      </section>

      <section className="rr-course-content">
        <div className="rr-course-grid">
          {course.weeks.map((title, index) => {
            const week = index + 1;

            return (
              <div key={week} className="rr-week-card">
                <p className="rr-week-label">Week {week}</p>

                <h2>{title}</h2>

                <p className="rr-week-desc">
                  Lesson, homework, quiz, and tutor help.
                </p>

                <div className="rr-week-actions">
                  <Link href={"/classes/" + courseSlug + "/week-" + week + "/lesson"}>
                    Lesson
                  </Link>

                  <Link href={"/classes/" + courseSlug + "/week-" + week + "/homework"}>
                    Homework
                  </Link>

                  <Link href={"/classes/" + courseSlug + "/week-" + week + "/quiz"}>
                    Quiz
                  </Link>

                  <Link className="primary" href={"/classes/" + courseSlug + "/week-" + week + "/tutor"}>
                    Ask Tutor
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}