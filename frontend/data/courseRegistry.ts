import type { CourseWeek } from "./types";

// Pre-Calculus
import { precalculusWeek1 } from "./precalculus/week-1";
import { precalculusWeek2 } from "./precalculus/week-2";
import { precalculusWeek3 } from "./precalculus/week-3";
import { precalculusWeek4 } from "./precalculus/week-4";
import { precalculusWeek5 } from "./precalculus/week-5";
import { precalculusWeek6 } from "./precalculus/week-6";
import { precalculusWeek7 } from "./precalculus/week-7";
import { precalculusWeek8 } from "./precalculus/week-8";
import { precalculusWeek9 } from "./precalculus/week-9";
import { precalculusWeek10 } from "./precalculus/week-10";
import { precalculusWeek11 } from "./precalculus/week-11";
import { precalculusWeek12 } from "./precalculus/week-12";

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

// College Algebra
import { algebraWeek1 } from "./algebra/week-1";
import { algebraWeek2 } from "./algebra/week-2";
import { algebraWeek3 } from "./algebra/week-3";
import { algebraWeek4 } from "./algebra/week-4";
import { algebraWeek5 } from "./algebra/week-5";
import { algebraWeek6 } from "./algebra/week-6";
import { algebraWeek7 } from "./algebra/week-7";
import { algebraWeek8 } from "./algebra/week-8";
import { algebraWeek9 } from "./algebra/week-9";
import { algebraWeek10 } from "./algebra/week-10";
import { algebraWeek11 } from "./algebra/week-11";
import { algebraWeek12 } from "./algebra/week-12";

const registry: Record<string, Record<number, CourseWeek>> = {
  "precalculus": {
    1: precalculusWeek1,
    2: precalculusWeek2,
    3: precalculusWeek3,
    4: precalculusWeek4,
    5: precalculusWeek5,
    6: precalculusWeek6,
    7: precalculusWeek7,
    8: precalculusWeek8,
    9: precalculusWeek9,
    10: precalculusWeek10,
    11: precalculusWeek11,
    12: precalculusWeek12,
  },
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
  "algebra": {
    1: algebraWeek1,
    2: algebraWeek2,
    3: algebraWeek3,
    4: algebraWeek4,
    5: algebraWeek5,
    6: algebraWeek6,
    7: algebraWeek7,
    8: algebraWeek8,
    9: algebraWeek9,
    10: algebraWeek10,
    11: algebraWeek11,
    12: algebraWeek12,
  },
};

export function getCourseWeek(courseSlug: string, week: number): CourseWeek | null {
  return registry[courseSlug]?.[week] ?? null;
}
