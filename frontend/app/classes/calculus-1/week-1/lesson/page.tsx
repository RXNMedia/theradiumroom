import LessonPageTemplate from "@/components/LessonPageTemplate";
import { calculus1Week1 } from "@/data/calculus-1/week-1";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week1.title}
      subtitle={`${calculus1Week1.courseName} - Week ${calculus1Week1.week}`}
      intro={calculus1Week1.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week1.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week1.sections,
      ]}
    />
  );
}
