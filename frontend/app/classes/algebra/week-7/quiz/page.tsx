import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek7 } from "../../../../../data/algebra/week-7";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek7.courseName} - Week ${algebraWeek7.week}`}
      storageKey={`${algebraWeek7.courseSlug}-week-${algebraWeek7.week}`}
      problems={algebraWeek7.quiz}
    />
  );
}

