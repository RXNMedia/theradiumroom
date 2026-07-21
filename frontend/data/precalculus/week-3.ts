import type { CourseWeek } from "../types";

export const precalculusWeek3: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 3,
  title: "Rational Functions",
  intro:
    "Rational functions — ratios of polynomials — introduce one of the most important concepts in precalculus: asymptotes. Vertical asymptotes tell you where a function blows up; horizontal asymptotes describe long-run behavior. Calculus uses limits to define both of these precisely, so the intuition you build this week pays off immediately in Calculus I.",
  objectives: [
    "Identify vertical asymptotes by finding values that make the denominator zero.",
    "Distinguish holes (removable discontinuities) from vertical asymptotes.",
    "Find horizontal asymptotes by comparing degrees of numerator and denominator.",
    "Find oblique (slant) asymptotes using polynomial division.",
    "Identify the domain of a rational function.",
    "Sketch the graph of a rational function using asymptotes, intercepts, and sign analysis.",
    "Solve rational equations and identify extraneous solutions.",
  ],
  sections: [
    {
      heading: "1. What Is a Rational Function?",
      body:
        "A rational function has the form f(x) = p(x)/q(x), where p and q are polynomials and q(x) is not the zero polynomial.\n\nThe domain excludes all x where q(x) = 0.\n\nExample: f(x) = (x + 2)/(x^2 - 9).\nq(x) = x^2 - 9 = (x-3)(x+3). Excluded: x = 3 and x = -3.\nDomain: all reals except x = ±3.",
      type: "concept",
    },
    {
      heading: "2. Vertical Asymptotes",
      body:
        "A vertical asymptote at x = a occurs when q(a) = 0 but p(a) is not 0 — that is, the factor (x - a) is NOT shared by the numerator (not a removable discontinuity).\n\nExample 1: f(x) = 1/(x - 4). Vertical asymptote at x = 4.\n\nExample 2: f(x) = (x + 2)/((x - 1)(x + 3)). Vertical asymptotes at x = 1 and x = -3.\n\nBehavior near a vertical asymptote: check the sign on each side to determine if f(x) goes to +infinity or -infinity.",
      type: "example",
    },
    {
      heading: "3. Holes (Removable Discontinuities)",
      body:
        "A hole occurs when the same factor cancels from both numerator and denominator.\n\nExample: f(x) = (x^2 - 4)/(x - 2) = (x-2)(x+2)/(x-2).\nAfter canceling: f(x) = x + 2 for x not equal 2.\nThere is a HOLE at x = 2 (not an asymptote). The hole is at the point (2, 4).\n\nAlways cancel common factors first. Remaining uncanceled denominator factors give vertical asymptotes. Canceled factors give holes.",
      type: "example",
    },
    {
      heading: "4. Horizontal Asymptotes",
      body:
        "Let n = degree of numerator, m = degree of denominator.\n\nThree cases:\n1. n < m: horizontal asymptote at y = 0.\n2. n = m: horizontal asymptote at y = (leading coeff of num)/(leading coeff of denom).\n3. n > m: no horizontal asymptote (oblique or higher).\n\nExample 1: f(x) = 3/(x^2 + 1). n = 0 < m = 2. HA: y = 0.\nExample 2: f(x) = (4x^2 - 1)/(2x^2 + 3). n = m = 2. HA: y = 4/2 = 2.\nExample 3: f(x) = (x^3 + 1)/(x + 1). n = 3 > m = 1. No HA.",
      type: "example",
    },
    {
      heading: "5. Oblique (Slant) Asymptotes",
      body:
        "When the degree of the numerator is exactly 1 more than the degree of the denominator, divide to find a slant asymptote.\n\nExample: f(x) = (x^2 + 3x + 1)/(x + 1).\nDivide: x^2 + 3x + 1 = (x + 1)(x + 2) - 1.\nSo f(x) = (x + 2) - 1/(x + 1).\nAs x goes to infinity, 1/(x+1) goes to 0, so f(x) approaches x + 2.\nSlant asymptote: y = x + 2.",
      type: "example",
    },
    {
      heading: "6. x- and y-Intercepts",
      body:
        "y-intercept: evaluate f(0) (if 0 is in the domain).\nx-intercepts: set the numerator equal to 0 and solve (confirm denominator is not 0 there).\n\nExample: f(x) = (x - 3)/(x + 1).\ny-intercept: f(0) = -3/1 = -3. Point: (0, -3).\nx-intercept: x - 3 = 0, so x = 3. Check: denominator = 4 (not 0). Point: (3, 0).",
      type: "example",
    },
    {
      heading: "7. Sign Analysis",
      body:
        "To determine where f(x) is positive or negative:\n1. Find all zeros (numerator = 0) and all vertical asymptotes (denominator = 0).\n2. These divide the x-axis into intervals.\n3. Test one point in each interval.\n\nExample: f(x) = (x - 1)/(x + 2).\nCritical x: x = 1 (zero), x = -2 (VA).\nIntervals: (-inf, -2), (-2, 1), (1, inf).\nTest x = -3: (-4)/(-1) = 4 > 0.\nTest x = 0: (-1)/(2) < 0.\nTest x = 2: (1)/(4) > 0.",
      type: "example",
    },
    {
      heading: "8. Sketching Rational Graphs",
      body:
        "Steps to sketch f(x) = rational function:\n1. Cancel common factors; mark holes.\n2. Find and draw vertical asymptotes (dashed lines).\n3. Find horizontal or slant asymptote and draw it.\n4. Find x- and y-intercepts.\n5. Use sign analysis to know whether f is above or below the x-axis in each interval.\n6. Sketch the curve, approaching the asymptotes.\n\nExample: f(x) = 1/(x - 2).\nVA at x = 2, HA at y = 0. No x-intercept. y-intercept: (0, -1/2).\nFor x > 2: f > 0. For x < 2: f < 0.",
      type: "example",
    },
    {
      heading: "9. Solving Rational Equations",
      body:
        "To solve a rational equation:\n1. Find the LCD of all fractions.\n2. Multiply both sides by the LCD to clear fractions.\n3. Solve the resulting polynomial equation.\n4. CHECK each solution: reject any that make the original denominator zero (extraneous solutions).\n\nExample: Solve 1/(x - 1) + 2 = 3/(x - 1).\nSubtract 1/(x-1) from both sides: 2 = 2/(x-1).\nMultiply: 2(x - 1) = 2. So x - 1 = 1, x = 2.\nCheck: x = 2 gives 1/1 + 2 = 3/1. True. Valid.",
      type: "example",
    },
    {
      heading: "10. Extraneous Solutions",
      body:
        "Example of an extraneous solution:\nSolve x/(x - 2) = 2/(x - 2).\nMultiply both sides by (x - 2): x = 2.\nBut x = 2 makes the denominator zero — it is extraneous.\nNo solution.\n\nThis is critical: always substitute back into the ORIGINAL equation, not the simplified version. In calculus and engineering, ignoring domain restrictions leads to real errors.",
      type: "warning",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Declaring a vertical asymptote at a point where the factor actually cancels (that's a hole, not a VA).\n- Forgetting to check for extraneous solutions in rational equations.\n- Misidentifying horizontal asymptote when n > m (no HA in that case).\n- Graphing through an asymptote instead of approaching it.\n- Not checking both sides of a vertical asymptote for sign.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Find the domain of f(x) = 3/(x - 7).", correctAnswer: "all reals except x = 7", hint: "x - 7 = 0 at x = 7.", difficulty: "easy" },
    { id: 2, question: "Find the domain of g(x) = (x + 1)/((x - 2)(x + 5)).", correctAnswer: "all reals except x = 2 and x = -5", hint: "Set denominator = 0.", difficulty: "easy" },
    { id: 3, question: "Find the vertical asymptote(s) of f(x) = 4/(x^2 - 16).", correctAnswer: "x = 4 and x = -4", hint: "x^2 - 16 = (x-4)(x+4). Check numerator: 4 ≠ 0 at either.", difficulty: "easy" },
    { id: 4, question: "Does f(x) = (x - 3)/(x^2 - 9) have a hole or a vertical asymptote at x = 3?", correctAnswer: "hole at x = 3", hint: "x^2-9 = (x-3)(x+3). Factor (x-3) cancels.", difficulty: "medium" },
    { id: 5, question: "What is the y-value of the hole in f(x) = (x - 3)/(x^2 - 9)?", correctAnswer: "1/6", hint: "After canceling: 1/(x+3). At x=3: 1/6.", difficulty: "medium" },
    { id: 6, question: "Find the horizontal asymptote of f(x) = (5x^2 - 1)/(x^2 + 3).", correctAnswer: "y = 5", hint: "Same degree; ratio of leading coefficients: 5/1.", difficulty: "easy" },
    { id: 7, question: "Find the horizontal asymptote of f(x) = (2x + 1)/(x^3 - 4).", correctAnswer: "y = 0", hint: "Degree of numerator (1) < degree of denominator (3).", difficulty: "easy" },
    { id: 8, question: "Does f(x) = (x^3 + 2)/(x - 1) have a horizontal asymptote?", correctAnswer: "no", hint: "Degree of numerator (3) > degree of denominator (1). No HA, has slant.", difficulty: "medium" },
    { id: 9, question: "Find the slant asymptote of f(x) = (x^2 + 2x + 3)/(x + 1).", correctAnswer: "y = x + 1", hint: "Divide: x^2+2x+3 by x+1. Quotient is x+1 with remainder 2.", difficulty: "medium" },
    { id: 10, question: "Find the x-intercept(s) of f(x) = (x^2 - 1)/(x + 3).", correctAnswer: "x = 1 and x = -1", hint: "Set numerator = 0: x^2-1 = 0.", difficulty: "easy" },
    { id: 11, question: "Find the y-intercept of f(x) = (x - 2)/(x + 4).", correctAnswer: "-1/2", hint: "f(0) = -2/4.", difficulty: "easy" },
    { id: 12, question: "On which intervals is f(x) = (x - 1)/(x + 3) positive?", correctAnswer: "(-inf, -3) and (1, inf)", hint: "Critical x: -3 (VA), 1 (zero). Test each interval.", difficulty: "medium" },
    { id: 13, question: "Solve: 2/(x + 1) = 3/x. Find x.", correctAnswer: "x = -3", hint: "Cross multiply: 2x = 3(x+1). 2x = 3x + 3. x = -3. Check: not a denominator zero.", difficulty: "medium" },
    { id: 14, question: "Solve: 1/(x - 2) + 1/(x + 2) = 4/(x^2 - 4).", correctAnswer: "no solution (both answers are extraneous)", hint: "LCD = x^2-4. Simplify: (x+2)+(x-2)=4. 2x=4. x=2. But x=2 is excluded.", difficulty: "challenge" },
    { id: 15, question: "Find all asymptotes of f(x) = (3x)/((x-1)(x+2)).", correctAnswer: "VA: x=1 and x=-2; HA: y=0", hint: "Two VAs from denominator. n=1 < m=2, so HA y=0.", difficulty: "medium" },
    { id: 16, question: "Is there a hole in f(x) = (x^2 - 4x)/(x^2 - 16)? If so, where?", correctAnswer: "hole at x = 4, point (4, 1/2)", hint: "Numerator: x(x-4). Denominator: (x-4)(x+4). Factor (x-4) cancels — hole at x=4. Simplified: x/(x+4), so at x=4, y=4/8=1/2.", difficulty: "challenge" },
    { id: 17, question: "Find the VA of f(x) = x/(x^2 - x - 6).", correctAnswer: "x = 3 and x = -2", hint: "Factor: x^2-x-6 = (x-3)(x+2).", difficulty: "medium" },
    { id: 18, question: "Solve: x/(x - 3) = 9/(x - 3) + 2.", correctAnswer: "-3", hint: "Multiply by (x-3): x = 9 + 2(x-3) = 2x+3. Then -x=3, x=-3. Check: denominator -3-3=-6≠0, valid.", difficulty: "challenge" },
    { id: 19, question: "What is the HA of f(x) = (7x^3 - 2)/(4x^3 + 1)?", correctAnswer: "y = 7/4", hint: "Same degree (3). HA = ratio of leading coefficients.", difficulty: "medium" },
    { id: 20, question: "Does f(x) = (x^2 - x - 6)/(x - 3) have a hole? Where is it, and what is the y-value?", correctAnswer: "hole at x = 3, y = 5", hint: "Factor numerator: (x-3)(x+2). Cancels. Simplified: x+2. At x=3: y=5.", difficulty: "medium" },
    { id: 21, question: "Find all zeros of f(x) = (x^2 - 9)/(x - 1).", correctAnswer: "x = 3 and x = -3", hint: "Set numerator = 0: x^2-9=0.", difficulty: "easy" },
    { id: 22, question: "For f(x) = 1/(x^2 + 1), state the domain and HA.", correctAnswer: "domain: all reals; HA: y = 0", hint: "x^2+1 is never 0. n=0 < m=2.", difficulty: "medium" },
    { id: 23, question: "Solve: 3/(x+2) - 1/(x-2) = 2/(x^2-4).", correctAnswer: "x = 5", hint: "LCD = x^2-4. Multiply through: 3(x-2) - (x+2) = 2. 2x - 8 = 2. x = 5. Check: no denominator issue.", difficulty: "challenge" },
    { id: 24, question: "Sketch description: what does f(x) = 1/(x-1)^2 look like near x = 1?", correctAnswer: "goes to +infinity on both sides of x = 1", hint: "The square makes f always positive near the VA.", difficulty: "medium" },
    { id: 25, question: "A population model is P(t) = 1000t/(t + 10). What does P approach as t goes to infinity?", correctAnswer: "1000", hint: "HA: degree equal. Ratio of leading coefficients: 1000/1.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "Find the domain of f(x) = (x+3)/((x-1)(x+4)).", correctAnswer: "all reals except x=1 and x=-4", hint: "Set denominator factors to 0.", difficulty: "easy" },
    { id: 2, question: "Does f(x) = (x^2-9)/(x-3) have a hole or a VA at x=3?", correctAnswer: "hole at x = 3", hint: "x^2-9 = (x-3)(x+3). Factor cancels.", difficulty: "medium" },
    { id: 3, question: "Find the HA of f(x) = (3x+1)/(5x-2).", correctAnswer: "y = 3/5", hint: "Same degree. Ratio of leading coefficients.", difficulty: "easy" },
    { id: 4, question: "Find all vertical asymptotes of f(x) = x/(x^2-4x).", correctAnswer: "x = 4 (VA); x = 0 is a hole", hint: "x^2-4x = x(x-4). Factor x cancels from numerator.", difficulty: "challenge" },
    { id: 5, question: "Find the slant asymptote of f(x) = (x^2-1)/(x+2).", correctAnswer: "y = x - 2", hint: "Divide x^2-1 by x+2. Quotient is x-2.", difficulty: "medium" },
    { id: 6, question: "Solve: 2/x + 1 = 5/x.", correctAnswer: "x = 3", hint: "Multiply by x: 2 + x = 5.", difficulty: "easy" },
    { id: 7, question: "Find the x-intercepts of f(x) = (x^2-5x+6)/(x-4).", correctAnswer: "x = 2 and x = 3", hint: "Set x^2-5x+6=0: (x-2)(x-3)=0. Check denominator is not 0 there.", difficulty: "medium" },
    { id: 8, question: "On which interval is f(x) = (x-2)/(x+1) negative?", correctAnswer: "(-1, 2)", hint: "Zeros/VA at x=-1 and x=2. Test x=0: -2/1 < 0.", difficulty: "medium" },
    { id: 9, question: "What is the y-intercept of f(x) = (x^2-4)/(x+3)?", correctAnswer: "-4/3", hint: "f(0) = (0-4)/(0+3).", difficulty: "easy" },
    { id: 10, question: "Solve: x/(x-4) = 4/(x-4) + 1. Identify any extraneous solutions.", correctAnswer: "all x except x = 4", hint: "Rearrange: (x-4)/(x-4)=1, which is always true. The equation is an identity for all x≠4.", difficulty: "challenge" },
  ],
};
