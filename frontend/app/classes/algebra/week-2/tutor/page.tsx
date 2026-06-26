import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek2 } from "../../../../../data/algebra/week-2";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek2.title} Tutor`}
      subtitle={`${algebraWeek2.courseName} - Week ${algebraWeek2.week}`}
      topicContext={`${algebraWeek2.courseName} Week ${algebraWeek2.week}: ${algebraWeek2.title}. ${algebraWeek2.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

