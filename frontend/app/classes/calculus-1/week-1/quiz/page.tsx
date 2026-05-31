import QuizSet from "@/components/QuizSet";
import { calculus1Week1Problems } from "@/data/calculus-1/week-1";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle="Calculus I â€¢ Week 1"
      storageKey="calculus-1-week-1"
      problems={calculus1Week1Problems}
    />
  );
}
