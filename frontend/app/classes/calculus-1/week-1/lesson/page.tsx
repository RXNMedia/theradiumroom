export default function LessonPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-4xl mx-auto">
        <p className="text-blue-400 font-semibold">Calculus I • Week 1</p>

        <h1 className="text-5xl font-bold mt-2">
          Limits and Continuity
        </h1>

        <p className="mt-4 text-slate-400 text-lg">
          This lesson introduces limits, one-sided limits, and continuity.
        </p>

        <section className="mt-10 rounded-xl bg-slate-900 border border-slate-800 p-6">
          <h2 className="text-2xl font-semibold">Big Idea</h2>

          <p className="mt-4 text-slate-300 leading-7">
            A limit describes what a function approaches as x gets close to a value.
            The function does not always need to be defined at that exact value.
          </p>
        </section>

        <section className="mt-6 rounded-xl bg-slate-900 border border-slate-800 p-6">
          <h2 className="text-2xl font-semibold">Key Example</h2>

          <p className="mt-4 text-slate-300">
            Evaluate:
          </p>

          <div className="mt-4 rounded-lg bg-slate-950 p-4 text-xl">
            limit as x approaches 2 of (x^2 - 4) / (x - 2)
          </div>

          <p className="mt-4 text-slate-300 leading-7">
            If you plug in x = 2 directly, you get 0 / 0. That means we need to simplify first.
          </p>

          <div className="mt-4 rounded-lg bg-slate-950 p-4 text-xl">
            x^2 - 4 = (x - 2)(x + 2)
          </div>

          <p className="mt-4 text-slate-300 leading-7">
            After canceling (x - 2), the expression becomes x + 2. Now plug in x = 2.
          </p>

          <div className="mt-4 rounded-lg bg-slate-950 p-4 text-xl">
            2 + 2 = 4
          </div>
        </section>

        <section className="mt-6 rounded-xl bg-slate-900 border border-slate-800 p-6">
          <h2 className="text-2xl font-semibold">What You Should Know</h2>

          <ul className="mt-4 list-disc list-inside text-slate-300 space-y-2">
            <li>A limit is about what a function approaches.</li>
            <li>0 / 0 usually means simplify first.</li>
            <li>Factoring is often useful in limit problems.</li>
            <li>Continuity means the graph has no break at that point.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}