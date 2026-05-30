import Link from "next/link";

const courseSlug = "trigonometry";

const weeks = [
  { week: 1, title: "Angles and Radians" },
  { week: 2, title: "Right Triangle Trigonometry" },
  { week: 3, title: "Unit Circle" },
  { week: 4, title: "Sine and Cosine Graphs" },
  { week: 5, title: "Tangent and Reciprocal Functions" },
  { week: 6, title: "Trig Identities" },
  { week: 7, title: "Inverse Trig Functions" },
  { week: 8, title: "Law of Sines" },
  { week: 9, title: "Law of Cosines" },
  { week: 10, title: "Vectors and Trig" },
  { week: 11, title: "Polar Coordinates" },
  { week: 12, title: "Physics Applications" },
];

export default function CoursePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-blue-400 font-semibold">Course</p>

        <h1 className="text-5xl font-bold mt-2">Trigonometry</h1>

        <p className="mt-4 text-slate-400 text-lg">
          Master angles, triangles, trig functions, and identities.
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