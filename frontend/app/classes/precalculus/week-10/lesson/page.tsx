import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek10 } from "@/data/precalculus/week-10";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek10.title}
      subtitle={`${precalculusWeek10.courseName} - Week ${precalculusWeek10.week}`}
      intro={precalculusWeek10.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek10.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek10.sections,
      ]}
    />
  );
}

