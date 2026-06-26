import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week7 } from "../../../../../data/calculus-1/week-7";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week7.title} Tutor`}
      subtitle={`${calculus1Week7.courseName} - Week ${calculus1Week7.week}`}
      topicContext={`Calculus I Week ${calculus1Week7.week}: ${calculus1Week7.title}. ${calculus1Week7.intro}`}
      placeholder="Ask for help with linear approximation, differentials, and the tangent line estimate..."
    />
  );
}

