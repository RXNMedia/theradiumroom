import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week12 } from "../../../../../data/calculus-1/week-12";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week12.title} Tutor`}
      subtitle={`${calculus1Week12.courseName} - Week ${calculus1Week12.week}`}
      topicContext={`Calculus I Week ${calculus1Week12.week}: ${calculus1Week12.title}. ${calculus1Week12.intro}`}
      placeholder="Ask for help with all Calculus I topics: limits, derivatives, and integrals..."
    />
  );
}

