import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week9 } from "../../../../../data/calculus-1/week-9";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week9.title} Tutor`}
      subtitle={`${calculus1Week9.courseName} - Week ${calculus1Week9.week}`}
      topicContext={`Calculus I Week ${calculus1Week9.week}: ${calculus1Week9.title}. ${calculus1Week9.intro}`}
      placeholder="Ask for help with optimization: finding maximum and minimum values..."
    />
  );
}

