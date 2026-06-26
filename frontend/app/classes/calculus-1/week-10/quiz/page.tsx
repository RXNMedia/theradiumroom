import QuizSet from "../../../../../components/QuizSet";
import { calculus1Week10 } from "../../../../../data/calculus-1/week-10";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${calculus1Week10.courseName} - Week ${calculus1Week10.week}`}
      storageKey={`${calculus1Week10.courseSlug}-week-${calculus1Week10.week}`}
      problems={calculus1Week10.quiz}
    />
  );
}

