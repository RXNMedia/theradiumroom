import LessonPageTemplate from "@/components/LessonPageTemplate";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title="Week 3 Lesson"
      subtitle="Differential Equations â€¢ Week 3"
      intro="This lesson page is ready for course content."
      sections={[
        {
          heading: "Overview",
          body: "This section will introduce the main concepts for Differential Equations Week 3.",
        },
        {
          heading: "Key Ideas",
          body: "Important formulas, definitions, and worked examples will go here.",
        },
        {
          heading: "Practice",
          body: "After studying this lesson, continue to the homework and quiz pages.",
        },
      ]}
    />
  );
}
