import TutorBox from "@/components/TutorBox";
import { precalculusWeek12 } from "@/data/precalculus/week-12";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${precalculusWeek12.title} Tutor`}
      subtitle={`${precalculusWeek12.courseName} - Week ${precalculusWeek12.week}`}
      topicContext={`Pre-Calculus Week ${precalculusWeek12.week}: ${precalculusWeek12.title}. ${precalculusWeek12.intro}`}
      placeholder="Ask for help with this week's Pre-Calculus topic..."
    />
  );
}

