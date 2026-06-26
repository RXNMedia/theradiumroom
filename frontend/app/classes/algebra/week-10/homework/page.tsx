import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek10 } from "../../../../../data/algebra/week-10";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek10.courseName} - Week ${algebraWeek10.week}`}
      storageKey={`${algebraWeek10.courseSlug}-week-${algebraWeek10.week}`}
      problems={algebraWeek10.homework}
    />
  );
}

