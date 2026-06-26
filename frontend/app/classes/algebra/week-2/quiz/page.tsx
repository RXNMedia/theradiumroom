import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek2 } from "../../../../../data/algebra/week-2";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek2.courseName} - Week ${algebraWeek2.week}`}
      storageKey={`${algebraWeek2.courseSlug}-week-${algebraWeek2.week}`}
      problems={algebraWeek2.quiz}
    />
  );
}

