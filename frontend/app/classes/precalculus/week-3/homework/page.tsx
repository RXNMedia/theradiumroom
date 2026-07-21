import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek3 } from "@/data/precalculus/week-3";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek3.courseName} - Week ${precalculusWeek3.week}`}
      storageKey={`${precalculusWeek3.courseSlug}-week-${precalculusWeek3.week}`}
      problems={precalculusWeek3.homework}
    />
  );
}

