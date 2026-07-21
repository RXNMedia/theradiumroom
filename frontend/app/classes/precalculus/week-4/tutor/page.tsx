import TutorBox from "@/components/TutorBox";
import { precalculusWeek4 } from "@/data/precalculus/week-4";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek4.title} Tutor`}
      subtitle={`${precalculusWeek4.courseName} - Week ${precalculusWeek4.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek4.week}: ${precalculusWeek4.title}. ${precalculusWeek4.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

