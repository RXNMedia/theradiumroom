import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek8 } from "../../../../../data/algebra/week-8";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek8.courseName} - Week ${algebraWeek8.week}`}
      storageKey={`${algebraWeek8.courseSlug}-week-${algebraWeek8.week}`}
      problems={algebraWeek8.homework}
    />
  );
}

