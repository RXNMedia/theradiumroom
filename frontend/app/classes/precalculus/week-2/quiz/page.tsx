import QuizSet from "@/components/QuizSet";
import { precalculusWeek2 } from "@/data/precalculus/week-2";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek2.courseName} - Week ${precalculusWeek2.week}`}
      storageKey={`${precalculusWeek2.courseSlug}-week-${precalculusWeek2.week}`}
      problems={precalculusWeek2.quiz}
    />
  );
}

