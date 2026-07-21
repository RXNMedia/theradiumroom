import QuizSet from "@/components/QuizSet";
import { precalculusWeek7 } from "@/data/precalculus/week-7";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek7.courseName} - Week ${precalculusWeek7.week}`}
      storageKey={`${precalculusWeek7.courseSlug}-week-${precalculusWeek7.week}`}
      problems={precalculusWeek7.quiz}
    />
  );
}

