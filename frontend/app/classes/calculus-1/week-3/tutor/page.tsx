import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week3 } from "../../../../../data/calculus-1/week-3";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week3.title} Tutor`}
      subtitle={`${calculus1Week3.courseName} - Week ${calculus1Week3.week}`}
      topicContext={`Calculus I Week ${calculus1Week3.week}: ${calculus1Week3.title}. ${calculus1Week3.intro}`}
      placeholder="Ask for help with product rule, quotient rule, and chain rule..."
    />
  );
}

