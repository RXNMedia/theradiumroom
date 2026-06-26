import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="trigonometry - Week 2"
      storageKey="trigonometry-week-2"
      problems={defaultProblems}
    />
  );
}

