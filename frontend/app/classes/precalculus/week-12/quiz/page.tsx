import QuizSet from "@/components/QuizSet";
import { precalculusWeek12 } from "@/data/precalculus/week-12";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek12.courseName} - Week ${precalculusWeek12.week}`}
      storageKey={`${precalculusWeek12.courseSlug}-week-${precalculusWeek12.week}`}
      problems={precalculusWeek12.quiz}
    />
  );
}

