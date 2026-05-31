import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto p-10">
        <h1 className="text-5xl font-bold">
          Physics Math Tutor
        </h1>

        <p className="text-slate-400 mt-4 text-xl">
          Learn the mathematics required for a Physics Bachelor's Degree.
        </p>

        <Link
          href="/classes"
          className="inline-block mt-6 rounded-xl bg-blue-500 px-5 py-3 font-semibold hover:bg-blue-400 transition"
        >
          View Classes
        </Link>

        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-slate-900">
            <h2 className="text-2xl font-semibold">
              Classes
            </h2>

            <ul className="mt-4 space-y-2">
              <li>College Algebra</li>
              <li>Trigonometry</li>
              <li>Calculus I</li>
              <li>Calculus II</li>
              <li>Calculus III</li>
              <li>Linear Algebra</li>
              <li>Differential Equations</li>
            </ul>
          </div>

          <div className="p-6 rounded-xl bg-slate-900">
            <h2 className="text-2xl font-semibold">
              Features
            </h2>

            <ul className="mt-4 space-y-2">
              <li>AI Tutor</li>
              <li>Homework</li>
              <li>Quizzes</li>
              <li>Automatic Grading</li>
              <li>Step-by-Step Hints</li>
              <li>Progress Tracking</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
