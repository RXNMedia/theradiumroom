import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek7 } from "@/data/precalculus/week-7";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek7.title}
      subtitle={`${precalculusWeek7.courseName} - Week ${precalculusWeek7.week}`}
      intro={precalculusWeek7.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek7.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek7.sections,
      ]}
    />
  );
}

