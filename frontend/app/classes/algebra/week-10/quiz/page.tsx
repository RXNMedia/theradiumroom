import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek10 } from "../../../../../data/algebra/week-10";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek10.courseName} - Week ${algebraWeek10.week}`}
      storageKey={`${algebraWeek10.courseSlug}-week-${algebraWeek10.week}`}
      problems={algebraWeek10.quiz}
    />
  );
}

