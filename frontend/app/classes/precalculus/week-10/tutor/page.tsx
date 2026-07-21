import TutorBox from "@/components/TutorBox";
import { precalculusWeek10 } from "@/data/precalculus/week-10";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek10.title} Tutor`}
      subtitle={`${precalculusWeek10.courseName} - Week ${precalculusWeek10.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek10.week}: ${precalculusWeek10.title}. ${precalculusWeek10.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

