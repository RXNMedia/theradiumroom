import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek4 } from "@/data/precalculus/week-4";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek4.courseName} - Week ${precalculusWeek4.week}`}
      storageKey={`${precalculusWeek4.courseSlug}-week-${precalculusWeek4.week}`}
      problems={precalculusWeek4.homework}
    />
  );
}

