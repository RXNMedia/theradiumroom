import QuizSet from "@/components/QuizSet";
import { precalculusWeek3 } from "@/data/precalculus/week-3";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek3.courseName} - Week ${precalculusWeek3.week}`}
      storageKey={`${precalculusWeek3.courseSlug}-week-${precalculusWeek3.week}`}
      problems={precalculusWeek3.quiz}
    />
  );
}

