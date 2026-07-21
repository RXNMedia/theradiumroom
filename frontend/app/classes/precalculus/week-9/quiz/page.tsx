import QuizSet from "@/components/QuizSet";
import { precalculusWeek9 } from "@/data/precalculus/week-9";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek9.courseName} - Week ${precalculusWeek9.week}`}
      storageKey={`${precalculusWeek9.courseSlug}-week-${precalculusWeek9.week}`}
      problems={precalculusWeek9.quiz}
    />
  );
}

