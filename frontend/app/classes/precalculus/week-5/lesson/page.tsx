import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek5 } from "@/data/precalculus/week-5";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek5.title}
      subtitle={`${precalculusWeek5.courseName} - Week ${precalculusWeek5.week}`}
      intro={precalculusWeek5.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek5.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek5.sections,
      ]}
    />
  );
}

