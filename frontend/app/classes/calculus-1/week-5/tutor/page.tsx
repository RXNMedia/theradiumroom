import TutorBox from "../../../../../components/TutorBox";
import { calculus1Week5 } from "../../../../../data/calculus-1/week-5";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week5.title} Tutor`}
      subtitle={`${calculus1Week5.courseName} - Week ${calculus1Week5.week}`}
      topicContext={`Calculus I Week ${calculus1Week5.week}: ${calculus1Week5.title}. ${calculus1Week5.intro}`}
      placeholder="Ask for help with implicit differentiation and finding dy/dx..."
    />
  );
}

