import TutorBox from "@/components/TutorBox";
import { precalculusWeek1 } from "@/data/precalculus/week-1";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek1.title} Tutor`}
      subtitle={`${precalculusWeek1.courseName} - Week ${precalculusWeek1.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek1.week}: ${precalculusWeek1.title}. ${precalculusWeek1.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

