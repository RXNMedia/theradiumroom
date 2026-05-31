import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="calculus-2 â€¢ Week 5"
      storageKey="calculus-2-week-5"
      problems={defaultProblems}
    />
  );
}
