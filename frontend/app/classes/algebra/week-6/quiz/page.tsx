import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek6 } from "../../../../../data/algebra/week-6";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek6.courseName} - Week ${algebraWeek6.week}`}
      storageKey={`${algebraWeek6.courseSlug}-week-${algebraWeek6.week}`}
      problems={algebraWeek6.quiz}
    />
  );
}

