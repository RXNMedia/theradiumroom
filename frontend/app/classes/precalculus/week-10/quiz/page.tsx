import QuizSet from "@/components/QuizSet";
import { precalculusWeek10 } from "@/data/precalculus/week-10";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek10.courseName} - Week ${precalculusWeek10.week}`}
      storageKey={`${precalculusWeek10.courseSlug}-week-${precalculusWeek10.week}`}
      problems={precalculusWeek10.quiz}
    />
  );
}

