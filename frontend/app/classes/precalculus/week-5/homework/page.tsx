import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek5 } from "@/data/precalculus/week-5";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek5.courseName} - Week ${precalculusWeek5.week}`}
      storageKey={`${precalculusWeek5.courseSlug}-week-${precalculusWeek5.week}`}
      problems={precalculusWeek5.homework}
    />
  );
}

