import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week11 } from "../../../../../data/calculus-1/week-11";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week11.title} Tutor`}
      subtitle={`${calculus1Week11.courseName} - Week ${calculus1Week11.week}`}
      topicContext={`Calculus I Week ${calculus1Week11.week}: ${calculus1Week11.title}. ${calculus1Week11.intro}`}
      placeholder="Ask for help with definite integrals and the Fundamental Theorem of Calculus..."
    />
  );
}

