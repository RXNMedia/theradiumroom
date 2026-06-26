import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek11 } from "../../../../../data/algebra/week-11";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek11.courseName} - Week ${algebraWeek11.week}`}
      storageKey={`${algebraWeek11.courseSlug}-week-${algebraWeek11.week}`}
      problems={algebraWeek11.quiz}
    />
  );
}

