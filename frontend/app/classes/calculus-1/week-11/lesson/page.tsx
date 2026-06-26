import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week11 } from "../../../../../data/calculus-1/week-11";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week11.title}
      subtitle={`${calculus1Week11.courseName} - Week ${calculus1Week11.week}`}
      intro={calculus1Week11.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week11.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week11.sections,
      ]}
    />
  );
}

