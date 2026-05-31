import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="differential-equations -eek 12"
      storageKey="differential-equations-week-12"
      problems={defaultProblems}
    />
  );
}

