import HomeworkSet from "@/components/HomeworkSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle="calculus-2 â€¢ Week 11"
      problems={defaultProblems}
    />
  );
}
