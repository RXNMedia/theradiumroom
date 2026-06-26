import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek6 } from "../../../../../data/algebra/week-6";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek6.courseName} - Week ${algebraWeek6.week}`}
      storageKey={`${algebraWeek6.courseSlug}-week-${algebraWeek6.week}`}
      problems={algebraWeek6.homework}
    />
  );
}

