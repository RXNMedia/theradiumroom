import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek4 } from "@/data/precalculus/week-4";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek4.title}
      subtitle={`${precalculusWeek4.courseName} - Week ${precalculusWeek4.week}`}
      intro={precalculusWeek4.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek4.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek4.sections,
      ]}
    />
  );
}

