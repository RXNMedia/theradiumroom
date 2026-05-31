import LessonPageTemplate from "@/components/LessonPageTemplate";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title="Week 11 Lesson"
      subtitle="Differential Equations â€¢ Week 11"
      intro="This lesson page is ready for course content."
      sections={[
        {
          heading: "Overview",
          body: "This section will introduce the main concepts for Differential Equations Week 11.",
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
