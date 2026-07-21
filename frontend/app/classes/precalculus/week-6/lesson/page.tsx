import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek6 } from "@/data/precalculus/week-6";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek6.title}
      subtitle={`${precalculusWeek6.courseName} - Week ${precalculusWeek6.week}`}
      intro={precalculusWeek6.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek6.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek6.sections,
      ]}
    />
  );
}

