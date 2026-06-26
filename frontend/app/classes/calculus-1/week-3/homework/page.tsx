import HomeworkSet from "../../../../../components/HomeworkSet";
import { calculus1Week3 } from "../../../../../data/calculus-1/week-3";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${calculus1Week3.courseName} - Week ${calculus1Week3.week}`}
      storageKey={`${calculus1Week3.courseSlug}-week-${calculus1Week3.week}`}
      problems={calculus1Week3.homework}
    />
  );
}

