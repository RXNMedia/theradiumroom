import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week5 } from "../../../../../data/calculus-1/week-5";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week5.title}
      subtitle={`${calculus1Week5.courseName} - Week ${calculus1Week5.week}`}
      intro={calculus1Week5.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week5.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week5.sections,
      ]}
    />
  );
}

