import HomeworkSet from "../../../../../components/HomeworkSet";
import { calculus1Week9 } from "../../../../../data/calculus-1/week-9";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${calculus1Week9.courseName} - Week ${calculus1Week9.week}`}
      storageKey={`${calculus1Week9.courseSlug}-week-${calculus1Week9.week}`}
      problems={calculus1Week9.homework}
    />
  );
}

