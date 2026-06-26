import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week6 } from "../../../../../data/calculus-1/week-6";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week6.title}
      subtitle={`${calculus1Week6.courseName} - Week ${calculus1Week6.week}`}
      intro={calculus1Week6.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week6.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week6.sections,
      ]}
    />
  );
}

