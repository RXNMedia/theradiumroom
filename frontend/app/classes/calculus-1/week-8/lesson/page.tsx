import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week8 } from "../../../../../data/calculus-1/week-8";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week8.title}
      subtitle={`${calculus1Week8.courseName} - Week ${calculus1Week8.week}`}
      intro={calculus1Week8.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week8.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week8.sections,
      ]}
    />
  );
}

