import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek11 } from "@/data/precalculus/week-11";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek11.courseName} - Week ${precalculusWeek11.week}`}
      storageKey={`${precalculusWeek11.courseSlug}-week-${precalculusWeek11.week}`}
      problems={precalculusWeek11.homework}
    />
  );
}

