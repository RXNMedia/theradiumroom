import type { CourseWeek } from "../types";

export const calculus1Week8: CourseWeek = {
  courseSlug: "calculus-1",
  courseName: "Calculus I",
  week: 8,
  title: "Curve Sketching and the Mean Value Theorem",
  intro:
    "Derivatives tell us everything about the shape of a curve. This week uses the first and second derivatives to determine where functions increase, decrease, and curve — leading to a complete portrait of any differentiable function. The Mean Value Theorem anchors the analysis with a powerful geometric guarantee.",
  objectives: [
    "State and apply the Mean Value Theorem.",
    "Use the first derivative to find intervals of increase and decrease.",
    "Classify critical points using the first and second derivative tests.",
    "Use the second derivative to determine concavity and inflection points.",
    "Identify local maxima and minima from the sign chart.",
    "Produce a complete sketch of a function using derivative information.",
  ],
  sections: [
    {
      heading: "1. The Mean Value Theorem",
      body: "If f is continuous on [a, b] and differentiable on (a, b), then there exists at least one c in (a, b) such that:\n\nf'(c) = (f(b) - f(a)) / (b - a)\n\nGeometrically: there is a point where the tangent line is parallel to the secant line from a to b.\n\nInterpretation: if you drive from A to B averaging 60 mph, then at some moment you were traveling exactly 60 mph.",
    },
    {
      heading: "2. Increasing and Decreasing",
      body: "If f'(x) > 0 on an interval, f is increasing there.\nIf f'(x) < 0 on an interval, f is decreasing there.\n\nProcedure:\n1. Find critical points: solve f'(x) = 0 or find where f'(x) is undefined.\n2. Make a sign chart for f'(x).\n3. Read off intervals of increase and decrease.",
    },
    {
      heading: "3. First Derivative Test Example",
      body: "Analyze f(x) = x^3 - 3x.\n\nf'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1).\n\nCritical points: x = -1 and x = 1.\n\nSign chart:\n- x < -1: f'(+) > 0, increasing\n- -1 < x < 1: f'(-) < 0, decreasing\n- x > 1: f'(+) > 0, increasing\n\nLocal max at x = -1: f(-1) = 2.\nLocal min at x = 1: f(1) = -2.",
    },
    {
      heading: "4. Concavity and the Second Derivative",
      body: "If f''(x) > 0 on an interval, f is concave up (cup shape).\nIf f''(x) < 0 on an interval, f is concave down (cap shape).\n\nAn inflection point is where concavity changes — where f'' changes sign.\n\nFor f(x) = x^3 - 3x:\nf''(x) = 6x.\nf''(x) = 0 at x = 0 — inflection point.\nx < 0: concave down. x > 0: concave up.",
    },
    {
      heading: "5. Second Derivative Test",
      body: "At a critical point c where f'(c) = 0:\n- If f''(c) > 0: local minimum (concave up at c).\n- If f''(c) < 0: local maximum (concave down at c).\n- If f''(c) = 0: test inconclusive; use the first derivative test.\n\nFor x = -1: f''(-1) = -6 < 0 → local max. ✓\nFor x = 1: f''(1) = 6 > 0 → local min. ✓",
    },
    {
      heading: "6. Full Curve Sketching Procedure",
      body: "1. Find domain.\n2. Find intercepts (set y=0 for x-intercepts, x=0 for y-intercept).\n3. Find critical points and classify (first or second derivative test).\n4. Determine intervals of increase/decrease.\n5. Find inflection points from f''=0 with sign change.\n6. Determine concavity on each interval.\n7. Identify any asymptotes.\n8. Plot the key points and sketch.",
    },
    {
      heading: "7. Example: Full Sketch of a Cubic",
      body: "Sketch f(x) = x^3 - 6x^2 + 9x.\n\nf'(x) = 3x^2 - 12x + 9 = 3(x-1)(x-3).\nCritical points: x=1, x=3.\n\nf''(x) = 6x - 12.\nf''(1) = -6 < 0 → local max at (1, 4).\nf''(3) = 6 > 0 → local min at (3, 0).\n\nInflection: f''=0 at x=2. Point: (2, 2).\n\nConcave down on (-inf, 2), concave up on (2, inf).",
    },
    {
      heading: "8. Absolute Extrema on a Closed Interval",
      body: "On [a, b], the absolute maximum and minimum occur at either critical points or endpoints.\n\nProcedure:\n1. Find f'(x) = 0 on (a, b).\n2. Evaluate f at all critical points and at a and b.\n3. The largest value is the absolute max; the smallest is the absolute min.\n\nExample:\nFind the absolute extrema of f(x) = x^2 - 4x on [0, 5].\nf'(x) = 2x - 4 = 0 at x = 2.\nf(0) = 0, f(2) = -4, f(5) = 5.\nAbsolute min: -4 at x=2. Absolute max: 5 at x=5.",
    },
    {
      heading: "9. Rolle's Theorem",
      body: "Rolle's Theorem is a special case of the MVT:\nIf f(a) = f(b) = 0 and f is continuous on [a,b] and differentiable on (a,b), then there exists c in (a,b) with f'(c) = 0.\n\nThis guarantees that between any two zeros of a smooth function, there is a horizontal tangent — and hence a turning point.",
    },
    {
      heading: "10. Common Mistakes",
      body: "- Calling f'' = 0 an inflection point without checking that f'' actually changes sign.\n- Confusing local extrema with absolute extrema.\n- Forgetting to check endpoints when finding absolute extrema on a closed interval.\n- Not setting up the sign chart properly and misreading intervals of increase/decrease.",
    },
  ],
  homework: [
    { id: 1, question: "Find all critical points of f(x) = x^2 - 4x + 1.", correctAnswer: "2", hint: "f'(x) = 2x - 4 = 0.", difficulty: "easy" },
    { id: 2, question: "Is x = 2 a local max or min for f(x) = x^2 - 4x + 1?", correctAnswer: "local min", hint: "f''(2) = 2 > 0.", difficulty: "easy" },
    { id: 3, question: "Find all critical points of f(x) = x^3 - 3x + 2.", correctAnswer: "x = -1 and x = 1", hint: "f'(x) = 3x^2 - 3 = 0.", difficulty: "easy" },
    { id: 4, question: "Find the local max value of f(x) = x^3 - 3x + 2.", correctAnswer: "4", hint: "Local max at x = -1: f(-1) = -1 + 3 + 2 = 4.", difficulty: "medium" },
    { id: 5, question: "Where is f(x) = x^4 - 4x^3 increasing?", correctAnswer: "x > 3", hint: "f'(x) = 4x^3 - 12x^2 = 4x^2(x-3). Positive when x > 3.", difficulty: "medium" },
    { id: 6, question: "Find the inflection point of f(x) = x^3.", correctAnswer: "(0, 0)", hint: "f''(x) = 6x. Sign changes at x = 0.", difficulty: "easy" },
    { id: 7, question: "Find the inflection points of f(x) = x^4 - 6x^2.", correctAnswer: "x = -1 and x = 1", hint: "f''(x) = 12x^2 - 12 = 0 at x = ±1.", difficulty: "medium" },
    { id: 8, question: "Find the absolute max of f(x) = x^2 - 2x on [0, 3].", correctAnswer: "3", hint: "Check f(0)=0, f(1)=-1 (critical point), f(3)=3.", difficulty: "medium" },
    { id: 9, question: "Find the absolute min of f(x) = x^2 - 6x + 5 on [0, 5].", correctAnswer: "-4", hint: "Critical point at x=3: f(3)=-4. Compare with endpoints.", difficulty: "medium" },
    { id: 10, question: "Find critical points of f(x) = 3x^4 - 8x^3.", correctAnswer: "x = 0 and x = 2", hint: "f'(x) = 12x^3 - 24x^2 = 12x^2(x-2) = 0.", difficulty: "medium" },
    { id: 11, question: "On what interval is f(x) = x^2 - 4 concave up?", correctAnswer: "all real numbers", hint: "f''(x) = 2 > 0 everywhere.", difficulty: "easy" },
    { id: 12, question: "On what interval is f(x) = -x^2 + 4 concave down?", correctAnswer: "all real numbers", hint: "f''(x) = -2 < 0 everywhere.", difficulty: "easy" },
    { id: 13, question: "Find the x-value where f(x) = x^3 - 6x has a local min.", correctAnswer: "sqrt(2)", hint: "f'(x) = 3x^2 - 6 = 0 at x = sqrt(2). Check second derivative.", difficulty: "medium" },
    { id: 14, question: "State the MVT guarantee for f(x) = x^2 on [1, 3].", correctAnswer: "c = 2", hint: "f'(c) = (f(3)-f(1))/(3-1) = (9-1)/2 = 4. So 2c=4, c=2.", difficulty: "medium" },
    { id: 15, question: "How many critical points does f(x) = x^5 - 5x^4 have?", correctAnswer: "2", hint: "f'(x) = 5x^4 - 20x^3 = 5x^3(x-4). Zeros at x=0 and x=4.", difficulty: "medium" },
    { id: 16, question: "Find the absolute max of f(x) = sin(x) on [0, pi].", correctAnswer: "1", hint: "Max occurs at x = pi/2 where sin(pi/2) = 1.", difficulty: "medium" },
    { id: 17, question: "Where does f(x) = x^3 - 12x have a local maximum?", correctAnswer: "x = -2", hint: "f'(x) = 3x^2 - 12 = 0 at x = ±2. f''(-2) = -12 < 0.", difficulty: "medium" },
    { id: 18, question: "Find all inflection points of f(x) = x^3 - 6x^2 + 9x.", correctAnswer: "x = 2", hint: "f''(x) = 6x - 12 = 0 at x = 2.", difficulty: "medium" },
    { id: 19, question: "Is x=0 a local max, local min, or neither for f(x) = x^3?", correctAnswer: "neither", hint: "f'(0) = 0 but f''(0) = 0. Sign of f' does not change at 0.", difficulty: "medium" },
    { id: 20, question: "Find the global minimum of f(x) = x^2 + 1.", correctAnswer: "1", hint: "f'(x) = 2x = 0 at x=0. f(0) = 1. Concave up everywhere.", difficulty: "easy" },
    { id: 21, question: "What does the MVT guarantee if f is constant on [a,b]?", correctAnswer: "f'(c) = 0 for some c", hint: "Average rate of change is 0, so some instantaneous rate is 0.", difficulty: "easy" },
    { id: 22, question: "Find the local min value of f(x) = x^3 - 3x at x = 1.", correctAnswer: "-2", hint: "f(1) = 1 - 3 = -2.", difficulty: "easy" },
    { id: 23, question: "Find all x where f(x) = x^4 - 2x^2 has inflection points.", correctAnswer: "x = -1/sqrt(3) and x = 1/sqrt(3)", hint: "f''(x) = 12x^2 - 4 = 0 gives x^2 = 1/3.", difficulty: "challenge" },
    { id: 24, question: "For f(x) = x^3 - 9x^2 + 24x on [0, 5], find the absolute max value.", correctAnswer: "20", hint: "Critical points at x=2 and x=4. Evaluate: f(0)=0, f(2)=20, f(4)=16, f(5)=20.", difficulty: "challenge" },
    { id: 25, question: "Does Rolle's Theorem apply to f(x) = |x| on [-1, 1]? Yes or no.", correctAnswer: "no", hint: "f is not differentiable at x=0.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "Find the critical points of f(x) = 2x^3 - 3x^2.", correctAnswer: "x = 0 and x = 1", hint: "f'(x) = 6x^2 - 6x = 6x(x-1).", difficulty: "easy" },
    { id: 2, question: "Find the local max of f(x) = x^3 - 3x^2 + 4.", correctAnswer: "4", hint: "Critical points at x=0 and x=2. f''(0)=-6<0, so x=0 is local max. f(0)=4.", difficulty: "medium" },
    { id: 3, question: "Where is f(x) = x^3 - 12x + 5 increasing?", correctAnswer: "x < -2 or x > 2", hint: "f'(x) = 3x^2 - 12 = 3(x-2)(x+2). Positive outside x = ±2.", difficulty: "medium" },
    { id: 4, question: "Find the inflection point of f(x) = x^3 - 3x.", correctAnswer: "(0, 0)", hint: "f''(x) = 6x = 0 at x=0.", difficulty: "easy" },
    { id: 5, question: "Find the absolute min of f(x) = x^2 - 6x on [0, 6].", correctAnswer: "-9", hint: "Critical point at x=3: f(3)=9-18=-9. Endpoints: f(0)=0, f(6)=0.", difficulty: "medium" },
    { id: 6, question: "Apply MVT to f(x) = x^3 on [0, 2]. Find c.", correctAnswer: "2/sqrt(3)", hint: "f'(c) = (8-0)/2 = 4. 3c^2=4, c=2/sqrt(3).", difficulty: "challenge" },
    { id: 7, question: "Is x=0 a local max or min for f(x) = x^2 + 4x?", correctAnswer: "neither", hint: "f'(x) = 2x + 4. f'(0) = 4 ≠ 0, so x=0 is not a critical point.", difficulty: "medium" },
    { id: 8, question: "Find the interval where f(x) = x^3 + 3x^2 is concave up.", correctAnswer: "x > -1", hint: "f''(x) = 6x + 6. Positive when x > -1.", difficulty: "medium" },
    { id: 9, question: "If f'(c) = 0 and f''(c) > 0, what can you conclude?", correctAnswer: "local minimum", hint: "Positive second derivative at critical point means concave up = local min.", difficulty: "easy" },
    { id: 10, question: "Find the absolute max of f(x) = -x^2 + 4x on [0, 5].", correctAnswer: "4", hint: "f'(x)=-2x+4=0 at x=2. f(2)=4. f(0)=0, f(5)=-5.", difficulty: "medium" },
  ],
};
