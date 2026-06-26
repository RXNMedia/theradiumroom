import LessonPageTemplate from "../../../../../components/LessonPageTemplate";
import { algebraWeek5 } from "../../../../../data/algebra/week-5";

export default function LessonPage() {
  return (
    <LessonPageTemplate
      title={algebraWeek5.title}
      subtitle={`${algebraWeek5.courseName} - Week ${algebraWeek5.week}`}
      intro={algebraWeek5.intro}
      sections={[
        {
          heading: "Learning Objectives",
          body: algebraWeek5.objectives.map((item) => "- " + item).join("\n"),
          type: "objectives" as const,
        },
        ...algebraWeek5.sections,
      ]}
    />
  );
}

