import HomeworkSet from "@/components/HomeworkSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle="differential-equations â€¢ Week 5"
      problems={defaultProblems}
    />
  );
}
