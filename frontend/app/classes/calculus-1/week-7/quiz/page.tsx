import QuizSet from "../../../../../components/QuizSet";
import { calculus1Week7 } from "../../../../../data/calculus-1/week-7";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${calculus1Week7.courseName} - Week ${calculus1Week7.week}`}
      storageKey={`${calculus1Week7.courseSlug}-week-${calculus1Week7.week}`}
      problems={calculus1Week7.quiz}
    />
  );
}

