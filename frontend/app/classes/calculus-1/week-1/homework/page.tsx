import HomeworkSet from "@/components/HomeworkSet";
import { calculus1Week1 } from "@/data/calculus-1/week-1";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle={`${calculus1Week1.courseName} - Week ${calculus1Week1.week}`}
      storageKey={`${calculus1Week1.courseSlug}-week-${calculus1Week1.week}`}
      problems={calculus1Week1.homework}
    />
  );
}
