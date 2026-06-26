import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek4 } from "../../../../../data/algebra/week-4";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek4.courseName} - Week ${algebraWeek4.week}`}
      storageKey={`${algebraWeek4.courseSlug}-week-${algebraWeek4.week}`}
      problems={algebraWeek4.quiz}
    />
  );
}

