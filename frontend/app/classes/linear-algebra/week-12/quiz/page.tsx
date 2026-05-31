import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="linear-algebra â€¢ Week 12"
      storageKey="linear-algebra-week-12"
      problems={defaultProblems}
    />
  );
}
