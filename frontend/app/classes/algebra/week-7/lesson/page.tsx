import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek7 } from "../../../../../data/algebra/week-7";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek7.title}
      subtitle={`${algebraWeek7.courseName} - Week ${algebraWeek7.week}`}
      intro={algebraWeek7.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek7.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek7.sections,
      ]}
    />
  );
}

