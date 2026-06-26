import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek7 } from "../../../../../data/algebra/week-7";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek7.courseName} - Week ${algebraWeek7.week}`}
      storageKey={`${algebraWeek7.courseSlug}-week-${algebraWeek7.week}`}
      problems={algebraWeek7.homework}
    />
  );
}

