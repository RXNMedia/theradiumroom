import HomeworkSet from "../../../../../components/HomeworkSet";
import { calculus1Week12 } from "../../../../../data/calculus-1/week-12";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${calculus1Week12.courseName} - Week ${calculus1Week12.week}`}
      storageKey={`${calculus1Week12.courseSlug}-week-${calculus1Week12.week}`}
      problems={calculus1Week12.homework}
    />
  );
}

