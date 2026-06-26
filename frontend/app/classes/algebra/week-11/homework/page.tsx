import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek11 } from "../../../../../data/algebra/week-11";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek11.courseName} - Week ${algebraWeek11.week}`}
      storageKey={`${algebraWeek11.courseSlug}-week-${algebraWeek11.week}`}
      problems={algebraWeek11.homework}
    />
  );
}

