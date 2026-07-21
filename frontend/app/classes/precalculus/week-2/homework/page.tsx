import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek2 } from "@/data/precalculus/week-2";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek2.courseName} - Week ${precalculusWeek2.week}`}
      storageKey={`${precalculusWeek2.courseSlug}-week-${precalculusWeek2.week}`}
      problems={precalculusWeek2.homework}
    />
  );
}

