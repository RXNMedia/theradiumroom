import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek6 } from "../../../../../data/algebra/week-6";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek6.title}
      subtitle={`${algebraWeek6.courseName} - Week ${algebraWeek6.week}`}
      intro={algebraWeek6.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek6.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek6.sections,
      ]}
    />
  );
}

