import QuizSet from "@/components/QuizSet";
import { precalculusWeek1 } from "@/data/precalculus/week-1";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek1.courseName} - Week ${precalculusWeek1.week}`}
      storageKey={`${precalculusWeek1.courseSlug}-week-${precalculusWeek1.week}`}
      problems={precalculusWeek1.quiz}
    />
  );
}

