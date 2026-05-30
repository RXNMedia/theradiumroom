import Link from "next/link";

const classes = [
  ["College Algebra", "algebra"],
  ["Trigonometry", "trigonometry"],
  ["Calculus I", "calculus-1"],
  ["Calculus II", "calculus-2"],
  ["Calculus III", "calculus-3"],
  ["Linear Algebra", "linear-algebra"],
  ["Differential Equations", "differential-equations"],
];

export default function ClassesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold">Classes</h1>

      <p className="mt-3 text-slate-400">
        Choose a course to view the weekly syllabus, homework, quizzes, and tutor help.
      </p>

      <div className="mt-8 grid md:grid-cols-2 gap-5">
        {classes.map(([name, slug]) => (
          <Link
            key={slug}
            href={`/classes/${slug}`}
            className="rounded-xl bg-slate-900 p-6 hover:bg-slate-800 transition"
          >
            <h2 className="text-2xl font-semibold">{name}</h2>
            <p className="mt-2 text-slate-400">View syllabus →</p>
          </Link>
        ))}
      </div>
    </main>
  );
}