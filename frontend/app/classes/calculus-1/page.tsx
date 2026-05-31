"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const courseSlug = "calculus-1";

const weeks = [
  { week: 1, title: "Limits and Continuity" },
  { week: 2, title: "Derivative Basics" },
  { week: 3, title: "Product, Quotient, and Chain Rules" },
  { week: 4, title: "Applications of Derivatives" },
  { week: 5, title: "Optimization" },
  { week: 6, title: "Related Rates" },
  { week: 7, title: "Intro to Integrals" },
  { week: 8, title: "Antiderivatives" },
  { week: 9, title: "Fundamental Theorem of Calculus" },
  { week: 10, title: "Area Under Curves" },
  { week: 11, title: "Motion Applications" },
  { week: 12, title: "Final Review" },
];

export default function CoursePage() {
  const [week1Completed, setWeek1Completed] = useState(false);

  useEffect(() => {
    setWeek1Completed(
      localStorage.getItem("calculus-1-week-1-completed") === "true"
    );
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-blue-400 font-semibold">Course</p>

        <h1 className="text-5xl font-bold mt-2">Calculus I</h1>

        <p className="mt-4 text-slate-400 text-lg">
          A physics-focused introduction to limits, derivatives, and integrals.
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

                  {item.week === 1 && week1Completed && (
                    <p className="mt-2 inline-block rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-300">
                      Completed
                    </p>
                  )}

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