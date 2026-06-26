import TutorBox from "@/components/TutorBox";
import { calculus1Week1 } from "@/data/calculus-1/week-1";

export default function TutorPage() {
  return (
    <TutorBox
      title={`${calculus1Week1.title} Tutor`}
      subtitle={`${calculus1Week1.courseName} - Week ${calculus1Week1.week}`}
      topicContext={`Calculus I Week 1: ${calculus1Week1.title}. ${calculus1Week1.intro}`}
      placeholder="Ask for help with limits, continuity, factoring limits, one-sided limits, or instantaneous velocity..."
    />
  );
}
