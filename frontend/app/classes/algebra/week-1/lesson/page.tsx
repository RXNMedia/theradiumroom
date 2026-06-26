import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek1 } from "../../../../../data/algebra/week-1";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek1.title}
      subtitle={`${algebraWeek1.courseName} - Week ${algebraWeek1.week}`}
      intro={algebraWeek1.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek1.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek1.sections,
      ]}
    />
  );
}

