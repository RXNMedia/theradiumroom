import QuizSet from "../../../../../components/QuizSet";
import { calculus1Week4 } from "../../../../../data/calculus-1/week-4";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${calculus1Week4.courseName} - Week ${calculus1Week4.week}`}
      storageKey={`${calculus1Week4.courseSlug}-week-${calculus1Week4.week}`}
      problems={calculus1Week4.quiz}
    />
  );
}

