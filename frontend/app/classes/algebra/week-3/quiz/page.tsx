import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="algebra - Week 3"
      storageKey="algebra-week-3"
      problems={defaultProblems}
    />
  );
}

