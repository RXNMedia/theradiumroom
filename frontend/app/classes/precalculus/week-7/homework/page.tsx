import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek7 } from "@/data/precalculus/week-7";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek7.courseName} - Week ${precalculusWeek7.week}`}
      storageKey={`${precalculusWeek7.courseSlug}-week-${precalculusWeek7.week}`}
      problems={precalculusWeek7.homework}
    />
  );
}

