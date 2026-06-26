import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek5 } from "../../../../../data/algebra/week-5";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek5.courseName} - Week ${algebraWeek5.week}`}
      storageKey={`${algebraWeek5.courseSlug}-week-${algebraWeek5.week}`}
      problems={algebraWeek5.quiz}
    />
  );
}

