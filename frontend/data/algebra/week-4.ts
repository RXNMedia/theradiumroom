import type { CourseWeek } from "../types";

export const algebraWeek4: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 4,
  title: "Functions and Function Notation",
  intro:
    "Functions are the central organizing idea of all of mathematics beyond arithmetic. This week you learn what makes a relation a function, how to use and interpret function notation f(x), how to determine the domain and range of a function, and how to identify function behavior from graphs and tables. This vocabulary and notation will appear in every math course you take from here forward.",
  objectives: [
    "Define a function and explain the vertical line test.",
    "Use function notation f(x) to evaluate and interpret functions.",
    "Find the domain and range of functions expressed as equations, graphs, or tables.",
    "Identify when a function is increasing, decreasing, or constant on an interval.",
    "Evaluate and simplify the difference quotient (f(x+h) - f(x))/h.",
    "Compose two functions and find the domain of a composition.",
    "Determine whether a function is one-to-one and find basic inverse functions.",
  ],
  sections: [
    {
      heading: "1. Relations vs. Functions",
      body:
        "A relation is any set of ordered pairs (x, y).\n\nA function is a special relation where each input (x-value) produces exactly ONE output (y-value).\n\nNon-function example: {(1,2), (1,3)} — the input 1 gives two outputs.\nFunction example: {(1,2), (2,3), (3,4)} — each input gives exactly one output.\n\nThe vertical line test for graphs: if any vertical line crosses a graph more than once, the graph is NOT a function.",
      type: "concept",
    },
    {
      heading: "2. Function Notation",
      body:
        "We write f(x) to mean: 'the output of function f when the input is x.'\n\nf(x) is read 'f of x' — it does NOT mean f times x.\n\nExample: Let f(x) = 3x^2 - 2x + 1.\nf(0) = 3(0)^2 - 2(0) + 1 = 1\nf(2) = 3(4) - 4 + 1 = 9\nf(-1) = 3(1) - 2(-1) + 1 = 3 + 2 + 1 = 6\n\nYou can substitute any expression, not just numbers:\nf(a + 1) = 3(a+1)^2 - 2(a+1) + 1",
      type: "example",
    },
    {
      heading: "3. Domain and Range",
      body:
        "The domain is the set of all valid inputs (x-values).\nThe range is the set of all resulting outputs (y-values).\n\nFor most functions in algebra, the domain is all real numbers EXCEPT:\n- Values that cause division by zero.\n- Values that make a square root of a negative number.\n\nExample 1: f(x) = 1/(x - 3)\nDomain: x cannot equal 3. In interval notation: (-inf, 3) U (3, inf).\n\nExample 2: f(x) = sqrt(x + 5)\nDomain: x + 5 >= 0, so x >= -5. Interval: [-5, inf).",
      type: "example",
    },
    {
      heading: "4. Domain Restrictions: Practice",
      body:
        "Example 3: f(x) = sqrt(2x - 6)\nRequire: 2x - 6 >= 0 → 2x >= 6 → x >= 3.\nDomain: [3, inf).\n\nExample 4: g(x) = 1/sqrt(x + 4)\nRequire: x + 4 > 0 (need x+4 positive, not just non-negative, because it is in the denominator).\nx > -4. Domain: (-4, inf).\n\nExample 5: h(x) = (x + 2)/((x - 1)(x + 3))\nDomain excludes x = 1 and x = -3.\nInterval: (-inf, -3) U (-3, 1) U (1, inf).",
      type: "example",
    },
    {
      heading: "5. Reading Range from Graphs",
      body:
        "To find the range from a graph:\n1. Look at all y-values that appear on the graph.\n2. Think vertically — scan from bottom to top.\n\nA parabola opening upward y = x^2:\n- Domain: all real numbers, (-inf, inf).\n- Range: y >= 0, i.e., [0, inf).\n\nA horizontal line y = 4:\n- Domain: all real numbers.\n- Range: {4} (just one value).\n\nThe square root function y = sqrt(x):\n- Domain: [0, inf).\n- Range: [0, inf).",
      type: "concept",
    },
    {
      heading: "6. Increasing, Decreasing, Constant",
      body:
        "A function is increasing on an interval if f(a) < f(b) whenever a < b in that interval.\nA function is decreasing if f(a) > f(b) whenever a < b.\nA function is constant if f(a) = f(b) for all a, b in that interval.\n\nFor f(x) = x^2:\n- Decreasing on (-inf, 0)\n- Increasing on (0, inf)\n- Minimum at x = 0\n\nNote: We describe increasing/decreasing using x-values (the domain interval), not y-values.",
      type: "concept",
    },
    {
      heading: "7. The Difference Quotient",
      body:
        "The difference quotient (f(x+h) - f(x))/h is the foundation of the derivative.\n\nExample: Find the difference quotient for f(x) = 2x^2 + 3.\n\nStep 1: Find f(x + h).\nf(x + h) = 2(x + h)^2 + 3 = 2(x^2 + 2xh + h^2) + 3 = 2x^2 + 4xh + 2h^2 + 3\n\nStep 2: Subtract f(x).\nf(x+h) - f(x) = 2x^2 + 4xh + 2h^2 + 3 - (2x^2 + 3) = 4xh + 2h^2\n\nStep 3: Divide by h.\n(4xh + 2h^2)/h = 4x + 2h\n\nAs h approaches 0, the difference quotient approaches 4x — the derivative!",
      type: "example",
    },
    {
      heading: "8. Function Composition",
      body:
        "The composition (f ∘ g)(x) = f(g(x)) means: apply g first, then apply f to the result.\n\nExample: Let f(x) = x^2 + 1 and g(x) = 3x - 2.\n\nf(g(x)) = f(3x - 2) = (3x - 2)^2 + 1 = 9x^2 - 12x + 4 + 1 = 9x^2 - 12x + 5\n\ng(f(x)) = g(x^2 + 1) = 3(x^2 + 1) - 2 = 3x^2 + 3 - 2 = 3x^2 + 1\n\nNote: f(g(x)) is NOT the same as g(f(x)) in general.",
      type: "example",
    },
    {
      heading: "9. One-to-One Functions and Inverses",
      body:
        "A function is one-to-one (1-1) if each y-value is produced by at most one x-value.\n\nHorizontal line test: if any horizontal line crosses the graph more than once, the function is NOT one-to-one.\n\nInverse function f^(-1) reverses the roles of x and y.\n\nTo find the inverse:\n1. Replace f(x) with y.\n2. Swap x and y.\n3. Solve for y.\n4. Replace y with f^(-1)(x).\n\nExample: f(x) = 3x + 2.\ny = 3x + 2 → x = 3y + 2 → x - 2 = 3y → y = (x - 2)/3.\nSo f^(-1)(x) = (x - 2)/3.",
      type: "example",
    },
    {
      heading: "10. Evaluating from Tables and Graphs",
      body:
        "From a table: f(3) = the y-value in the row where x = 3.\n\nFrom a graph: f(3) = the y-coordinate at x = 3.\n\nExample from a table:\nx | f(x)\n0 | 4\n1 | 7\n2 | 10\n3 | 13\n\nf(2) = 10. What x gives f(x) = 7? Answer: x = 1.\n\nThis kind of reading is critical in real-world function problems where no formula is given.",
      type: "example",
    },
    {
      heading: "11. Piecewise Functions",
      body:
        "A piecewise function uses different formulas on different parts of the domain.\n\nExample: f(x) = { x + 2 if x < 0; x^2 if x >= 0 }\n\nf(-3) = -3 + 2 = -1 (use first piece since -3 < 0)\nf(0) = 0^2 = 0 (use second piece since 0 >= 0)\nf(4) = 4^2 = 16\n\nPiecewise functions appear frequently in real applications: tax brackets, shipping rates, phone plans.",
      type: "example",
    },
    {
      heading: "12. Common Mistakes",
      body:
        "- Writing f(x + 2) = f(x) + f(2). This is almost always wrong.\n- Confusing domain restrictions: for sqrt(x - 5), require x - 5 >= 0, not x >= 0.\n- Confusing f^(-1)(x) with 1/f(x). The inverse is not the reciprocal.\n- For composition: f(g(x)) means apply g FIRST. The notation can be misleading.\n- Vertical line test answers 'is this a function?' Horizontal line test answers 'is this one-to-one?'",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Is {(1,2), (3,4), (5,6)} a function? Why?", correctAnswer: "yes", hint: "Each input maps to exactly one output.", difficulty: "easy" },
    { id: 2, question: "Is {(2,3), (2,5), (4,7)} a function? Why?", correctAnswer: "no", hint: "The input 2 maps to two different outputs.", difficulty: "easy" },
    { id: 3, question: "Let f(x) = 4x - 5. Find f(3).", correctAnswer: "7", hint: "f(3) = 4(3) - 5 = 12 - 5.", difficulty: "easy" },
    { id: 4, question: "Let f(x) = x^2 + 2x. Find f(-3).", correctAnswer: "3", hint: "f(-3) = 9 + 2(-3) = 9 - 6.", difficulty: "easy" },
    { id: 5, question: "Let f(x) = 3x - 1. Find f(a + 2).", correctAnswer: "3a + 5", hint: "Substitute x = a + 2: 3(a+2) - 1 = 3a + 6 - 1.", difficulty: "medium" },
    { id: 6, question: "Find the domain of f(x) = 1/(x + 7). Write in interval notation.", correctAnswer: "(-infinity, -7) U (-7, infinity)", hint: "Exclude x = -7 (division by zero).", difficulty: "easy" },
    { id: 7, question: "Find the domain of f(x) = sqrt(x - 9). Write in interval notation.", correctAnswer: "[9, infinity)", hint: "Require x - 9 >= 0.", difficulty: "easy" },
    { id: 8, question: "Find the domain of f(x) = sqrt(3 - x). Write in interval notation.", correctAnswer: "(-infinity, 3]", hint: "Require 3 - x >= 0, so x <= 3.", difficulty: "medium" },
    { id: 9, question: "Find the domain of f(x) = 1/sqrt(x - 4). Write in interval notation.", correctAnswer: "(4, infinity)", hint: "Need x - 4 > 0 (denominator cannot be zero).", difficulty: "medium" },
    { id: 10, question: "Find the domain of g(x) = (x - 1)/((x + 2)(x - 5)). Write in interval notation.", correctAnswer: "(-infinity, -2) U (-2, 5) U (5, infinity)", hint: "Exclude x = -2 and x = 5.", difficulty: "medium" },
    { id: 11, question: "Let f(x) = x^2 - 3. Find the difference quotient (f(x+h) - f(x))/h.", correctAnswer: "2x + h", hint: "f(x+h) = (x+h)^2 - 3 = x^2+2xh+h^2-3. Subtract f(x): 2xh+h^2. Divide by h.", difficulty: "challenge" },
    { id: 12, question: "Let f(x) = 2x + 5 and g(x) = x - 3. Find f(g(x)).", correctAnswer: "2x - 1", hint: "f(g(x)) = 2(x-3) + 5 = 2x - 6 + 5.", difficulty: "medium" },
    { id: 13, question: "Let f(x) = x^2 and g(x) = x + 1. Find g(f(x)).", correctAnswer: "x^2 + 1", hint: "g(f(x)) = f(x) + 1 = x^2 + 1.", difficulty: "medium" },
    { id: 14, question: "Let f(x) = x^2 and g(x) = x + 1. Find f(g(2)).", correctAnswer: "9", hint: "g(2) = 3. Then f(3) = 9.", difficulty: "medium" },
    { id: 15, question: "Find the inverse of f(x) = 5x - 3.", correctAnswer: "(x + 3)/5", hint: "Swap x and y: x = 5y - 3. Solve for y.", difficulty: "medium" },
    { id: 16, question: "Find the inverse of f(x) = (x + 4)/2.", correctAnswer: "2x - 4", hint: "Swap: x = (y+4)/2. Multiply by 2: 2x = y+4. Solve for y.", difficulty: "medium" },
    { id: 17, question: "Is f(x) = x^3 one-to-one? (Yes or No)", correctAnswer: "yes", hint: "The horizontal line test passes: each y-value occurs only once.", difficulty: "easy" },
    { id: 18, question: "Is f(x) = x^2 one-to-one on all real numbers? (Yes or No)", correctAnswer: "no", hint: "f(2) = f(-2) = 4. Same output from two inputs.", difficulty: "easy" },
    { id: 19, question: "Evaluate f(x) = { 2x if x <= 1; x^2 + 1 if x > 1 } at x = 1.", correctAnswer: "2", hint: "x = 1 satisfies x <= 1, so use 2(1) = 2.", difficulty: "medium" },
    { id: 20, question: "Evaluate f(x) = { 2x if x <= 1; x^2 + 1 if x > 1 } at x = 3.", correctAnswer: "10", hint: "x = 3 > 1, so use 3^2 + 1 = 10.", difficulty: "medium" },
    { id: 21, question: "Let f(x) = x^2 - 4. What are the x-values where f(x) = 0?", correctAnswer: "x = 2 or x = -2", hint: "Set x^2 - 4 = 0. Then x^2 = 4.", difficulty: "easy" },
    { id: 22, question: "Find the range of f(x) = x^2 + 3 (for all real x). Write in interval notation.", correctAnswer: "[3, infinity)", hint: "The minimum of x^2 is 0, so the minimum of x^2 + 3 is 3.", difficulty: "medium" },
    { id: 23, question: "Let f(x) = sqrt(x). Find f(f(x)) and simplify.", correctAnswer: "x^(1/4)", hint: "f(f(x)) = sqrt(sqrt(x)) = x^(1/4).", difficulty: "challenge" },
    { id: 24, question: "Find the domain of h(x) = sqrt(x^2 - 4). Write in interval notation.", correctAnswer: "(-infinity, -2] U [2, infinity)", hint: "Need x^2 - 4 >= 0, so x^2 >= 4, meaning |x| >= 2.", difficulty: "challenge" },
    { id: 25, question: "Let f(x) = 3x + 1. Find f^(-1)(f(5)).", correctAnswer: "5", hint: "Inverse undoes the function. f^(-1)(f(x)) = x for all x.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "Let f(x) = 5x - 7. Find f(4).", correctAnswer: "13", hint: "5(4) - 7 = 20 - 7.", difficulty: "easy" },
    { id: 2, question: "Find the domain of f(x) = 1/(x - 5). Write in interval notation.", correctAnswer: "(-infinity, 5) U (5, infinity)", hint: "Exclude x = 5.", difficulty: "easy" },
    { id: 3, question: "Find the domain of f(x) = sqrt(2x + 8). Write in interval notation.", correctAnswer: "[-4, infinity)", hint: "2x + 8 >= 0 means x >= -4.", difficulty: "medium" },
    { id: 4, question: "Let f(x) = 2x - 3 and g(x) = x^2. Find f(g(x)).", correctAnswer: "2x^2 - 3", hint: "f(g(x)) = 2(x^2) - 3.", difficulty: "medium" },
    { id: 5, question: "Let f(x) = x + 4. Find the inverse f^(-1)(x).", correctAnswer: "x - 4", hint: "Swap x and y: x = y + 4. Solve: y = x - 4.", difficulty: "easy" },
    { id: 6, question: "Let f(x) = x^2 + 1. Find f(-3) - f(1).", correctAnswer: "8", hint: "f(-3) = 10, f(1) = 2. Then 10 - 2 = 8.", difficulty: "medium" },
    { id: 7, question: "Find the difference quotient (f(x+h) - f(x))/h for f(x) = 3x - 2.", correctAnswer: "3", hint: "f(x+h) = 3(x+h) - 2 = 3x + 3h - 2. Subtract f(x): 3h. Divide by h: 3.", difficulty: "medium" },
    { id: 8, question: "Is f(x) = x^2 - 9 one-to-one? (Yes or No)", correctAnswer: "no", hint: "f(3) = f(-3) = 0. Horizontal line test fails.", difficulty: "easy" },
    { id: 9, question: "Find the range of f(x) = |x| + 2. Write in interval notation.", correctAnswer: "[2, infinity)", hint: "|x| >= 0 always, so f(x) >= 2.", difficulty: "medium" },
    { id: 10, question: "Let f(x) = 4x + 3. Find f^(-1)(x) and verify that f^(-1)(f(2)) = 2.", correctAnswer: "(x - 3)/4", hint: "Inverse: (x-3)/4. Check: f(2)=11, then (11-3)/4 = 2.", difficulty: "challenge" },
  ],
};
