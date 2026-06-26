import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek10 } from "../../../../../data/algebra/week-10";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek10.title}
      subtitle={`${algebraWeek10.courseName} - Week ${algebraWeek10.week}`}
      intro={algebraWeek10.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek10.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek10.sections,
      ]}
    />
  );
}

