import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="differential-equations -eek 1"
      storageKey="differential-equations-week-1"
      problems={defaultProblems}
    />
  );
}

