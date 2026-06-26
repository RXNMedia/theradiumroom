import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek4 } from "../../../../../data/algebra/week-4";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek4.courseName} - Week ${algebraWeek4.week}`}
      storageKey={`${algebraWeek4.courseSlug}-week-${algebraWeek4.week}`}
      problems={algebraWeek4.homework}
    />
  );
}

