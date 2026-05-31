import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="differential-equations â€¢ Week 10"
      storageKey="differential-equations-week-10"
      problems={defaultProblems}
    />
  );
}
