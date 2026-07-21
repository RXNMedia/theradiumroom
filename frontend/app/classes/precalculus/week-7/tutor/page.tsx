import TutorBox from "@/components/TutorBox";
import { precalculusWeek7 } from "@/data/precalculus/week-7";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek7.title} Tutor`}
      subtitle={`${precalculusWeek7.courseName} - Week ${precalculusWeek7.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek7.week}: ${precalculusWeek7.title}. ${precalculusWeek7.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

