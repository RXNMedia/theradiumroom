import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week2 } from "../../../../../data/calculus-1/week-2";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week2.title} Tutor`}
      subtitle={`${calculus1Week2.courseName} - Week ${calculus1Week2.week}`}
      topicContext={`Calculus I Week ${calculus1Week2.week}: ${calculus1Week2.title}. ${calculus1Week2.intro}`}
      placeholder="Ask for help with derivative definition, power rule, sum rule, and constant rule..."
    />
  );
}

