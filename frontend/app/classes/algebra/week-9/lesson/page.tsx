import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek9 } from "../../../../../data/algebra/week-9";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek9.title}
      subtitle={`${algebraWeek9.courseName} - Week ${algebraWeek9.week}`}
      intro={algebraWeek9.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek9.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek9.sections,
      ]}
    />
  );
}

