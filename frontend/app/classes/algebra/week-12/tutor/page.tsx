import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek12 } from "../../../../../data/algebra/week-12";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek12.title} Tutor`}
      subtitle={`${algebraWeek12.courseName} - Week ${algebraWeek12.week}`}
      topicContext={`${algebraWeek12.courseName} Week ${algebraWeek12.week}: ${algebraWeek12.title}. ${algebraWeek12.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

