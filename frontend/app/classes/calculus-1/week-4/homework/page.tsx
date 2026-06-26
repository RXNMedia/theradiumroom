import HomeworkSet from "../../../../../components/HomeworkSet";
import { calculus1Week4 } from "../../../../../data/calculus-1/week-4";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${calculus1Week4.courseName} - Week ${calculus1Week4.week}`}
      storageKey={`${calculus1Week4.courseSlug}-week-${calculus1Week4.week}`}
      problems={calculus1Week4.homework}
    />
  );
}

