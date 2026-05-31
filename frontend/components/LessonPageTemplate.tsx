type LessonSection = {
  heading: string;
  body: string;
};

export default function LessonPageTemplate({
  title,
  subtitle,
  intro,
  sections,
}: {
  title: string;
  subtitle: string;
  intro: string;
  sections: LessonSection[];
}) {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-4xl mx-auto">
        <p className="text-blue-400 font-semibold">{subtitle}</p>

        <h1 className="text-5xl font-bold mt-2">{title}</h1>

        <p className="mt-4 text-slate-400 text-lg">{intro}</p>

        <div className="mt-10 space-y-6">
          {sections.map((section, index) => (
            <section
              key={index}
              className="rounded-xl bg-slate-900 border border-slate-800 p-6"
            >
              <h2 className="text-2xl font-semibold">{section.heading}</h2>

              <p className="mt-4 text-slate-300 leading-7 whitespace-pre-wrap">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

