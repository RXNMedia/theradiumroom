import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek8 } from "@/data/precalculus/week-8";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek8.courseName} - Week ${precalculusWeek8.week}`}
      storageKey={`${precalculusWeek8.courseSlug}-week-${precalculusWeek8.week}`}
      problems={precalculusWeek8.homework}
    />
  );
}

