import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="linear-algebra â€¢ Week 8"
      storageKey="linear-algebra-week-8"
      problems={defaultProblems}
    />
  );
}
