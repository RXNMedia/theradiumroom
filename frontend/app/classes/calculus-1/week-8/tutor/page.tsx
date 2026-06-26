import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week8 } from "../../../../../data/calculus-1/week-8";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week8.title} Tutor`}
      subtitle={`${calculus1Week8.courseName} - Week ${calculus1Week8.week}`}
      topicContext={`Calculus I Week ${calculus1Week8.week}: ${calculus1Week8.title}. ${calculus1Week8.intro}`}
      placeholder="Ask for help with curve sketching, first and second derivative tests, and the MVT..."
    />
  );
}

