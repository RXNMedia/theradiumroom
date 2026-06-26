import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="algebra - Week 6"
      storageKey="algebra-week-6"
      problems={defaultProblems}
    />
  );
}

