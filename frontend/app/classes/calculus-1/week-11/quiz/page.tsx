import QuizSet from "../../../../../components/QuizSet";
import { calculus1Week11 } from "../../../../../data/calculus-1/week-11";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${calculus1Week11.courseName} - Week ${calculus1Week11.week}`}
      storageKey={`${calculus1Week11.courseSlug}-week-${calculus1Week11.week}`}
      problems={calculus1Week11.quiz}
    />
  );
}

