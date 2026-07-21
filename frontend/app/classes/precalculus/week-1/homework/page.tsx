import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek1 } from "@/data/precalculus/week-1";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek1.courseName} - Week ${precalculusWeek1.week}`}
      storageKey={`${precalculusWeek1.courseSlug}-week-${precalculusWeek1.week}`}
      problems={precalculusWeek1.homework}
    />
  );
}

