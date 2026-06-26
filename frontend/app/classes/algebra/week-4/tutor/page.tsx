import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek4 } from "../../../../../data/algebra/week-4";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek4.title} Tutor`}
      subtitle={`${algebraWeek4.courseName} - Week ${algebraWeek4.week}`}
      topicContext={`${algebraWeek4.courseName} Week ${algebraWeek4.week}: ${algebraWeek4.title}. ${algebraWeek4.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

