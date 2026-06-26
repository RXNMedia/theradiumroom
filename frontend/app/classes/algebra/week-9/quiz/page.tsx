import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek9 } from "../../../../../data/algebra/week-9";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek9.courseName} - Week ${algebraWeek9.week}`}
      storageKey={`${algebraWeek9.courseSlug}-week-${algebraWeek9.week}`}
      problems={algebraWeek9.quiz}
    />
  );
}

