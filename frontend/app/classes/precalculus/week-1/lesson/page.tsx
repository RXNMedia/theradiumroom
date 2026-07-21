import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek1 } from "@/data/precalculus/week-1";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek1.title}
      subtitle={`${precalculusWeek1.courseName} - Week ${precalculusWeek1.week}`}
      intro={precalculusWeek1.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek1.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek1.sections,
      ]}
    />
  );
}

