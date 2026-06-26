import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek3 } from "../../../../../data/algebra/week-3";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek3.title} Tutor`}
      subtitle={`${algebraWeek3.courseName} - Week ${algebraWeek3.week}`}
      topicContext={`${algebraWeek3.courseName} Week ${algebraWeek3.week}: ${algebraWeek3.title}. ${algebraWeek3.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

