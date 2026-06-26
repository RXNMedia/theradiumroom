type LessonSection = {
  heading: string;
  body: string;
  type?: "objectives" | "concept" | "example" | "warning" | "physics" | "summary" | "practice";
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
    <main className="rr-main">
      <section className="rr-course-hero">
        <p className="rr-kicker">{subtitle}</p>
        <h1 className="rr-title small">{title}</h1>
        <p className="rr-subtitle compact">{intro}</p>
      </section>

      <div className="rr-lesson-content">
        <div className="rr-lesson-sections">
          {sections.map((section, index) => (
            <section
              key={index}
              className={`rr-lesson-section${section.type === "objectives" ? " rr-lesson-objectives" : ""}`}
            >
              <h2>{section.heading}</h2>
              <p className="rr-lesson-body">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
