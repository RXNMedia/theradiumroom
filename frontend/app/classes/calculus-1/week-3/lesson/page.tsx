import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week3 } from "../../../../../data/calculus-1/week-3";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week3.title}
      subtitle={`${calculus1Week3.courseName} - Week ${calculus1Week3.week}`}
      intro={calculus1Week3.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week3.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week3.sections,
      ]}
    />
  );
}

