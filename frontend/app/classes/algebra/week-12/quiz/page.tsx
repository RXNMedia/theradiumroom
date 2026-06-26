import QuizSet from "../../../../../components/QuizSet";
import { algebraWeek12 } from "../../../../../data/algebra/week-12";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${algebraWeek12.courseName} - Week ${algebraWeek12.week}`}
      storageKey={`${algebraWeek12.courseSlug}-week-${algebraWeek12.week}`}
      problems={algebraWeek12.quiz}
    />
  );
}

