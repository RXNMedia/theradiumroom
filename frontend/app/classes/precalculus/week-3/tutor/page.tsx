import TutorBox from "@/components/TutorBox";
import { precalculusWeek3 } from "@/data/precalculus/week-3";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek3.title} Tutor`}
      subtitle={`${precalculusWeek3.courseName} - Week ${precalculusWeek3.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek3.week}: ${precalculusWeek3.title}. ${precalculusWeek3.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

