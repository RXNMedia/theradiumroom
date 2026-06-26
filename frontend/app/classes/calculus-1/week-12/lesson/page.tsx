import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week12 } from "../../../../../data/calculus-1/week-12";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week12.title}
      subtitle={`${calculus1Week12.courseName} - Week ${calculus1Week12.week}`}
      intro={calculus1Week12.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week12.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week12.sections,
      ]}
    />
  );
}

