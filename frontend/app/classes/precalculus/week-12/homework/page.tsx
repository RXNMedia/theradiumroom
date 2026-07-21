import HomeworkSet from "@/components/HomeworkSet";
import { precalculusWeek12 } from "@/data/precalculus/week-12";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${precalculusWeek12.courseName} - Week ${precalculusWeek12.week}`}
      storageKey={`${precalculusWeek12.courseSlug}-week-${precalculusWeek12.week}`}
      problems={precalculusWeek12.homework}
    />
  );
}

