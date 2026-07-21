import TutorBox from "@/components/TutorBox";
import { precalculusWeek9 } from "@/data/precalculus/week-9";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek9.title} Tutor`}
      subtitle={`${precalculusWeek9.courseName} - Week ${precalculusWeek9.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek9.week}: ${precalculusWeek9.title}. ${precalculusWeek9.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

