import QuizSet from "../../../../../components/QuizSet";
import { calculus1Week5 } from "../../../../../data/calculus-1/week-5";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${calculus1Week5.courseName} - Week ${calculus1Week5.week}`}
      storageKey={`${calculus1Week5.courseSlug}-week-${calculus1Week5.week}`}
      problems={calculus1Week5.quiz}
    />
  );
}

