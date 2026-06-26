import HomeworkSet from "../../../../../components/HomeworkSet";
import { calculus1Week2 } from "../../../../../data/calculus-1/week-2";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${calculus1Week2.courseName} - Week ${calculus1Week2.week}`}
      storageKey={`${calculus1Week2.courseSlug}-week-${calculus1Week2.week}`}
      problems={calculus1Week2.homework}
    />
  );
}

