import HomeworkSet from "@/components/HomeworkSet";
import { calculus1Week1Problems } from "@/data/calculus-1/week-1";

export default function HomeworkPage() {
  return (
    <HomeworkSet
      title="Homework"
      subtitle="Calculus I â€¢ Week 1"
      problems={calculus1Week1Problems}
    />
  );
}
