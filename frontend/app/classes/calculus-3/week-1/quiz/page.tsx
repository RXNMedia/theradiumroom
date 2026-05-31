import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="calculus-3 â€¢ Week 1"
      storageKey="calculus-3-week-1"
      problems={defaultProblems}
    />
  );
}
