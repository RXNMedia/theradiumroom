import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week2 } from "../../../../../data/calculus-1/week-2";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week2.title}
      subtitle={`${calculus1Week2.courseName} - Week ${calculus1Week2.week}`}
      intro={calculus1Week2.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week2.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week2.sections,
      ]}
    />
  );
}

