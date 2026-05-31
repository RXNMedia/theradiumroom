import QuizSet from "@/components/QuizSet";
import { calculus1Week1 } from "@/data/calculus-1/week-1";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${calculus1Week1.courseName} - Week ${calculus1Week1.week}`}
      storageKey="calculus-1-week-1"
      problems={calculus1Week1.quiz}
    />
  );
}