import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week4 } from "../../../../../data/calculus-1/week-4";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week4.title} Tutor`}
      subtitle={`${calculus1Week4.courseName} - Week ${calculus1Week4.week}`}
      topicContext={`Calculus I Week ${calculus1Week4.week}: ${calculus1Week4.title}. ${calculus1Week4.intro}`}
      placeholder="Ask for help with derivatives of sin, cos, tan, and other trig functions..."
    />
  );
}

