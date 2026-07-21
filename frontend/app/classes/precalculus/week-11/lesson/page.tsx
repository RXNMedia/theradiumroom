import LessonPageTemplate from "@/components/LessonPageTemplate";
import { precalculusWeek11 } from "@/data/precalculus/week-11";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={precalculusWeek11.title}
      subtitle={`${precalculusWeek11.courseName} - Week ${precalculusWeek11.week}`}
      intro={precalculusWeek11.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: precalculusWeek11.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...precalculusWeek11.sections,
      ]}
    />
  );
}

