import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek8 } from "../../../../../data/algebra/week-8";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek8.courseName} - Week ${algebraWeek8.week}`}
      storageKey={`${algebraWeek8.courseSlug}-week-${algebraWeek8.week}`}
      problems={algebraWeek8.quiz}
    />
  );
}

