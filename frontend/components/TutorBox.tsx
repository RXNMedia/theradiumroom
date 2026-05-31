"use client";

import { useState } from "react";

export default function TutorBox({
  title,
  subtitle,
  placeholder,
}: {
  title: string;
  subtitle: string;
  placeholder: string;
}) {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function askTutor() {
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tutor`, {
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
        <p className="text-blue-400 font-semibold">{subtitle}</p>

        <h1 className="text-5xl font-bold mt-2">{title}</h1>

        <textarea
          className="mt-8 w-full h-40 rounded-xl p-4 bg-white text-black placeholder-slate-500"
          placeholder={placeholder}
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
