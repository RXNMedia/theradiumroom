import QuizSet from "@/components/QuizSet";
import { precalculusWeek4 } from "@/data/precalculus/week-4";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek4.courseName} - Week ${precalculusWeek4.week}`}
      storageKey={`${precalculusWeek4.courseSlug}-week-${precalculusWeek4.week}`}
      problems={precalculusWeek4.quiz}
    />
  );
}

