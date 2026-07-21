import TutorBox from "@/components/TutorBox";
import { precalculusWeek11 } from "@/data/precalculus/week-11";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek11.title} Tutor`}
      subtitle={`${precalculusWeek11.courseName} - Week ${precalculusWeek11.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek11.week}: ${precalculusWeek11.title}. ${precalculusWeek11.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

