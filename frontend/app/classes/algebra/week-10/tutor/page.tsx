import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek10 } from "../../../../../data/algebra/week-10";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek10.title} Tutor`}
      subtitle={`${algebraWeek10.courseName} - Week ${algebraWeek10.week}`}
      topicContext={`${algebraWeek10.courseName} Week ${algebraWeek10.week}: ${algebraWeek10.title}. ${algebraWeek10.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

