import type { CourseWeek } from "../types";

export const algebraWeek12: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 12,
  title: "Algebra Review for Calculus Readiness",
  intro:
    "Calculus is entirely built on algebra. Weak algebraic skills are the most common reason students struggle in Calculus I. This final week reviews the highest-priority algebra skills that appear directly in calculus: function notation, simplifying difference quotients, recognizing special algebraic forms, factoring strategies, understanding domains of composite functions, and working with inequalities. Every topic is tied directly to how it appears in Calc I.",
  objectives: [
    "Evaluate and manipulate function notation fluently, including f(x+h) and composite functions.",
    "Simplify the difference quotient (f(x+h)-f(x))/h completely.",
    "Identify and apply all factoring patterns quickly.",
    "Solve quadratic equations using factoring, the quadratic formula, and completing the square.",
    "Simplify complex rational and radical expressions.",
    "Recognize the connections between algebra skills and their calculus applications.",
    "Demonstrate readiness for Calculus I through mixed review practice.",
  ],
  sections: [
    {
      heading: "1. Why Algebra Mastery is Non-Negotiable in Calculus",
      body:
        "In calculus you will constantly:\n- Evaluate functions at x, x+h, and then simplify the ratio.\n- Factor expressions to cancel common factors from limits.\n- Simplify complex fractions when computing derivative formulas.\n- Solve equations to find critical points and roots.\n- Recognize exponential, radical, and rational forms in derivative rules.\n\nA single algebra error propagates through every step of a calculus problem. Strong algebra means faster, more confident calculus.",
      type: "concept",
    },
    {
      heading: "2. Fluency with Function Notation",
      body:
        "Review: f(a+b) requires substituting (a+b) for x everywhere — it is not f(a) + f(b).\n\nExample: f(x) = x^2 - 3x + 2.\nf(x+h) = (x+h)^2 - 3(x+h) + 2\n= x^2 + 2xh + h^2 - 3x - 3h + 2\n\nf(x+h) - f(x) = 2xh + h^2 - 3h = h(2x + h - 3)\n\n(f(x+h) - f(x))/h = 2x + h - 3\n\nAs h → 0, this approaches 2x - 3, which is the derivative of f(x) = x^2 - 3x + 2.",
      type: "example",
    },
    {
      heading: "3. The Quadratic Formula",
      body:
        "For ax^2 + bx + c = 0:\nx = (-b ± sqrt(b^2 - 4ac)) / (2a)\n\nThe discriminant b^2 - 4ac tells you:\n- Positive → two real solutions.\n- Zero → one repeated real solution.\n- Negative → no real solutions (two complex solutions).\n\nExample: Solve 2x^2 - 3x - 5 = 0.\nDiscriminant: 9 + 40 = 49.\nx = (3 ± 7)/4.\nx = 10/4 = 5/2 or x = -4/4 = -1.",
      type: "example",
    },
    {
      heading: "4. Completing the Square",
      body:
        "Completing the square converts a quadratic to vertex form: a(x-h)^2 + k.\n\nExample: Rewrite x^2 + 6x + 5 in vertex form.\nx^2 + 6x + 9 - 9 + 5 = (x + 3)^2 - 4.\n\nVertex: (-3, -4).\n\nIn calculus, completing the square appears in integration of rational functions. Practice it now.\n\nExample 2: Solve x^2 - 4x - 3 = 0 by completing the square.\nx^2 - 4x + 4 = 7.\n(x - 2)^2 = 7.\nx = 2 ± sqrt(7).",
      type: "example",
    },
    {
      heading: "5. Factoring Rapid Review",
      body:
        "Every pattern at a glance:\n\nGCF: 6x^3 - 9x^2 = 3x^2(2x - 3)\nDiff of squares: x^2 - 16 = (x+4)(x-4)\nPerf sq trinomial: x^2 + 8x + 16 = (x+4)^2\nTrinomial: x^2 + 5x + 6 = (x+2)(x+3)\nAC method: 6x^2 + 7x + 2 = (3x+2)(2x+1)\nDiff of cubes: x^3-8 = (x-2)(x^2+2x+4)\nSum of cubes: x^3+27 = (x+3)(x^2-3x+9)\nGrouping: x^3+x^2+x+1 = (x^2+1)(x+1)\n\nSpeed matters: in Calc I you must factor quickly without stopping to remember patterns.",
      type: "summary",
    },
    {
      heading: "6. Simplifying Complex Fractions (Calculus Preview)",
      body:
        "In calculus, evaluating limits often requires simplifying complex fractions.\n\nExample: Simplify (1/(x+h) - 1/x) / h.\n\nNumerator: (x - (x+h))/(x(x+h)) = -h/(x(x+h)).\n\nDivide by h: -h/(x(x+h)) * 1/h = -1/(x(x+h)).\n\nAs h → 0, this approaches -1/x^2, which is the derivative of 1/x.\n\nPractice these compound rational expressions until they are routine.",
      type: "example",
    },
    {
      heading: "7. Domain Review: Composite and Rational Functions",
      body:
        "For f composed with g (f(g(x))):\n1. Find the domain of g (inner function).\n2. Find the values in the domain of g that make g(x) fall in the domain of f.\n\nExample: Let f(x) = 1/x and g(x) = sqrt(x - 4).\nf(g(x)) = 1/sqrt(x - 4).\nDomain: need x - 4 > 0 (strict because sqrt is in denominator). x > 4.\nDomain: (4, inf).",
      type: "example",
    },
    {
      heading: "8. Inequalities and Calculus Sign Charts",
      body:
        "In calculus you will determine where a function is positive or negative using sign charts.\n\nExample: Where is (x - 2)/(x + 3) > 0?\n\nCritical values: x = 2 (numerator = 0) and x = -3 (denominator = 0).\n\nSign chart:\nx < -3: both negative → positive.\n-3 < x < 2: negative/positive → negative.\nx > 2: both positive → positive.\n\nSolution: (-inf, -3) U (2, inf).\n\nThis exact technique is used in the first/second derivative tests.",
      type: "example",
    },
    {
      heading: "9. Absolute Value in Calculus Contexts",
      body:
        "Absolute value functions often appear in calculus definitions.\n\nThe precise definition of a limit uses |f(x) - L| < epsilon.\n\nFor graphing purposes:\n|x - a| = distance from x to a on the number line.\n\nSolving |x - 2| < 3:\n-3 < x - 2 < 3 → -1 < x < 5.\n\nThe derivative of |x| is 1 for x > 0 and -1 for x < 0. Understanding absolute value is prerequisite for this.",
      type: "example",
    },
    {
      heading: "10. Exponentials and Logs in Calculus",
      body:
        "Key calculus facts that require algebra mastery:\n\nd/dx [e^x] = e^x (the only function that is its own derivative)\nd/dx [ln(x)] = 1/x\n\nSolving e^x = 5: x = ln(5).\nSolving ln(x) = 4: x = e^4.\n\nExpanding e^(x+h) = e^x * e^h is an algebraic step used in proving the derivative of e^x.\n\nFamiliarizating yourself with ln and e^x as inverse functions prevents confusion in Calc I.",
      type: "example",
    },
    {
      heading: "11. Mixed Problem Strategy",
      body:
        "When encountering a complex problem:\n1. Identify the expression type (polynomial, rational, radical, exponential, logarithmic).\n2. Choose the appropriate simplification strategy.\n3. Simplify step by step, showing work.\n4. Check by substituting a value or by reversing the operation.\n\nCommon Calc I first-day algebraic demands:\n- Factor and cancel in limits.\n- Expand (x+h)^n for small n.\n- Simplify difference quotients for polynomial, rational, and radical functions.\n- Solve equations arising from setting derivatives equal to zero.",
      type: "concept",
    },
    {
      heading: "12. What Comes Next: A Preview of Calculus I",
      body:
        "Calculus I begins where this course ends.\n\nThe derivative answers: how fast is something changing at this instant?\nExample: f(x) = x^2. The derivative f'(x) = 2x tells us the slope at any point.\n\nThe integral answers: how much total has accumulated?\nExample: If velocity is 3t^2 mph, total distance in [0, 4] seconds is 4^3 - 0^3 = 64 miles.\n\nEvery computation in these examples relies on algebra you learned this semester. The better your algebra, the more you can focus on new calculus ideas rather than struggling with notation and simplification.",
      type: "summary",
    },
  ],
  homework: [
    { id: 1, question: "Let f(x) = 2x^2 + 1. Find f(x+h).", correctAnswer: "2x^2 + 4xh + 2h^2 + 1", hint: "Expand (x+h)^2 = x^2 + 2xh + h^2.", difficulty: "medium" },
    { id: 2, question: "Let f(x) = 2x^2 + 1. Find (f(x+h) - f(x))/h and simplify.", correctAnswer: "4x + 2h", hint: "f(x+h)-f(x) = 4xh + 2h^2. Factor h and cancel.", difficulty: "medium" },
    { id: 3, question: "Let f(x) = 3x - 5. Find (f(x+h) - f(x))/h.", correctAnswer: "3", hint: "f(x+h) = 3x+3h-5. Subtract f(x): 3h. Divide by h: 3.", difficulty: "medium" },
    { id: 4, question: "Solve by factoring: x^2 - 11x + 28 = 0", correctAnswer: "x = 4 or x = 7", hint: "Factor: (x-4)(x-7) = 0.", difficulty: "easy" },
    { id: 5, question: "Solve using the quadratic formula: x^2 - 4x - 1 = 0", correctAnswer: "x = 2 ± sqrt(5)", hint: "a=1,b=-4,c=-1. Discriminant = 16+4=20.", difficulty: "medium" },
    { id: 6, question: "Complete the square: x^2 - 8x + 10. Write in vertex form.", correctAnswer: "(x - 4)^2 - 6", hint: "x^2-8x+16-16+10 = (x-4)^2 - 6.", difficulty: "medium" },
    { id: 7, question: "Solve: x^2 + 2x = 8 by completing the square.", correctAnswer: "x = 2 or x = -4", hint: "x^2+2x+1=9. (x+1)^2=9. x+1=±3.", difficulty: "medium" },
    { id: 8, question: "Factor completely: x^4 - 16", correctAnswer: "(x^2+4)(x+2)(x-2)", hint: "Diff of squares twice: (x^2+4)(x^2-4) = (x^2+4)(x+2)(x-2).", difficulty: "medium" },
    { id: 9, question: "Simplify: (f(x+h)-f(x))/h for f(x) = x^3, factor and cancel h.", correctAnswer: "3x^2 + 3xh + h^2", hint: "(x+h)^3 = x^3+3x^2h+3xh^2+h^3. Subtract x^3: factor h, cancel.", difficulty: "challenge" },
    { id: 10, question: "Simplify the complex fraction: (1/(x+h)^2 - 1/x^2) / h", correctAnswer: "(-2x - h) / (x^2(x+h)^2)", hint: "Combine fractions in numerator: (x^2-(x+h)^2)/(x^2(x+h)^2h). Expand and simplify.", difficulty: "challenge" },
    { id: 11, question: "Find the domain of f(g(x)) where f(x) = sqrt(x) and g(x) = x - 5.", correctAnswer: "[5, infinity)", hint: "Need g(x) >= 0: x - 5 >= 0.", difficulty: "medium" },
    { id: 12, question: "Find the domain of f(g(x)) where f(x) = 1/(x-2) and g(x) = sqrt(x).", correctAnswer: "[0, 4) U (4, infinity)", hint: "Need x >= 0 (for sqrt) and sqrt(x) ≠ 2 (so x ≠ 4).", difficulty: "challenge" },
    { id: 13, question: "Where is (x + 1)/(x - 3) > 0? Write in interval notation.", correctAnswer: "(-infinity, -1) U (3, infinity)", hint: "Critical values at x=-1 and x=3. Test each interval.", difficulty: "medium" },
    { id: 14, question: "Where is x^2 - 5x + 6 > 0? Write in interval notation.", correctAnswer: "(-infinity, 2) U (3, infinity)", hint: "Factor: (x-2)(x-3). Positive outside the roots.", difficulty: "medium" },
    { id: 15, question: "Solve |2x - 5| <= 7 and write in interval notation.", correctAnswer: "[-1, 6]", hint: "-7 <= 2x-5 <= 7. Add 5: -2 <= 2x <= 12.", difficulty: "medium" },
    { id: 16, question: "Solve e^(2x) - 5e^x + 6 = 0 by substituting u = e^x.", correctAnswer: "x = ln(2) or x = ln(3)", hint: "Substitute u: u^2-5u+6=0. (u-2)(u-3)=0. Then e^x=2 or e^x=3.", difficulty: "challenge" },
    { id: 17, question: "Simplify: (sqrt(x+h) - sqrt(x))/h by rationalizing the numerator.", correctAnswer: "1/(sqrt(x+h) + sqrt(x))", hint: "Multiply by (sqrt(x+h)+sqrt(x))/(sqrt(x+h)+sqrt(x)). Numerator: h. Cancel h.", difficulty: "challenge" },
    { id: 18, question: "Factor: x^6 - 64", correctAnswer: "(x^2-4)(x^4+4x^2+16) = (x+2)(x-2)(x^4+4x^2+16)", hint: "First diff of cubes with a=x^2, b=4. Then diff of squares on x^2-4.", difficulty: "challenge" },
    { id: 19, question: "Evaluate f(f(2)) for f(x) = 3x - 1.", correctAnswer: "14", hint: "f(2)=5. f(5)=14.", difficulty: "easy" },
    { id: 20, question: "Solve: 3(x+2)^2 - 27 = 0", correctAnswer: "x = 1 or x = -5", hint: "(x+2)^2=9. x+2=±3.", difficulty: "medium" },
    { id: 21, question: "Simplify: (x^2 - 4)/(x^2 - 4x + 4)", correctAnswer: "(x+2)/(x-2)", hint: "Num: (x+2)(x-2). Den: (x-2)^2. Cancel one (x-2).", difficulty: "medium" },
    { id: 22, question: "Solve: log_2(x^2 - 2x) = 3", correctAnswer: "x = 4 or x = -2", hint: "x^2-2x = 8. x^2-2x-8=0. Factor.", difficulty: "medium" },
    { id: 23, question: "Find the x-intercepts of f(x) = 2x^2 - 7x - 15.", correctAnswer: "x = 5 or x = -3/2", hint: "Set = 0: (2x+3)(x-5)=0.", difficulty: "medium" },
    { id: 24, question: "Rationalize the numerator: (sqrt(x) - 3)/(x - 9)", correctAnswer: "1/(sqrt(x) + 3)", hint: "Multiply by (sqrt(x)+3)/(sqrt(x)+3). Numerator: x-9. Cancel (x-9).", difficulty: "challenge" },
    { id: 25, question: "Given f(x) = x/(x-1), find and simplify f(f(x)).", correctAnswer: "x", hint: "f(f(x)) = f(x/(x-1)) = (x/(x-1)) / (x/(x-1) - 1). Simplify the denominator.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Let f(x) = x^2 - 4. Find (f(x+h)-f(x))/h and simplify.", correctAnswer: "2x + h", hint: "f(x+h) = x^2+2xh+h^2-4. Subtract f(x): 2xh+h^2. Divide by h.", difficulty: "medium" },
    { id: 2, question: "Solve using quadratic formula: 2x^2 + 3x - 5 = 0", correctAnswer: "x = 1 or x = -5/2", hint: "Discriminant = 9+40=49. x=(-3±7)/4.", difficulty: "medium" },
    { id: 3, question: "Complete the square: x^2 + 10x + 21. Write in vertex form.", correctAnswer: "(x + 5)^2 - 4", hint: "x^2+10x+25-25+21=(x+5)^2-4.", difficulty: "medium" },
    { id: 4, question: "Factor completely: 4x^3 - 16x", correctAnswer: "4x(x+2)(x-2)", hint: "GCF=4x, then diff of squares.", difficulty: "medium" },
    { id: 5, question: "Where is (x-1)/(x+2) <= 0? Write in interval notation.", correctAnswer: "(-2, 1]", hint: "Critical values -2 and 1. Sign chart: negative on (-2,1), closed at 1 (numerator=0).", difficulty: "challenge" },
    { id: 6, question: "Simplify: (1/(x+h) - 1/x)/h", correctAnswer: "-1/(x(x+h))", hint: "Combine fraction in numerator: -h/(x(x+h)). Divide by h: cancel h.", difficulty: "challenge" },
    { id: 7, question: "Simplify (sqrt(x+h) - sqrt(x))/h by rationalizing. Hint: multiply by conjugate.", correctAnswer: "1/(sqrt(x+h) + sqrt(x))", hint: "After rationalizing: h/((sqrt(x+h)+sqrt(x))h). Cancel h.", difficulty: "challenge" },
    { id: 8, question: "Solve: 4^x = 8", correctAnswer: "3/2", hint: "Write 4=2^2, 8=2^3: 2^(2x)=2^3, so 2x=3.", difficulty: "medium" },
    { id: 9, question: "Find the domain of (f composed with g)(x) where f(x)=1/sqrt(x) and g(x)=x-4.", correctAnswer: "(4, infinity)", hint: "Need x-4 > 0.", difficulty: "medium" },
    { id: 10, question: "Given f(x) = x+2 and g(x) = x^2-1, find f(g(x)) and state its domain.", correctAnswer: "x^2 + 1, all real numbers", hint: "f(g(x)) = (x^2-1)+2 = x^2+1. No restrictions.", difficulty: "medium" },
  ],
};
