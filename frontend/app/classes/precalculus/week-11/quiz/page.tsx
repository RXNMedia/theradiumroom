import QuizSet from "@/components/QuizSet";
import { precalculusWeek11 } from "@/data/precalculus/week-11";

export default function QuizPage() {
  return (
    <QuizSet
      title="Quiz"
      subtitle={`${precalculusWeek11.courseName} - Week ${precalculusWeek11.week}`}
      storageKey={`${precalculusWeek11.courseSlug}-week-${precalculusWeek11.week}`}
      problems={precalculusWeek11.quiz}
    />
  );
}

