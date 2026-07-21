import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek8 } from "@/data/precalculus/week-8";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek8.title}
      subtitle={`${precalculusWeek8.courseName} - Week ${precalculusWeek8.week}`}
      intro={precalculusWeek8.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek8.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek8.sections,
      ]}
    />
  );
}

