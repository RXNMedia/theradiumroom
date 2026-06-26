import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek9 } from "../../../../../data/algebra/week-9";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek9.courseName} - Week ${algebraWeek9.week}`}
      storageKey={`${algebraWeek9.courseSlug}-week-${algebraWeek9.week}`}
      problems={algebraWeek9.homework}
    />
  );
}

