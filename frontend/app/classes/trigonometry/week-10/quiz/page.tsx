import QuizSet from "@/components/QuizSet";
import { defaultProblems } from "@/data/defaultProblems";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="trigonometry â€¢ Week 10"
      storageKey="trigonometry-week-10"
      problems={defaultProblems}
    />
  );
}
