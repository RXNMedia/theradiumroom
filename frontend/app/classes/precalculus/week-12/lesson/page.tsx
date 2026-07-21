import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek12 } from "@/data/precalculus/week-12";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek12.title}
      subtitle={`${precalculusWeek12.courseName} - Week ${precalculusWeek12.week}`}
      intro={precalculusWeek12.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek12.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek12.sections,
      ]}
    />
  );
}

