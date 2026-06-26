import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { calculus1Week10 } from "../../../../../data/calculus-1/week-10";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={calculus1Week10.title}
      subtitle={`${calculus1Week10.courseName} - Week ${calculus1Week10.week}`}
      intro={calculus1Week10.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: calculus1Week10.objectives.map((item) => `- ` + item).join("\n"),
          type: "objectives" as const,
        },
        ...calculus1Week10.sections,
      ]}
    />
  );
}

