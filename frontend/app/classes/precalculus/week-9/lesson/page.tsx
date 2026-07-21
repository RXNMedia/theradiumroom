import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek9 } from "@/data/precalculus/week-9";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek9.title}
      subtitle={`${precalculusWeek9.courseName} - Week ${precalculusWeek9.week}`}
      intro={precalculusWeek9.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek9.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek9.sections,
      ]}
    />
  );
}

