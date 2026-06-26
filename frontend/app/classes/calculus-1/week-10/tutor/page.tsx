import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week10 } from "../../../../../data/calculus-1/week-10";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week10.title} Tutor`}
      subtitle={`${calculus1Week10.courseName} - Week ${calculus1Week10.week}`}
      topicContext={`Calculus I Week ${calculus1Week10.week}: ${calculus1Week10.title}. ${calculus1Week10.intro}`}
      placeholder="Ask for help with antiderivatives, indefinite integrals, and initial value problems..."
    />
  );
}

