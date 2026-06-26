import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week7 } from "../../../../../data/calculus-1/week-7";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week7.title}
      subtitle={`${calculus1Week7.courseName} - Week ${calculus1Week7.week}`}
      intro={calculus1Week7.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week7.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week7.sections,
      ]}
    />
  );
}

