import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="algebra â€¢ Week 10"
      storageKey="algebra-week-10"
      problems={defaultProblems}
    />
  );
}
