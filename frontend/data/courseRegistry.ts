import type { CourseWeek } from "./types";

// Calculus I
import { calculus1Week1 } from "./calculus-1/week-1";
import { calculus1Week2 } from "./calculus-1/week-2";
import { calculus1Week3 } from "./calculus-1/week-3";
import { calculus1Week4 } from "./calculus-1/week-4";
import { calculus1Week5 } from "./calculus-1/week-5";
import { calculus1Week6 } from "./calculus-1/week-6";
import { calculus1Week7 } from "./calculus-1/week-7";
import { calculus1Week8 } from "./calculus-1/week-8";
import { calculus1Week9 } from "./calculus-1/week-9";
import { calculus1Week10 } from "./calculus-1/week-10";
import { calculus1Week11 } from "./calculus-1/week-11";
import { calculus1Week12 } from "./calculus-1/week-12";

const registry: Record<string, Record<number, CourseWeek>> = {
  "calculus-1": {
    1: calculus1Week1,
    2: calculus1Week2,
    3: calculus1Week3,
    4: calculus1Week4,
    5: calculus1Week5,
    6: calculus1Week6,
    7: calculus1Week7,
    8: calculus1Week8,
    9: calculus1Week9,
    10: calculus1Week10,
    11: calculus1Week11,
    12: calculus1Week12,
  },
};

export function getCourseWeek(courseSlug: string, week: number): CourseWeek | null {
  return registry[courseSlug]?.[week] ?? null;
}
