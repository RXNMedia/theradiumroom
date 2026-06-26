import QuizSet from "../../../../../components/QuizSet";
import { calculus1Week2 } from "../../../../../data/calculus-1/week-2";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${calculus1Week2.courseName} - Week ${calculus1Week2.week}`}
      storageKey={`${calculus1Week2.courseSlug}-week-${calculus1Week2.week}`}
      problems={calculus1Week2.quiz}
    />
  );
}

