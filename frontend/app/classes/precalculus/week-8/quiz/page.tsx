import QuizSet from "@/components/QuizSet";
import { precalculusWeek8 } from "@/data/precalculus/week-8";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek8.courseName} - Week ${precalculusWeek8.week}`}
      storageKey={`${precalculusWeek8.courseSlug}-week-${precalculusWeek8.week}`}
      problems={precalculusWeek8.quiz}
    />
  );
}

