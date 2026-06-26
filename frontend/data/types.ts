export type Problem = {
  id: number;
  question: string;
  correctAnswer: string;
  hint: string;
  difficulty?: "easy" | "medium" | "challenge";
};

export type LessonSection = {
  heading: string;
  body: string;
  type?: "objectives" | "concept" | "example" | "warning" | "physics" | "summary" | "practice";
};

export type CourseWeek = {
  courseSlug: string;
  courseName: string;
  week: number;
  title: string;
  intro: string;
  objectives: string[];
  sections: LessonSection[];
  homework: Problem[];
  quiz: Problem[];
};
