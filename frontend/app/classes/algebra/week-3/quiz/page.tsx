import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek3 } from "../../../../../data/algebra/week-3";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek3.courseName} - Week ${algebraWeek3.week}`}
      storageKey={`${algebraWeek3.courseSlug}-week-${algebraWeek3.week}`}
      problems={algebraWeek3.quiz}
    />
  );
}

