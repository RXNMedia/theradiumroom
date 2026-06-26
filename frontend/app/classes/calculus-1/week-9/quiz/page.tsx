import QuizSet from "../../../../../components/QuizSet";
import { calculus1Week9 } from "../../../../../data/calculus-1/week-9";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${calculus1Week9.courseName} - Week ${calculus1Week9.week}`}
      storageKey={`${calculus1Week9.courseSlug}-week-${calculus1Week9.week}`}
      problems={calculus1Week9.quiz}
    />
  );
}

