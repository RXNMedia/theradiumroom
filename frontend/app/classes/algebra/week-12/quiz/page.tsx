import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="algebra â€¢ Week 12"
      storageKey="algebra-week-12"
      problems={defaultProblems}
    />
  );
}
