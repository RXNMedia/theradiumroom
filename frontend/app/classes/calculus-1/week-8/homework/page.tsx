import HomeworkSet from "../../../../../components/HomeworkSet";
import { calculus1Week8 } from "../../../../../data/calculus-1/week-8";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${calculus1Week8.courseName} - Week ${calculus1Week8.week}`}
      storageKey={`${calculus1Week8.courseSlug}-week-${calculus1Week8.week}`}
      problems={calculus1Week8.homework}
    />
  );
}

