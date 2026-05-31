import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="algebra -eek 1"
      storageKey="algebra-week-1"
      problems={defaultProblems}
    />
  );
}

