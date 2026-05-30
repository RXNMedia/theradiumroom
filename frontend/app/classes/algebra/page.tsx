import Link from "next/link";

const courseSlug = "algebra";

const weeks = [
  { week: 1, title: "Variables and Expressions" },
  { week: 2, title: "Linear Equations" },
  { week: 3, title: "Graphing Lines" },
  { week: 4, title: "Systems of Equations" },
  { week: 5, title: "Exponents and Radicals" },
  { week: 6, title: "Polynomials" },
  { week: 7, title: "Factoring" },
  { week: 8, title: "Quadratic Equations" },
  { week: 9, title: "Functions" },
  { week: 10, title: "Rational Expressions" },
  { week: 11, title: "Exponential Functions" },
  { week: 12, title: "Logarithms" },
];

export default function CoursePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-blue-400 font-semibold">Course</p>

        <h1 className="text-5xl font-bold mt-2">College Algebra</h1>

        <p className="mt-4 text-slate-400 text-lg">
          Build the algebra foundation needed for physics and higher math.
        </p>

        <div className="mt-10 space-y-5">
          {weeks.map((item) => (
            <div
              key={item.week}
              className="rounded-xl bg-slate-900 border border-slate-800 p-6"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">Week {item.week}</p>
                  <h2 className="text-2xl font-semibold mt-1">{item.title}</h2>
                  <p className="text-slate-400 mt-2">
                    Lesson, homework, quiz, and tutor help.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href={"/classes/" + courseSlug + "/week-" + item.week + "/lesson"}
                    className="rounded-lg bg-slate-800 px-4 py-2 hover:bg-slate-700 transition"
                  >
                    Lesson
                  </Link>

                  <Link
                    href={"/classes/" + courseSlug + "/week-" + item.week + "/homework"}
                    className="rounded-lg bg-slate-800 px-4 py-2 hover:bg-slate-700 transition"
                  >
                    Homework
                  </Link>

                  <Link
                    href={"/classes/" + courseSlug + "/week-" + item.week + "/quiz"}
                    className="rounded-lg bg-slate-800 px-4 py-2 hover:bg-slate-700 transition"
                  >
                    Quiz
                  </Link>

                  <Link
                    href={"/classes/" + courseSlug + "/week-" + item.week + "/tutor"}
                    className="rounded-lg bg-blue-500 px-4 py-2 font-semibold hover:bg-blue-400 transition"
                  >
                    Ask Tutor
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}