"use client";

import { useState } from "react";

export default function TutorPage() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function askTutor() {
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("http://localhost:8000/tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question
        })
      });

      const data = await res.json();
      setResponse(data.response);
    } catch {
      setResponse("Could not connect to the tutor backend.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-4xl mx-auto">
        <p className="text-blue-400 font-semibold">AI Help</p>

        <h1 className="text-5xl font-bold mt-2">
          Math Tutor
        </h1>

        <p className="mt-4 text-slate-400 text-lg">
          Ask for help with algebra, trigonometry, calculus, linear algebra, or differential equations.
        </p>

        <textarea
          className="mt-8 w-full h-40 rounded-xl p-4 bg-white text-black placeholder-slate-500"
          placeholder="Ask a math question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button
          onClick={askTutor}
          className="mt-4 rounded-xl bg-blue-500 px-5 py-3 font-semibold hover:bg-blue-400 transition"
        >
          {loading ? "Thinking..." : "Ask Tutor"}
        </button>

        <div className="mt-8 rounded-xl bg-slate-900 border border-slate-800 p-6 whitespace-pre-wrap">
          {response || "Tutor response will appear here."}
        </div>
      </div>
    </main>
  );
}