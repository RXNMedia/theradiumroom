import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek5 } from "../../../../../data/algebra/week-5";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek5.courseName} - Week ${algebraWeek5.week}`}
      storageKey={`${algebraWeek5.courseSlug}-week-${algebraWeek5.week}`}
      problems={algebraWeek5.homework}
    />
  );
}

