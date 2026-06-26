import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek3 } from "../../../../../data/algebra/week-3";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek3.title}
      subtitle={`${algebraWeek3.courseName} - Week ${algebraWeek3.week}`}
      intro={algebraWeek3.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek3.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek3.sections,
      ]}
    />
  );
}

