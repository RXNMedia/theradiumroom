import QuizSet from "@/components/QuizSet";
import { precalculusWeek6 } from "@/data/precalculus/week-6";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek6.courseName} - Week ${precalculusWeek6.week}`}
      storageKey={`${precalculusWeek6.courseSlug}-week-${precalculusWeek6.week}`}
      problems={precalculusWeek6.quiz}
    />
  );
}

