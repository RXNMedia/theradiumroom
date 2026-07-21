import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek10 } from "@/data/precalculus/week-10";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek10.courseName} - Week ${precalculusWeek10.week}`}
      storageKey={`${precalculusWeek10.courseSlug}-week-${precalculusWeek10.week}`}
      problems={precalculusWeek10.homework}
    />
  );
}

