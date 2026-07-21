import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek6 } from "@/data/precalculus/week-6";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek6.courseName} - Week ${precalculusWeek6.week}`}
      storageKey={`${precalculusWeek6.courseSlug}-week-${precalculusWeek6.week}`}
      problems={precalculusWeek6.homework}
    />
  );
}

