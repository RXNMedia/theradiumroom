import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="algebra - Week 9"
      storageKey="algebra-week-9"
      problems={defaultProblems}
    />
  );
}

