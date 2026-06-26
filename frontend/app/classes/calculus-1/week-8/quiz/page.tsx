import QuizSet from "../../../../../components/QuizSet";
import { calculus1Week8 } from "../../../../../data/calculus-1/week-8";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${calculus1Week8.courseName} - Week ${calculus1Week8.week}`}
      storageKey={`${calculus1Week8.courseSlug}-week-${calculus1Week8.week}`}
      problems={calculus1Week8.quiz}
    />
  );
}

