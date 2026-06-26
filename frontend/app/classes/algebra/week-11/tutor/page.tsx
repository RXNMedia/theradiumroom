import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek11 } from "../../../../../data/algebra/week-11";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek11.title} Tutor`}
      subtitle={`${algebraWeek11.courseName} - Week ${algebraWeek11.week}`}
      topicContext={`${algebraWeek11.courseName} Week ${algebraWeek11.week}: ${algebraWeek11.title}. ${algebraWeek11.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

