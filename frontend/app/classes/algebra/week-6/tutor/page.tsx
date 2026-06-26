import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek6 } from "../../../../../data/algebra/week-6";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek6.title} Tutor`}
      subtitle={`${algebraWeek6.courseName} - Week ${algebraWeek6.week}`}
      topicContext={`${algebraWeek6.courseName} Week ${algebraWeek6.week}: ${algebraWeek6.title}. ${algebraWeek6.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

