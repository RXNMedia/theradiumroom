import HomeworkSet from "../../../../../components/HomeworkSet";
import { calculus1Week6 } from "../../../../../data/calculus-1/week-6";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${calculus1Week6.courseName} - Week ${calculus1Week6.week}`}
      storageKey={`${calculus1Week6.courseSlug}-week-${calculus1Week6.week}`}
      problems={calculus1Week6.homework}
    />
  );
}

