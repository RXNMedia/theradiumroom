import HomeworkSet from "../../../../../components/HomeworkSet";
import { calculus1Week10 } from "../../../../../data/calculus-1/week-10";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${calculus1Week10.courseName} - Week ${calculus1Week10.week}`}
      storageKey={`${calculus1Week10.courseSlug}-week-${calculus1Week10.week}`}
      problems={calculus1Week10.homework}
    />
  );
}

