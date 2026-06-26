import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week4 } from "../../../../../data/calculus-1/week-4";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week4.title}
      subtitle={`${calculus1Week4.courseName} - Week ${calculus1Week4.week}`}
      intro={calculus1Week4.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week4.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week4.sections,
      ]}
    />
  );
}

