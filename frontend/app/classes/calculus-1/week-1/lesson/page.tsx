import LessonPageTemplate from "@/components/LessonPageTemplate";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title="Limits and Continuity"
      subtitle="Calculus I â€¢ Week 1"
      intro="This lesson introduces limits, one-sided limits, and continuity."
      sections={[
        {
          heading: "Big Idea",
          body: "A limit describes what a function approaches as x gets close to a value. The function does not always need to be defined at that exact value.",
        },
        {
          heading: "Key Example",
          body: "Evaluate the limit as x approaches 2 of (x^2 - 4) / (x - 2).\n\nIf you plug in x = 2 directly, you get 0 / 0. That means we simplify first.\n\nx^2 - 4 = (x - 2)(x + 2)\n\nAfter canceling (x - 2), the expression becomes x + 2. Now plug in x = 2.\n\n2 + 2 = 4",
        },
        {
          heading: "What You Should Know",
          body: "â€¢ A limit is about what a function approaches.\nâ€¢ 0 / 0 usually means simplify first.\nâ€¢ Factoring is often useful in limit problems.\nâ€¢ Continuity means the graph has no break at that point.",
        },
      ]}
    />
  );
}
