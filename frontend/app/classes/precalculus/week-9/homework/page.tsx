import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek9 } from "@/data/precalculus/week-9";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek9.courseName} - Week ${precalculusWeek9.week}`}
      storageKey={`${precalculusWeek9.courseSlug}-week-${precalculusWeek9.week}`}
      problems={precalculusWeek9.homework}
    />
  );
}

