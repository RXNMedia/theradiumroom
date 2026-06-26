import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek1 } from "../../../../../data/algebra/week-1";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek1.courseName} - Week ${algebraWeek1.week}`}
      storageKey={`${algebraWeek1.courseSlug}-week-${algebraWeek1.week}`}
      problems={algebraWeek1.homework}
    />
  );
}

