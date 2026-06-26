import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek3 } from "../../../../../data/algebra/week-3";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek3.courseName} - Week ${algebraWeek3.week}`}
      storageKey={`${algebraWeek3.courseSlug}-week-${algebraWeek3.week}`}
      problems={algebraWeek3.homework}
    />
  );
}

