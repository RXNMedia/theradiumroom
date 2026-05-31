import Link from "next/link";
import { courses } from "@/data/courseData";

const courseSlug = "differential-equations";
const course = courses.find((item) => item.slug === courseSlug);

export default function CoursePage() {
  if (!course) {
    return <main>Course not found.</main>;
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-blue-400 font-semibold">Course</p>

        <h1 className="text-5xl font-bold mt-2">{course.name}</h1>

        <p className="mt-4 text-slate-400 text-lg">
          {course.description}
        </p>

        <div className="mt-10 space-y-5">
          {course.weeks.map((title, index) => {
            const week = index + 1;

            return (
              <div
                key={week}
                className="rounded-xl bg-slate-900 border border-slate-800 p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Week {week}</p>

                    <h2 className="text-2xl font-semibold mt-1">{title}</h2>

                    <p className="text-slate-400 mt-2">
                      Lesson, homework, quiz, and tutor help.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={"/classes/" + courseSlug + "/week-" + week + "/lesson"}
                      className="rounded-lg bg-slate-800 px-4 py-2 hover:bg-slate-700 transition"
                    >
                      Lesson
                    </Link>

                    <Link
                      href={"/classes/" + courseSlug + "/week-" + week + "/homework"}
                      className="rounded-lg bg-slate-800 px-4 py-2 hover:bg-slate-700 transition"
                    >
                      Homework
                    </Link>

                    <Link
                      href={"/classes/" + courseSlug + "/week-" + week + "/quiz"}
                      className="rounded-lg bg-slate-800 px-4 py-2 hover:bg-slate-700 transition"
                    >
                      Quiz
                    </Link>

                    <Link
                      href={"/classes/" + courseSlug + "/week-" + week + "/tutor"}
                      className="rounded-lg bg-blue-500 px-4 py-2 font-semibold hover:bg-blue-400 transition"
                    >
                      Ask Tutor
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
