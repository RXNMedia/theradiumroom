import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek11 } from "../../../../../data/algebra/week-11";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek11.title}
      subtitle={`${algebraWeek11.courseName} - Week ${algebraWeek11.week}`}
      intro={algebraWeek11.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek11.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek11.sections,
      ]}
    />
  );
}

