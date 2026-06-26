import TutorBox from "../../../../../components/TutorBox";
import { algebraWeek5 } from "../../../../../data/algebra/week-5";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${algebraWeek5.title} Tutor`}
      subtitle={`${algebraWeek5.courseName} - Week ${algebraWeek5.week}`}
      topicContext={`${algebraWeek5.courseName} Week ${algebraWeek5.week}: ${algebraWeek5.title}. ${algebraWeek5.intro}`}
      placeholder="Ask for help with this week's algebra topics..."
    />
  );
}

