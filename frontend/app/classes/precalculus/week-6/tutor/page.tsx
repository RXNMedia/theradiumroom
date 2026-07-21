import TutorBox from "@/components/TutorBox";
import { precalculusWeek6 } from "@/data/precalculus/week-6";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek6.title} Tutor`}
      subtitle={`${precalculusWeek6.courseName} - Week ${precalculusWeek6.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek6.week}: ${precalculusWeek6.title}. ${precalculusWeek6.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

