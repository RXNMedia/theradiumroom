import type { CourseWeek } from "../types";

export const precalculusWeek1: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 1,
  title: "Functions and Their Graphs",
  intro:
    "Functions are the core language of calculus. This week you learn what a function is, how to read function notation, how to find domain and range, and how to recognize and graph the toolkit functions that appear throughout all of mathematics. A solid grip on functions here will accelerate every week that follows.",
  objectives: [
    "Define a function and explain the vertical line test.",
    "Use function notation f(x) to evaluate and interpret functions.",
    "Find the domain and range of a function from an equation or graph.",
    "Identify and graph the six toolkit functions: linear, quadratic, cubic, absolute value, square root, reciprocal.",
    "Apply vertical and horizontal shifts and reflections to transform graphs.",
    "Determine whether a function is even, odd, or neither.",
    "Find and interpret the average rate of change of a function on an interval.",
  ],
  sections: [
    {
      heading: "1. What Is a Function?",
      body:
        "A function is a rule that assigns exactly one output to each input.\n\nThe input variable is usually called x (the independent variable).\nThe output variable is usually called y or f(x) (the dependent variable).\n\nThe vertical line test: if any vertical line crosses a graph more than once, the graph does not represent a function.\n\nExample: y = x^2 is a function. A circle x^2 + y^2 = 25 is NOT a function (a vertical line through x = 3 hits two points: y = 4 and y = -4).",
      type: "concept",
    },
    {
      heading: "2. Function Notation",
      body:
        "f(x) is read 'f of x'. It means the output of function f when the input is x.\n\nExample 1: If f(x) = 3x - 1, find f(4).\nf(4) = 3(4) - 1 = 12 - 1 = 11\n\nExample 2: If f(x) = x^2 + 2x, find f(-3).\nf(-3) = (-3)^2 + 2(-3) = 9 - 6 = 3\n\nExample 3: Find f(a + 1) for f(x) = 2x - 5.\nf(a + 1) = 2(a + 1) - 5 = 2a + 2 - 5 = 2a - 3\n\nNote: f(x) is NOT f times x. It is a name for the output.",
      type: "example",
    },
    {
      heading: "3. Domain and Range",
      body:
        "The domain is the set of all valid inputs (x-values).\nThe range is the set of all possible outputs (y-values).\n\nFinding domain algebraically — watch for:\n1. Division by zero: exclude values that make the denominator zero.\n2. Even roots of negatives: exclude values that make the radicand negative.\n\nExample 1: f(x) = 1/(x - 3). Domain: x cannot equal 3. Domain: all reals except 3.\n\nExample 2: g(x) = sqrt(2x - 6). Need 2x - 6 >= 0, so x >= 3. Domain: [3, infinity).\n\nExample 3: h(x) = x^2 - 4. No restrictions. Domain: all real numbers. Range: [-4, infinity).",
      type: "example",
    },
    {
      heading: "4. Toolkit Functions",
      body:
        "These six functions appear everywhere in mathematics:\n\n1. Linear: f(x) = x. Straight line through origin, slope 1.\n2. Quadratic: f(x) = x^2. U-shaped parabola, vertex at origin.\n3. Cubic: f(x) = x^3. S-shaped curve through origin.\n4. Absolute Value: f(x) = |x|. V-shape, vertex at origin.\n5. Square Root: f(x) = sqrt(x). Domain [0, inf), starts at origin, curves right.\n6. Reciprocal: f(x) = 1/x. Two branches, undefined at x = 0, asymptotes at x = 0 and y = 0.\n\nKnow these shapes cold. Every transformation in precalculus is built on these six.",
      type: "concept",
    },
    {
      heading: "5. Vertical and Horizontal Shifts",
      body:
        "Starting from a base function f(x):\n\nVertical shifts:\n- f(x) + k shifts the graph UP k units.\n- f(x) - k shifts the graph DOWN k units.\n\nHorizontal shifts (counterintuitive — the sign flips):\n- f(x - h) shifts the graph RIGHT h units.\n- f(x + h) shifts the graph LEFT h units.\n\nExample 1: g(x) = x^2 + 3 is the parabola shifted up 3.\nExample 2: g(x) = (x - 2)^2 is the parabola shifted right 2.\nExample 3: g(x) = (x + 1)^2 - 4 is the parabola shifted left 1 and down 4. Vertex at (-1, -4).",
      type: "example",
    },
    {
      heading: "6. Reflections and Vertical Stretches",
      body:
        "Reflections:\n- -f(x): reflect across the x-axis (flip upside down).\n- f(-x): reflect across the y-axis (flip left-right).\n\nVertical stretches/compressions:\n- a*f(x) with |a| > 1: stretch away from x-axis.\n- a*f(x) with 0 < |a| < 1: compress toward x-axis.\n\nExample 1: g(x) = -x^2. Parabola opens downward.\nExample 2: g(x) = 2*sqrt(x). Square root graph stretched vertically by factor 2.\nExample 3: g(x) = -|x - 3| + 2. Absolute value reflected (opens down), shifted right 3 and up 2. Vertex at (3, 2).",
      type: "example",
    },
    {
      heading: "7. Even and Odd Functions",
      body:
        "A function is even if f(-x) = f(x) for all x. Even functions are symmetric about the y-axis.\nExamples: f(x) = x^2, f(x) = |x|, f(x) = x^4 - 3x^2.\n\nA function is odd if f(-x) = -f(x) for all x. Odd functions are symmetric about the origin.\nExamples: f(x) = x, f(x) = x^3, f(x) = 1/x.\n\nTest algebraically:\n1. Find f(-x).\n2. If f(-x) = f(x): even.\n3. If f(-x) = -f(x): odd.\n4. Otherwise: neither.\n\nExample: f(x) = x^3 - x.\nf(-x) = (-x)^3 - (-x) = -x^3 + x = -(x^3 - x) = -f(x). ODD.",
      type: "example",
    },
    {
      heading: "8. Average Rate of Change",
      body:
        "The average rate of change of f on [a, b] is:\nARC = (f(b) - f(a)) / (b - a)\n\nThis is the slope of the secant line connecting (a, f(a)) to (b, f(b)).\n\nExample: Find the average rate of change of f(x) = x^2 on [1, 4].\nf(1) = 1, f(4) = 16.\nARC = (16 - 1)/(4 - 1) = 15/3 = 5.\n\nThis means on average, f increases 5 units for each 1 unit increase in x on [1, 4].\n\nIn calculus, we will let b approach a, shrinking the interval to a single point. That limit is the derivative.",
      type: "concept",
    },
    {
      heading: "9. Piecewise Functions",
      body:
        "A piecewise function uses different formulas on different parts of its domain.\n\nExample:\nf(x) = { x + 2 if x < 0\n        { x^2  if x >= 0\n\nTo evaluate: use the formula whose condition matches.\nf(-3) = -3 + 2 = -1 (since -3 < 0)\nf(0) = 0^2 = 0 (since 0 >= 0)\nf(4) = 4^2 = 16\n\nTo find the domain: the full domain is all real numbers (both pieces together cover all x).\nTo find the range: piece 1 gives outputs less than 2; piece 2 gives outputs >= 0. Range: (-inf, 2) union [0, inf) = all reals.",
      type: "example",
    },
    {
      heading: "10. Combining Functions",
      body:
        "Given two functions f and g:\n(f + g)(x) = f(x) + g(x)\n(f - g)(x) = f(x) - g(x)\n(f * g)(x) = f(x) * g(x)\n(f/g)(x) = f(x)/g(x), where g(x) is not 0\n\nComposition:\n(f of g)(x) = f(g(x)). Apply g first, then f to the result.\n\nExample: f(x) = 2x + 1, g(x) = x^2.\nf(g(x)) = f(x^2) = 2x^2 + 1.\ng(f(x)) = g(2x+1) = (2x+1)^2 = 4x^2 + 4x + 1.\n\nNote: composition is generally NOT commutative. f(g(x)) usually differs from g(f(x)).",
      type: "example",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Confusing f(x + 2) with f(x) + 2. These are different: one is a horizontal shift, the other a vertical shift.\n- Writing the domain as a list of excluded points without using proper interval notation.\n- Forgetting to check both division and square roots when finding domain.\n- Thinking the horizontal shift direction matches the sign: f(x - 3) shifts RIGHT (not left).\n- Evaluating composition in the wrong order: f(g(x)) means apply g first.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "If f(x) = 5x - 2, find f(3).", correctAnswer: "13", hint: "Substitute x = 3: 5(3) - 2.", difficulty: "easy" },
    { id: 2, question: "If g(x) = x^2 - 4x, find g(-1).", correctAnswer: "5", hint: "(-1)^2 - 4(-1) = 1 + 4.", difficulty: "easy" },
    { id: 3, question: "If f(x) = 2x + 3, find f(a - 1) and simplify.", correctAnswer: "2a + 1", hint: "Replace x with (a-1): 2(a-1) + 3 = 2a - 2 + 3.", difficulty: "medium" },
    { id: 4, question: "Find the domain of f(x) = 1/(x + 5). Write in interval notation.", correctAnswer: "(-inf, -5) union (-5, inf)", hint: "Exclude x = -5 (makes denominator 0).", difficulty: "easy" },
    { id: 5, question: "Find the domain of g(x) = sqrt(3x - 9). Write in interval notation.", correctAnswer: "[3, inf)", hint: "Need 3x - 9 >= 0, so x >= 3.", difficulty: "easy" },
    { id: 6, question: "Find the domain of h(x) = sqrt(x + 4) / (x - 2). Write in interval notation.", correctAnswer: "[-4, 2) union (2, inf)", hint: "Need x + 4 >= 0 (so x >= -4) and x not equal 2.", difficulty: "medium" },
    { id: 7, question: "Is y = x^2 a function? Justify using the vertical line test.", correctAnswer: "yes", hint: "Every vertical line hits the parabola at most once.", difficulty: "easy" },
    { id: 8, question: "Describe the transformation: g(x) = (x - 4)^2 + 1 relative to f(x) = x^2.", correctAnswer: "shift right 4, shift up 1", hint: "(x - 4) shifts right, +1 shifts up.", difficulty: "easy" },
    { id: 9, question: "Describe: g(x) = -sqrt(x) + 3 relative to f(x) = sqrt(x).", correctAnswer: "reflect over x-axis, shift up 3", hint: "The negative reflects; +3 shifts up.", difficulty: "medium" },
    { id: 10, question: "Determine if f(x) = x^4 - 2x^2 is even, odd, or neither.", correctAnswer: "even", hint: "f(-x) = (-x)^4 - 2(-x)^2 = x^4 - 2x^2 = f(x).", difficulty: "medium" },
    { id: 11, question: "Determine if f(x) = x^3 + x is even, odd, or neither.", correctAnswer: "odd", hint: "f(-x) = -x^3 - x = -(x^3 + x) = -f(x).", difficulty: "medium" },
    { id: 12, question: "Determine if f(x) = x^2 + x is even, odd, or neither.", correctAnswer: "neither", hint: "f(-x) = x^2 - x, which is neither f(x) nor -f(x).", difficulty: "medium" },
    { id: 13, question: "Find the average rate of change of f(x) = x^2 on [2, 5].", correctAnswer: "7", hint: "(f(5)-f(2))/(5-2) = (25-4)/3 = 21/3.", difficulty: "medium" },
    { id: 14, question: "Find the average rate of change of f(x) = 2x - 3 on [1, 4].", correctAnswer: "2", hint: "(f(4)-f(1))/(4-1) = (5-(-1))/3 = 6/3.", difficulty: "easy" },
    { id: 15, question: "If f(x) = 3x and g(x) = x - 1, find f(g(x)).", correctAnswer: "3x - 3", hint: "f(g(x)) = f(x-1) = 3(x-1).", difficulty: "medium" },
    { id: 16, question: "If f(x) = x^2 and g(x) = 2x + 1, find g(f(x)).", correctAnswer: "2x^2 + 1", hint: "g(f(x)) = g(x^2) = 2x^2 + 1.", difficulty: "medium" },
    { id: 17, question: "Evaluate the piecewise function: f(x) = {x + 1 if x < 2; x^2 if x >= 2} at x = -3.", correctAnswer: "-2", hint: "-3 < 2, so use x + 1: -3 + 1.", difficulty: "medium" },
    { id: 18, question: "Evaluate the same piecewise function at x = 3.", correctAnswer: "9", hint: "3 >= 2, so use x^2: 3^2.", difficulty: "easy" },
    { id: 19, question: "Identify the toolkit function: f(x) = 1/x. What are its asymptotes?", correctAnswer: "x = 0 and y = 0", hint: "The reciprocal function has vertical and horizontal asymptotes at the axes.", difficulty: "medium" },
    { id: 20, question: "Write the equation of the absolute value function shifted left 3 and down 5.", correctAnswer: "f(x) = |x + 3| - 5", hint: "Shift left: replace x with x+3. Shift down: subtract 5.", difficulty: "medium" },
    { id: 21, question: "Write the equation of the parabola with vertex (2, -7) opening upward.", correctAnswer: "f(x) = (x - 2)^2 - 7", hint: "Vertex form: f(x) = (x - h)^2 + k.", difficulty: "medium" },
    { id: 22, question: "Find the range of f(x) = x^2 - 3.", correctAnswer: "[-3, inf)", hint: "The minimum of x^2 is 0, so x^2 - 3 has minimum -3.", difficulty: "medium" },
    { id: 23, question: "If f(x) = sqrt(x) and g(x) = x - 4, find the domain of f(g(x)).", correctAnswer: "[4, inf)", hint: "f(g(x)) = sqrt(x-4). Need x - 4 >= 0.", difficulty: "challenge" },
    { id: 24, question: "Evaluate: if h(x) = 2x^2 - 3x + 1, find h(0) + h(1).", correctAnswer: "1", hint: "h(0) = 1, h(1) = 2 - 3 + 1 = 0. Sum = 1.", difficulty: "medium" },
    { id: 25, question: "Describe all transformations: g(x) = 2|x - 1| + 3 relative to f(x) = |x|.", correctAnswer: "shift right 1, stretch vertically by 2, shift up 3", hint: "(x-1) is right 1, coefficient 2 is vertical stretch, +3 is up.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "If f(x) = 4x - 7, find f(3).", correctAnswer: "5", hint: "4(3) - 7.", difficulty: "easy" },
    { id: 2, question: "Find the domain of f(x) = sqrt(5 - x).", correctAnswer: "(-inf, 5]", hint: "Need 5 - x >= 0, so x <= 5.", difficulty: "easy" },
    { id: 3, question: "Is f(x) = x^3 - 3x even, odd, or neither?", correctAnswer: "odd", hint: "f(-x) = -x^3 + 3x = -(x^3 - 3x) = -f(x).", difficulty: "medium" },
    { id: 4, question: "Find the average rate of change of f(x) = x^2 + 1 on [0, 3].", correctAnswer: "3", hint: "(f(3)-f(0))/(3-0) = (10-1)/3 = 3.", difficulty: "medium" },
    { id: 5, question: "If f(x) = x + 2 and g(x) = x^2, find f(g(2)).", correctAnswer: "6", hint: "g(2) = 4, then f(4) = 4 + 2.", difficulty: "medium" },
    { id: 6, question: "Describe the transformation: g(x) = (x + 2)^3 - 5.", correctAnswer: "shift left 2, shift down 5", hint: "(x+2) shifts left, -5 shifts down.", difficulty: "medium" },
    { id: 7, question: "Write an equation for the square root function shifted right 4 and up 1.", correctAnswer: "f(x) = sqrt(x - 4) + 1", hint: "Replace x with x-4 and add 1.", difficulty: "medium" },
    { id: 8, question: "If f(x) = {2x if x < 0; x - 1 if x >= 0}, find f(-4) + f(5).", correctAnswer: "-4", hint: "f(-4) = 2(-4) = -8. f(5) = 5-1 = 4. Sum = -8 + 4 = -4.", difficulty: "medium" },
    { id: 9, question: "Find the domain of h(x) = 1/(x^2 - 9).", correctAnswer: "all reals except x = 3 and x = -3", hint: "Factor: (x-3)(x+3) = 0 at x = ±3.", difficulty: "medium" },
    { id: 10, question: "If f(x) = 3x - 1 and g(x) = (x+1)/3, find f(g(x)) and simplify.", correctAnswer: "x", hint: "f(g(x)) = 3*(x+1)/3 - 1 = (x+1) - 1 = x. These are inverse functions.", difficulty: "challenge" },
  ],
};
