import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="calculus-1 â€¢ Week 6"
      storageKey="calculus-1-week-6"
      problems={defaultProblems}
    />
  );
}
