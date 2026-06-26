import HomeworkSet from "../../../../../components/HomeworkSet";
import { algebraWeek12 } from "../../../../../data/algebra/week-12";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${algebraWeek12.courseName} - Week ${algebraWeek12.week}`}
      storageKey={`${algebraWeek12.courseSlug}-week-${algebraWeek12.week}`}
      problems={algebraWeek12.homework}
    />
  );
}

