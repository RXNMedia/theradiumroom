import Link from "next/link";
import { courses } from "@/data/courseData";

export default function ClassesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-blue-400 font-semibold">Courses</p>

        <h1 className="text-5xl font-bold mt-2">Classes</h1>

        <p className="mt-4 text-slate-400 text-lg">
          Choose a course to view lessons, homework, quizzes, and tutor help.
        </p>

        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <Link
              key={course.slug}
              href={`/classes/${course.slug}`}
              className="rounded-xl bg-slate-900 border border-slate-800 p-6 hover:bg-slate-800 transition"
            >
              <h2 className="text-2xl font-semibold">{course.name}</h2>

              <p className="mt-3 text-slate-400">{course.description}</p>

              <p className="mt-4 text-blue-400 font-semibold">
                View syllabus â†’
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
