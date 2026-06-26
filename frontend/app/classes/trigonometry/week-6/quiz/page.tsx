import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="trigonometry - Week 6"
      storageKey="trigonometry-week-6"
      problems={defaultProblems}
    />
  );
}

