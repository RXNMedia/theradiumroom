import TutorBox from "@/components/TutorBox";
import { precalculusWeek5 } from "@/data/precalculus/week-5";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek5.title} Tutor`}
      subtitle={`${precalculusWeek5.courseName} - Week ${precalculusWeek5.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek5.week}: ${precalculusWeek5.title}. ${precalculusWeek5.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

