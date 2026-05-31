export type Problem = {
  id: number;
  question: string;
  correctAnswer: string;
  hint: string;
};

export type LessonSection = {
  heading: string;
  body: string;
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