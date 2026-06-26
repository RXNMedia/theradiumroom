import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek8 } from "../../../../../data/algebra/week-8";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek8.title} Tutor`}
      subtitle={`${algebraWeek8.courseName} - Week ${algebraWeek8.week}`}
      topicContext={`${algebraWeek8.courseName} Week ${algebraWeek8.week}: ${algebraWeek8.title}. ${algebraWeek8.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

