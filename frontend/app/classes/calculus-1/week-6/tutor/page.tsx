import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week6 } from "../../../../../data/calculus-1/week-6";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week6.title} Tutor`}
      subtitle={`${calculus1Week6.courseName} - Week ${calculus1Week6.week}`}
      topicContext={`Calculus I Week ${calculus1Week6.week}: ${calculus1Week6.title}. ${calculus1Week6.intro}`}
      placeholder="Ask for help with related rates: how quantities change with respect to time..."
    />
  );
}

