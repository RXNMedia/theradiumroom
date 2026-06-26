import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek9 } from "../../../../../data/algebra/week-9";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek9.title} Tutor`}
      subtitle={`${algebraWeek9.courseName} - Week ${algebraWeek9.week}`}
      topicContext={`${algebraWeek9.courseName} Week ${algebraWeek9.week}: ${algebraWeek9.title}. ${algebraWeek9.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

