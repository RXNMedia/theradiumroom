import type { CourseWeek } from "../types";

export const calculus1Week2: CourseWeek = {
  courseSlug: "calculus-1",
  courseName: "Calculus I",
  week: 2,
  title: "The Derivative: Definition and Basic Rules",
  intro:
    "This week defines the derivative rigorously using the limit definition, then builds the power rule and constant rules so students can differentiate polynomials efficiently. The derivative is introduced as both a rate of change and the slope of a tangent line.",
  objectives: [
    "Write and apply the limit definition of the derivative.",
    "Interpret the derivative as the slope of the tangent line at a point.",
    "Interpret the derivative as an instantaneous rate of change.",
    "Apply the constant rule and the power rule.",
    "Differentiate any polynomial using the sum and difference rules.",
    "Distinguish between the derivative as a function and the derivative at a point.",
    "Use prime notation and Leibniz notation correctly.",
  ],
  sections: [
    {
      heading: "1. The Problem That Created the Derivative",
      body: "Calculus was invented to solve one fundamental problem: what is the slope of a curve at exactly one point?\n\nFor a line, slope is (y2 - y1)/(x2 - x1). But a curve does not have a constant slope. The slope is different at every point.\n\nTo find it, we pick two points on the curve, draw a secant line between them, and then let the second point slide toward the first. As the distance between the two points approaches zero, the secant line approaches the tangent line. That limiting slope is the derivative.",
    },
    {
      heading: "2. The Limit Definition of the Derivative",
      body: "The derivative of f(x) at a point x is defined as:\n\nf'(x) = lim h->0 [f(x + h) - f(x)] / h\n\nThis expression computes the slope of the secant line through the points (x, f(x)) and (x + h, f(x + h)), then takes the limit as h approaches 0.\n\nThe variable h represents the horizontal distance between the two points.",
    },
    {
      heading: "3. Computing a Derivative from the Definition",
      body: "Example:\nFind f'(x) for f(x) = x^2.\n\nStep 1. Compute f(x + h):\nf(x + h) = (x + h)^2 = x^2 + 2xh + h^2\n\nStep 2. Compute the difference:\nf(x + h) - f(x) = x^2 + 2xh + h^2 - x^2 = 2xh + h^2\n\nStep 3. Divide by h:\n(2xh + h^2) / h = 2x + h\n\nStep 4. Take the limit as h -> 0:\nlim h->0 (2x + h) = 2x\n\nSo f'(x) = 2x.",
    },
    {
      heading: "4. Another Definition Example",
      body: "Example:\nFind f'(x) for f(x) = x^2 + 3x.\n\nf(x + h) = (x + h)^2 + 3(x + h) = x^2 + 2xh + h^2 + 3x + 3h\n\nDifference:\nf(x + h) - f(x) = 2xh + h^2 + 3h\n\nDivide by h:\n2x + h + 3\n\nLimit as h -> 0:\n2x + 3\n\nSo f'(x) = 2x + 3.",
    },
    {
      heading: "5. Notation: Prime and Leibniz",
      body: "There are two standard notations for the derivative.\n\nPrime notation: f'(x) reads 'f prime of x.'\n\nLeibniz notation: dy/dx reads 'd-y over d-x.' It looks like a fraction but is not exactly one — it is a limit.\n\nYou will see both in physics and math. Leibniz notation is especially common in physics: velocity is ds/dt, acceleration is dv/dt.\n\nAt a specific point x = a, Leibniz notation writes dy/dx evaluated at a, or sometimes f'(a).",
    },
    {
      heading: "6. The Power Rule",
      body: "For any real number n, if f(x) = x^n, then:\n\nf'(x) = n * x^(n-1)\n\nExamples:\n- f(x) = x^5 => f'(x) = 5x^4\n- f(x) = x^3 => f'(x) = 3x^2\n- f(x) = x => f'(x) = 1 (since x = x^1)\n- f(x) = 1 = x^0 => f'(x) = 0\n\nThe power rule works for negative and fractional exponents too:\n- f(x) = x^(-1) = 1/x => f'(x) = -x^(-2) = -1/x^2\n- f(x) = x^(1/2) = sqrt(x) => f'(x) = (1/2)x^(-1/2)",
    },
    {
      heading: "7. The Constant Rule",
      body: "If f(x) = c where c is any constant, then f'(x) = 0.\n\nThe graph of a constant function is a horizontal line. Its slope is always 0.\n\nThe constant multiple rule says: if g(x) = c * f(x), then g'(x) = c * f'(x).\n\nExample:\nIf f(x) = 5x^3, then f'(x) = 5 * 3x^2 = 15x^2.",
    },
    {
      heading: "8. The Sum and Difference Rules",
      body: "Derivatives distribute over addition and subtraction.\n\nIf h(x) = f(x) + g(x), then h'(x) = f'(x) + g'(x).\nIf h(x) = f(x) - g(x), then h'(x) = f'(x) - g'(x).\n\nThis means you can differentiate a polynomial term by term.\n\nExample:\nf(x) = 4x^3 - 7x^2 + 2x - 9\n\nf'(x) = 12x^2 - 14x + 2",
    },
    {
      heading: "9. Tangent Lines",
      body: "The derivative at a point gives the slope of the tangent line at that point.\n\nTo find the equation of the tangent line at x = a:\n1. Find the slope: m = f'(a).\n2. Find the point: (a, f(a)).\n3. Use point-slope form: y - f(a) = m(x - a).\n\nExample:\nFind the tangent line to f(x) = x^2 at x = 3.\n\nf(3) = 9, so the point is (3, 9).\nf'(x) = 2x, so f'(3) = 6.\n\nTangent line: y - 9 = 6(x - 3) => y = 6x - 9.",
    },
    {
      heading: "10. When a Derivative Does Not Exist",
      body: "A function may not have a derivative at a point when:\n- The graph has a corner or sharp turn (like |x| at x = 0).\n- The function is discontinuous at that point.\n- The tangent line would be vertical (infinite slope).\n\nIf the limit definition gives different values from the left and right, the derivative does not exist at that point.",
    },
    {
      heading: "11. Physics: Velocity as a Derivative",
      body: "If s(t) is the position of an object at time t, then:\n\nVelocity: v(t) = s'(t) = ds/dt\nAcceleration: a(t) = v'(t) = dv/dt\n\nExample:\nIf s(t) = 5t^2 - 3t + 2 (position in meters, t in seconds), then:\nv(t) = 10t - 3\n\nAt t = 4 seconds:\nv(4) = 40 - 3 = 37 meters per second.",
    },
    {
      heading: "12. Common Mistakes",
      body: "- Forgetting to subtract f(x) in the numerator of the limit definition.\n- Applying the power rule to a constant incorrectly (the constant becomes 0, not 1).\n- Forgetting the coefficient when using the power rule on cx^n.\n- Writing dy/dx and treating it like an ordinary fraction in the limit definition.\n- Confusing f'(a) (a number) with f'(x) (a function).",
    },
  ],
  homework: [
    { id: 1, question: "Use the definition to find f'(x) for f(x) = 3x.", correctAnswer: "3", hint: "Compute [f(x+h) - f(x)]/h and take the limit.", difficulty: "easy" },
    { id: 2, question: "Use the definition to find f'(x) for f(x) = x^2 + 1.", correctAnswer: "2x", hint: "Expand (x+h)^2, subtract, divide by h, then take h->0.", difficulty: "easy" },
    { id: 3, question: "Find f'(x) for f(x) = x^4.", correctAnswer: "4x^3", hint: "Apply the power rule: bring down the exponent, reduce it by 1.", difficulty: "easy" },
    { id: 4, question: "Find f'(x) for f(x) = x^7.", correctAnswer: "7x^6", hint: "Power rule: multiply by 7, reduce exponent to 6.", difficulty: "easy" },
    { id: 5, question: "Find the derivative of f(x) = 12.", correctAnswer: "0", hint: "The derivative of any constant is 0.", difficulty: "easy" },
    { id: 6, question: "Differentiate f(x) = 5x^3.", correctAnswer: "15x^2", hint: "Constant multiple rule: 5 times the power rule on x^3.", difficulty: "easy" },
    { id: 7, question: "Differentiate f(x) = 4x^2 - 3x + 7.", correctAnswer: "8x - 3", hint: "Differentiate term by term.", difficulty: "easy" },
    { id: 8, question: "Differentiate f(x) = x^3 - 5x^2 + 2x - 1.", correctAnswer: "3x^2 - 10x + 2", hint: "Apply power rule to each term.", difficulty: "easy" },
    { id: 9, question: "Find the derivative of f(x) = 6x^5 - x^3.", correctAnswer: "30x^4 - 3x^2", hint: "Power rule on each term.", difficulty: "medium" },
    { id: 10, question: "Find f'(x) for f(x) = 2x^4 - 7x^3 + 3x - 4.", correctAnswer: "8x^3 - 21x^2 + 3", hint: "Differentiate each term separately.", difficulty: "medium" },
    { id: 11, question: "Find the slope of f(x) = x^2 at x = 5.", correctAnswer: "10", hint: "f'(x) = 2x, then plug in x = 5.", difficulty: "easy" },
    { id: 12, question: "Find the slope of f(x) = x^3 at x = 2.", correctAnswer: "12", hint: "f'(x) = 3x^2, then evaluate at x = 2.", difficulty: "easy" },
    { id: 13, question: "Find the equation of the tangent line to f(x) = x^2 at x = 1. Give the y-intercept.", correctAnswer: "-1", hint: "Point is (1,1), slope is f'(1)=2. Use y=2x+b with (1,1).", difficulty: "medium" },
    { id: 14, question: "Find f'(x) for f(x) = x^(1/2).", correctAnswer: "1/(2*x^(1/2))", hint: "Power rule works for fractional exponents: (1/2)x^(-1/2).", difficulty: "medium" },
    { id: 15, question: "Differentiate f(x) = x^(-2).", correctAnswer: "-2/x^3", hint: "Power rule: -2 times x^(-3).", difficulty: "medium" },
    { id: 16, question: "If s(t) = t^2 + 4t, find the velocity at t = 3.", correctAnswer: "10", hint: "v(t) = s'(t) = 2t + 4, then plug in t = 3.", difficulty: "medium" },
    { id: 17, question: "If s(t) = 3t^3 - 2t, find v(t).", correctAnswer: "9t^2 - 2", hint: "Differentiate s(t) with respect to t.", difficulty: "medium" },
    { id: 18, question: "Find f'(x) for f(x) = 9x^(2/3).", correctAnswer: "6x^(-1/3)", hint: "Constant multiple rule: 9 * (2/3) x^(-1/3).", difficulty: "challenge" },
    { id: 19, question: "Find where the tangent line to f(x) = x^2 - 4x is horizontal.", correctAnswer: "2", hint: "A horizontal tangent has slope 0. Set f'(x) = 2x - 4 = 0.", difficulty: "challenge" },
    { id: 20, question: "Find all x where f(x) = x^3 - 3x^2 has a horizontal tangent.", correctAnswer: "x = 0 or x = 2", hint: "Set f'(x) = 3x^2 - 6x = 0 and factor.", difficulty: "challenge" },
    { id: 21, question: "Differentiate f(x) = 7x^4 - 2x^2 + x.", correctAnswer: "28x^3 - 4x + 1", hint: "Apply power rule term by term.", difficulty: "medium" },
    { id: 22, question: "If f(x) = x^2 and g(x) = 3x, find (f + g)'(x).", correctAnswer: "2x + 3", hint: "Sum rule: f'(x) + g'(x).", difficulty: "easy" },
    { id: 23, question: "Find the derivative of f(x) = (1/3)x^3.", correctAnswer: "x^2", hint: "Constant multiple: (1/3)(3x^2) = x^2.", difficulty: "easy" },
    { id: 24, question: "Find f'(2) for f(x) = 5x^2 - 3x.", correctAnswer: "17", hint: "f'(x) = 10x - 3, then evaluate at x = 2.", difficulty: "easy" },
    { id: 25, question: "Find f'(-1) for f(x) = x^3 + x^2.", correctAnswer: "1", hint: "f'(x) = 3x^2 + 2x, plug in x = -1.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "State the limit definition of the derivative. Which limit expression equals f'(x)?", correctAnswer: "lim h->0 (f(x+h)-f(x))/h", hint: "It is the limit of the difference quotient as h approaches 0.", difficulty: "medium" },
    { id: 2, question: "Find f'(x) for f(x) = x^5.", correctAnswer: "5x^4", hint: "Power rule: multiply by the exponent and reduce by 1.", difficulty: "easy" },
    { id: 3, question: "Differentiate f(x) = 8.", correctAnswer: "0", hint: "The derivative of a constant is 0.", difficulty: "easy" },
    { id: 4, question: "Differentiate f(x) = 3x^4 - 2x^2 + 5x.", correctAnswer: "12x^3 - 4x + 5", hint: "Power rule on each term, constant on 5x gives 5.", difficulty: "medium" },
    { id: 5, question: "Find the slope of the tangent to f(x) = x^2 at x = -3.", correctAnswer: "-6", hint: "f'(x) = 2x, then plug in -3.", difficulty: "easy" },
    { id: 6, question: "If s(t) = 4t^3 - t, find the velocity v(t).", correctAnswer: "12t^2 - 1", hint: "v(t) = s'(t). Differentiate each term.", difficulty: "medium" },
    { id: 7, question: "Find f'(x) for f(x) = x^(1/3).", correctAnswer: "(1/3)x^(-2/3)", hint: "Power rule applies to fractional exponents.", difficulty: "medium" },
    { id: 8, question: "Find f'(x) for f(x) = 6x^2 - x.", correctAnswer: "12x - 1", hint: "Differentiate 6x^2 to get 12x, then differentiate x to get 1.", difficulty: "easy" },
    { id: 9, question: "Where does f(x) = x^2 - 6x have a horizontal tangent?", correctAnswer: "3", hint: "Set f'(x) = 2x - 6 = 0 and solve.", difficulty: "medium" },
    { id: 10, question: "Find f'(-2) for f(x) = x^3.", correctAnswer: "12", hint: "f'(x) = 3x^2, then plug in x = -2.", difficulty: "easy" },
  ],
};
