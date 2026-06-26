import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek4 } from "../../../../../data/algebra/week-4";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek4.title}
      subtitle={`${algebraWeek4.courseName} - Week ${algebraWeek4.week}`}
      intro={algebraWeek4.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek4.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek4.sections,
      ]}
    />
  );
}

