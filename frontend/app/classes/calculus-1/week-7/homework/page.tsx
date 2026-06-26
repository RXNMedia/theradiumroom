import HomeworkSet from "../../../../../components/HomeworkSet";
import { calculus1Week7 } from "../../../../../data/calculus-1/week-7";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${calculus1Week7.courseName} - Week ${calculus1Week7.week}`}
      storageKey={`${calculus1Week7.courseSlug}-week-${calculus1Week7.week}`}
      problems={calculus1Week7.homework}
    />
  );
}

