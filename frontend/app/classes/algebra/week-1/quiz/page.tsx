import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek1 } from "../../../../../data/algebra/week-1";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek1.courseName} - Week ${algebraWeek1.week}`}
      storageKey={`${algebraWeek1.courseSlug}-week-${algebraWeek1.week}`}
      problems={algebraWeek1.quiz}
    />
  );
}

