import QuizSet from "@/components/QuizSet";
import { precalculusWeek5 } from "@/data/precalculus/week-5";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek5.courseName} - Week ${precalculusWeek5.week}`}
      storageKey={`${precalculusWeek5.courseSlug}-week-${precalculusWeek5.week}`}
      problems={precalculusWeek5.quiz}
    />
  );
}

