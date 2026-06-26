import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek8 } from "../../../../../data/algebra/week-8";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek8.title}
      subtitle={`${algebraWeek8.courseName} - Week ${algebraWeek8.week}`}
      intro={algebraWeek8.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek8.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek8.sections,
      ]}
    />
  );
}

