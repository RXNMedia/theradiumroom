import TutorBox from "@/components/TutorBox";
import { precalculusWeek8 } from "@/data/precalculus/week-8";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek8.title} Tutor`}
      subtitle={`${precalculusWeek8.courseName} - Week ${precalculusWeek8.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek8.week}: ${precalculusWeek8.title}. ${precalculusWeek8.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

