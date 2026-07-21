import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek3 } from "@/data/precalculus/week-3";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek3.title}
      subtitle={`${precalculusWeek3.courseName} - Week ${precalculusWeek3.week}`}
      intro={precalculusWeek3.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek3.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek3.sections,
      ]}
    />
  );
}

