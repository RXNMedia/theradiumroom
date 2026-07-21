import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek2 } from "@/data/precalculus/week-2";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek2.title}
      subtitle={`${precalculusWeek2.courseName} - Week ${precalculusWeek2.week}`}
      intro={precalculusWeek2.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek2.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek2.sections,
      ]}
    />
  );
}

