import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week9 } from "../../../../../data/calculus-1/week-9";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week9.title}
      subtitle={`${calculus1Week9.courseName} - Week ${calculus1Week9.week}`}
      intro={calculus1Week9.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week9.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week9.sections,
      ]}
    />
  );
}

