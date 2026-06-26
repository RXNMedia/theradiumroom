import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek1 } from "../../../../../data/algebra/week-1";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek1.title} Tutor`}
      subtitle={`${algebraWeek1.courseName} - Week ${algebraWeek1.week}`}
      topicContext={`${algebraWeek1.courseName} Week ${algebraWeek1.week}: ${algebraWeek1.title}. ${algebraWeek1.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

