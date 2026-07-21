import TutorBox from "@/components/TutorBox";
import { precalculusWeek2 } from "@/data/precalculus/week-2";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek2.title} Tutor`}
      subtitle={`${precalculusWeek2.courseName} - Week ${precalculusWeek2.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek2.week}: ${precalculusWeek2.title}. ${precalculusWeek2.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

