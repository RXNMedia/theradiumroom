import QuizSet from "../../../../../components/QuizSet";
import { calculus1Week12 } from "../../../../../data/calculus-1/week-12";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${calculus1Week12.courseName} - Week ${calculus1Week12.week}`}
      storageKey={`${calculus1Week12.courseSlug}-week-${calculus1Week12.week}`}
      problems={calculus1Week12.quiz}
    />
  );
}

