import type { CourseWeek } from "../types";

export const precalculusWeek2: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 2,
  title: "Polynomial Functions",
  intro:
    "Polynomials are the workhorses of algebra and calculus. This week you master quadratic functions in vertex form, analyze the end behavior and zeros of higher-degree polynomials, apply the Factor Theorem, and sketch polynomial graphs by hand. These skills recur constantly in Calculus I when you differentiate and integrate polynomials.",
  objectives: [
    "Write quadratic functions in vertex form and identify the vertex.",
    "Solve quadratic equations by factoring, completing the square, and the quadratic formula.",
    "Find real zeros of polynomials using the Factor Theorem.",
    "Determine end behavior of a polynomial from its leading term.",
    "Sketch a polynomial graph using zeros, multiplicity, and end behavior.",
    "Apply the Intermediate Value Theorem to locate real zeros.",
    "Perform polynomial long division and synthetic division.",
  ],
  sections: [
    {
      heading: "1. Quadratic Functions and Vertex Form",
      body:
        "A quadratic function has the form f(x) = ax^2 + bx + c where a is not 0.\n\nVertex form: f(x) = a(x - h)^2 + k. Vertex is (h, k).\n\nIf a > 0 the parabola opens up (minimum at vertex).\nIf a < 0 the parabola opens down (maximum at vertex).\n\nExample 1: f(x) = 2(x - 3)^2 + 1. Vertex (3, 1), opens up.\n\nExample 2: Convert f(x) = x^2 - 6x + 5 to vertex form.\nComplete the square: x^2 - 6x + 9 - 9 + 5 = (x - 3)^2 - 4.\nVertex (3, -4), opens up, minimum value -4.",
      type: "example",
    },
    {
      heading: "2. Solving Quadratics: Factoring",
      body:
        "If ax^2 + bx + c = 0 can be factored, set each factor equal to zero.\n\nExample 1: Solve x^2 - 5x + 6 = 0.\nFactor: (x - 2)(x - 3) = 0.\nSolutions: x = 2 or x = 3.\n\nExample 2: Solve 2x^2 + 5x - 3 = 0.\nFactor: (2x - 1)(x + 3) = 0.\nSolutions: x = 1/2 or x = -3.\n\nExample 3: Solve 3x^2 = 12x.\nRearrange: 3x^2 - 12x = 0. Factor: 3x(x - 4) = 0.\nSolutions: x = 0 or x = 4.",
      type: "example",
    },
    {
      heading: "3. The Quadratic Formula",
      body:
        "For ax^2 + bx + c = 0:\nx = (-b ± sqrt(b^2 - 4ac)) / (2a)\n\nThe discriminant b^2 - 4ac tells you how many real solutions:\n- b^2 - 4ac > 0: two distinct real solutions\n- b^2 - 4ac = 0: one repeated real solution\n- b^2 - 4ac < 0: no real solutions (two complex solutions)\n\nExample: Solve x^2 + 4x + 1 = 0.\na=1, b=4, c=1.\nx = (-4 ± sqrt(16-4))/2 = (-4 ± sqrt(12))/2 = -2 ± sqrt(3).\nSolutions: x = -2 + sqrt(3) and x = -2 - sqrt(3).",
      type: "example",
    },
    {
      heading: "4. End Behavior of Polynomials",
      body:
        "End behavior is what f(x) does as x goes to +infinity or -infinity.\n\nOnly the leading term determines end behavior.\n\nFour cases:\n1. Even degree, positive leading coefficient: both ends go UP.\n2. Even degree, negative leading coefficient: both ends go DOWN.\n3. Odd degree, positive leading coefficient: left DOWN, right UP.\n4. Odd degree, negative leading coefficient: left UP, right DOWN.\n\nExample 1: f(x) = 3x^4 - 2x + 1. Even, positive. Both ends up.\nExample 2: f(x) = -2x^3 + x. Odd, negative. Left up, right down.",
      type: "concept",
    },
    {
      heading: "5. Zeros and Multiplicity",
      body:
        "A zero of f is an x where f(x) = 0. Each zero has a multiplicity.\n\n- Odd multiplicity: the graph CROSSES the x-axis at that zero.\n- Even multiplicity: the graph TOUCHES the x-axis and turns back (bounces).\n\nExample: f(x) = (x - 1)^2 (x + 2)(x - 3)^3.\nZero at x = 1: multiplicity 2 (even) — bounces.\nZero at x = -2: multiplicity 1 (odd) — crosses.\nZero at x = 3: multiplicity 3 (odd) — crosses (with a flatter S-curve).",
      type: "concept",
    },
    {
      heading: "6. The Factor Theorem",
      body:
        "The Factor Theorem: (x - c) is a factor of f(x) if and only if f(c) = 0.\n\nThis means: if you suspect x = c is a zero, evaluate f(c). If f(c) = 0, then (x - c) is a factor.\n\nExample: Show that x = 2 is a zero of f(x) = x^3 - 3x^2 + 4.\nf(2) = 8 - 12 + 4 = 0. YES, (x - 2) is a factor.\n\nNow divide f(x) by (x - 2) to find the other factors:\nf(x) = (x - 2)(x^2 - x - 2) = (x - 2)(x - 2)(x + 1) = (x - 2)^2(x + 1).\nAll zeros: x = 2 (mult. 2) and x = -1 (mult. 1).",
      type: "example",
    },
    {
      heading: "7. Polynomial Long Division",
      body:
        "Divide polynomials the same way as long division with integers.\n\nExample: Divide x^3 + 2x^2 - x - 2 by (x - 1).\n\nStep 1: x^3 / x = x^2. Multiply: x^2(x - 1) = x^3 - x^2. Subtract: 3x^2 - x - 2.\nStep 2: 3x^2 / x = 3x. Multiply: 3x(x-1) = 3x^2 - 3x. Subtract: 2x - 2.\nStep 3: 2x / x = 2. Multiply: 2(x-1) = 2x - 2. Subtract: 0.\n\nResult: x^2 + 3x + 2 = (x + 1)(x + 2).\nSo f(x) = (x - 1)(x + 1)(x + 2). Zeros: x = 1, -1, -2.",
      type: "example",
    },
    {
      heading: "8. Synthetic Division",
      body:
        "Synthetic division is a shortcut for dividing by a linear factor (x - c).\n\nExample: Divide f(x) = 2x^3 - 3x^2 - 8x + 12 by (x - 2).\n\nWrite coefficients: 2, -3, -8, 12. Use c = 2.\n\n  2 | 2  -3  -8  12\n    |    4    2  -12\n    | 2   1  -6    0\n\nQuotient: 2x^2 + x - 6. Remainder: 0.\nFactor: 2x^2 + x - 6 = (2x - 3)(x + 2).\nSo f(x) = (x - 2)(2x - 3)(x + 2). Zeros: x = 2, 3/2, -2.",
      type: "example",
    },
    {
      heading: "9. Sketching Polynomial Graphs",
      body:
        "To sketch a polynomial f(x):\n1. Find and plot all real zeros (and their multiplicities).\n2. Determine end behavior from the leading term.\n3. Check whether the graph crosses (odd mult.) or bounces (even mult.) at each zero.\n4. Plot a few additional points if needed.\n5. Connect smoothly — polynomial graphs have no sharp corners.\n\nExample: Sketch f(x) = x(x - 2)^2.\nZeros: x = 0 (mult. 1, crosses), x = 2 (mult. 2, bounces).\nLeading term: x^3. Odd degree, positive: left down, right up.\nAt x = 1: f(1) = 1(1)^2 = 1. Plot (1, 1).",
      type: "example",
    },
    {
      heading: "10. Intermediate Value Theorem",
      body:
        "The Intermediate Value Theorem (IVT): If f is continuous on [a, b] and N is any number between f(a) and f(b), then there exists at least one c in (a, b) where f(c) = N.\n\nFor zeros: if f(a) and f(b) have opposite signs, there is at least one zero between a and b.\n\nExample: f(x) = x^3 - 4x + 1.\nf(0) = 1 > 0, f(1) = -2 < 0. By IVT, there is a zero in (0, 1).\nf(-2) = -8 + 8 + 1 = 1 > 0, f(-3) = -27 + 12 + 1 = -14 < 0. Zero in (-3, -2).",
      type: "concept",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Forgetting that a factor (x - c)^2 means a BOUNCE, not a cross.\n- Confusing end behavior: odd degree with positive leading coefficient goes left-down, right-up (like the basic x^3 shape).\n- Stopping after factoring — always find ALL zeros including multiplicity.\n- Using the quadratic formula but making a sign error in -b or in the discriminant.\n- Forgetting that the leading COEFFICIENT (not just degree) determines end behavior direction for odd degree.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Find the vertex of f(x) = (x - 4)^2 + 7.", correctAnswer: "(4, 7)", hint: "Vertex form: (h, k) is read directly.", difficulty: "easy" },
    { id: 2, question: "Convert to vertex form: f(x) = x^2 - 8x + 5.", correctAnswer: "(x - 4)^2 - 11", hint: "Complete the square: take half of -8 = -4, square it = 16. f(x) = (x^2 - 8x + 16) + 5 - 16.", difficulty: "medium" },
    { id: 3, question: "Solve: x^2 - 7x + 12 = 0 by factoring.", correctAnswer: "x = 3 and x = 4", hint: "Find two numbers that multiply to 12 and add to -7: -3 and -4.", difficulty: "easy" },
    { id: 4, question: "Solve: 2x^2 - 8 = 0.", correctAnswer: "x = 2 and x = -2", hint: "2x^2 = 8, x^2 = 4.", difficulty: "easy" },
    { id: 5, question: "Use the quadratic formula to solve x^2 + 2x - 5 = 0.", correctAnswer: "x = -1 + sqrt(6) and x = -1 - sqrt(6)", hint: "a=1, b=2, c=-5. Discriminant = 4+20 = 24. sqrt(24) = 2*sqrt(6).", difficulty: "medium" },
    { id: 6, question: "How many real solutions does x^2 + x + 1 = 0 have?", correctAnswer: "0", hint: "Discriminant = 1 - 4 = -3 < 0.", difficulty: "easy" },
    { id: 7, question: "Describe the end behavior of f(x) = -3x^5 + 2x.", correctAnswer: "left end up, right end down", hint: "Odd degree, negative leading coefficient.", difficulty: "easy" },
    { id: 8, question: "Describe the end behavior of f(x) = 4x^4 - x^2 + 1.", correctAnswer: "both ends up", hint: "Even degree, positive leading coefficient.", difficulty: "easy" },
    { id: 9, question: "State the zeros and multiplicities of f(x) = (x + 1)^3(x - 2)^2(x).", correctAnswer: "x = -1 mult. 3; x = 2 mult. 2; x = 0 mult. 1", hint: "Read each factor: (x - c)^n gives zero c with multiplicity n.", difficulty: "medium" },
    { id: 10, question: "For f(x) = (x + 1)^3(x - 2)^2(x), which zeros does the graph cross, and which does it bounce?", correctAnswer: "crosses at x = -1 and x = 0; bounces at x = 2", hint: "Odd multiplicity = cross, even multiplicity = bounce.", difficulty: "medium" },
    { id: 11, question: "Is x = -1 a zero of f(x) = x^3 + 2x^2 - x - 2? Show with the Factor Theorem.", correctAnswer: "yes", hint: "f(-1) = -1 + 2 + 1 - 2 = 0.", difficulty: "medium" },
    { id: 12, question: "Divide x^3 - 6x^2 + 11x - 6 by (x - 1) using synthetic division.", correctAnswer: "x^2 - 5x + 6", hint: "Coefficients: 1, -6, 11, -6. c = 1.", difficulty: "medium" },
    { id: 13, question: "Factor x^3 - 6x^2 + 11x - 6 completely (use result from previous problem).", correctAnswer: "(x - 1)(x - 2)(x - 3)", hint: "x^2 - 5x + 6 = (x-2)(x-3).", difficulty: "medium" },
    { id: 14, question: "Find all zeros of f(x) = x^3 - 3x^2 - 4x + 12. (Hint: try x = 3.)", correctAnswer: "x = 3, x = 2, x = -2", hint: "f(3)=0. Divide out (x-3) to get x^2-4=(x-2)(x+2).", difficulty: "challenge" },
    { id: 15, question: "Find the vertex and state the minimum value of f(x) = 2x^2 - 4x + 5.", correctAnswer: "vertex (1, 3); minimum value 3", hint: "Complete the square: 2(x-1)^2 + 3.", difficulty: "medium" },
    { id: 16, question: "A ball is thrown upward. Its height is h(t) = -16t^2 + 48t. Find the max height.", correctAnswer: "36", hint: "Vertex at t = -b/(2a) = 48/32 = 3/2. h(3/2) = -16(9/4) + 72 = -36 + 72.", difficulty: "medium" },
    { id: 17, question: "Use the IVT to show there is a zero of f(x) = x^3 - 2 between x = 1 and x = 2.", correctAnswer: "f(1) = -1 < 0 and f(2) = 6 > 0, so a zero exists in (1, 2)", hint: "Compute f(1) and f(2) and check opposite signs.", difficulty: "medium" },
    { id: 18, question: "Solve by completing the square: x^2 + 6x - 7 = 0.", correctAnswer: "x = 1 and x = -7", hint: "(x+3)^2 - 9 - 7 = 0. (x+3)^2 = 16. x+3 = ±4.", difficulty: "medium" },
    { id: 19, question: "What is the leading term of f(x) = -5x^3 + 2x^6 - x?", correctAnswer: "2x^6", hint: "The leading term has the highest degree.", difficulty: "easy" },
    { id: 20, question: "Sketch (describe) the graph of f(x) = x^2(x - 3). Zeros, end behavior, bounce or cross.", correctAnswer: "zero x=0 bounces, x=3 crosses; left end down right end up", hint: "Leading term x^3: odd, positive. x=0 has mult 2 (bounce), x=3 has mult 1 (cross).", difficulty: "challenge" },
    { id: 21, question: "Find the discriminant of 3x^2 - x + 2 and state the number of real solutions.", correctAnswer: "discriminant = -23; no real solutions", hint: "b^2 - 4ac = 1 - 24 = -23.", difficulty: "medium" },
    { id: 22, question: "Divide 3x^3 + 5x^2 - 2x + 1 by (x + 2) using synthetic division. What is the remainder?", correctAnswer: "5", hint: "Use c = -2. Coefficients: 3, 5, -2, 1.", difficulty: "challenge" },
    { id: 23, question: "Find the maximum value of f(x) = -x^2 + 6x - 5.", correctAnswer: "4", hint: "Vertex at x = -6/(2*-1) = 3. f(3) = -9+18-5.", difficulty: "medium" },
    { id: 24, question: "A parabola has vertex (2, -3) and passes through (4, 5). Find a in f(x) = a(x-2)^2 - 3.", correctAnswer: "2", hint: "Plug in (4, 5): 5 = a(4)^2... wait, f(4) = a(4-2)^2 - 3 = 4a - 3 = 5, so 4a = 8.", difficulty: "challenge" },
    { id: 25, question: "What is the sum of the zeros of x^3 - 6x^2 + 11x - 6?", correctAnswer: "6", hint: "Zeros are 1, 2, 3 (from earlier). Sum = 6. Also: sum of zeros = -(-6)/1 = 6 by Vieta's.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Find the vertex of f(x) = -(x + 3)^2 + 5.", correctAnswer: "(-3, 5)", hint: "Vertex form gives (-h, k) where the sign in (x+3) means h = -3.", difficulty: "easy" },
    { id: 2, question: "Solve x^2 - 4x - 12 = 0 by factoring.", correctAnswer: "x = 6 and x = -2", hint: "Find numbers that multiply to -12 and add to -4: -6 and 2... actually (x-6)(x+2). Check: -6+2=-4, -6*2=-12.", difficulty: "easy" },
    { id: 3, question: "How many real solutions does 2x^2 - 3x + 5 = 0 have?", correctAnswer: "0", hint: "Discriminant = 9 - 40 = -31 < 0.", difficulty: "easy" },
    { id: 4, question: "Describe the end behavior of f(x) = -x^4 + 3x.", correctAnswer: "both ends down", hint: "Even degree, negative leading coefficient.", difficulty: "easy" },
    { id: 5, question: "List the zeros and multiplicities: f(x) = x^2(x - 5)(x + 1)^3.", correctAnswer: "x=0 mult 2; x=5 mult 1; x=-1 mult 3", hint: "Read from each factor.", difficulty: "medium" },
    { id: 6, question: "Is x = -2 a zero of f(x) = x^3 + 8?", correctAnswer: "yes", hint: "f(-2) = -8 + 8 = 0.", difficulty: "easy" },
    { id: 7, question: "Use the quadratic formula to solve x^2 - 6x + 4 = 0.", correctAnswer: "x = 3 + sqrt(5) and x = 3 - sqrt(5)", hint: "Discriminant = 36 - 16 = 20. sqrt(20) = 2*sqrt(5). x = (6 ± 2*sqrt(5))/2.", difficulty: "medium" },
    { id: 8, question: "Find all zeros of f(x) = x^3 - x^2 - 6x. Factor completely.", correctAnswer: "x = 0, x = 3, x = -2", hint: "Factor: x(x^2 - x - 6) = x(x-3)(x+2).", difficulty: "medium" },
    { id: 9, question: "At what x-values does f(x) = (x-1)^2(x+3) touch the x-axis without crossing?", correctAnswer: "x = 1", hint: "Even multiplicity = touch/bounce. x=1 has multiplicity 2.", difficulty: "medium" },
    { id: 10, question: "Find the maximum value of f(x) = -2x^2 + 8x - 3.", correctAnswer: "5", hint: "Vertex at x = -8/(2*-2) = 2. f(2) = -8 + 16 - 3.", difficulty: "medium" },
  ],
};
