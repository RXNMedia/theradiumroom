import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek7 } from "../../../../../data/algebra/week-7";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek7.title} Tutor`}
      subtitle={`${algebraWeek7.courseName} - Week ${algebraWeek7.week}`}
      topicContext={`${algebraWeek7.courseName} Week ${algebraWeek7.week}: ${algebraWeek7.title}. ${algebraWeek7.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

