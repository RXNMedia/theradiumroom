import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek2 } from "../../../../../data/algebra/week-2";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek2.title}
      subtitle={`${algebraWeek2.courseName} - Week ${algebraWeek2.week}`}
      intro={algebraWeek2.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek2.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek2.sections,
      ]}
    />
  );
}

