import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek12 } from "../../../../../data/algebra/week-12";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek12.title}
      subtitle={`${algebraWeek12.courseName} - Week ${algebraWeek12.week}`}
      intro={algebraWeek12.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek12.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek12.sections,
      ]}
    />
  );
}

