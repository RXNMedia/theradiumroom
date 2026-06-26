import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek2 } from "../../../../../data/algebra/week-2";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek2.courseName} - Week ${algebraWeek2.week}`}
      storageKey={`${algebraWeek2.courseSlug}-week-${algebraWeek2.week}`}
      problems={algebraWeek2.homework}
    />
  );
}

