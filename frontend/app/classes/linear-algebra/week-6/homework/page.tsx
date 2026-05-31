import HomeworkSet from "@/components/HomeworkSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle="linear-algebra -eek 6"
      problems={defaultProblems}
    />
  );
}

