import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="differential-equations â€¢ Week 11"
      storageKey="differential-equations-week-11"
      problems={defaultProblems}
    />
  );
}
