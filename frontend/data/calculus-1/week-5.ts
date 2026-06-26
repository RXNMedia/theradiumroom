import type { CourseWeek } from "../types";

export const calculus1Week5: CourseWeek = {
  courseSlug: "calculus-1",
  courseName: "Calculus I",
  week: 5,
  title: "Implicit Differentiation",
  intro:
    "Some equations define y as a function of x without solving for y explicitly. This week introduces implicit differentiation — differentiating both sides of an equation with respect to x and solving for dy/dx. It is essential for curves like circles, ellipses, and more complex relations.",
  objectives: [
    "Understand when a relation defines y implicitly rather than explicitly.",
    "Differentiate both sides of an equation with respect to x.",
    "Apply the chain rule to terms involving y by writing dy/dx.",
    "Solve the resulting equation for dy/dx.",
    "Find slopes and tangent lines to implicitly defined curves.",
    "Differentiate higher-order implicit equations.",
  ],
  sections: [
    {
      heading: "1. Explicit vs. Implicit Functions",
      body: "An explicit function clearly solves for y: y = x^2 + 1.\n\nAn implicit function defines a relationship without isolating y.\n\nExample: x^2 + y^2 = 25 defines a circle. We cannot write y = sqrt(25 - x^2) for the whole circle — it is not a single function. But we can still find dy/dx using implicit differentiation.",
    },
    {
      heading: "2. The Core Idea",
      body: "Differentiate both sides of the equation with respect to x.\n\nWhen you differentiate a term involving y, treat y as a function of x. By the chain rule, d/dx[y^2] = 2y * dy/dx.\n\nThen collect all dy/dx terms on one side and factor it out.",
    },
    {
      heading: "3. First Example: Circle",
      body: "Find dy/dx for x^2 + y^2 = 25.\n\nDifferentiate both sides:\nd/dx[x^2] + d/dx[y^2] = d/dx[25]\n2x + 2y(dy/dx) = 0\n\nSolve for dy/dx:\n2y(dy/dx) = -2x\ndy/dx = -x/y\n\nThis gives the slope at any point (x, y) on the circle.",
    },
    {
      heading: "4. Second Example: Ellipse",
      body: "Find dy/dx for 4x^2 + 9y^2 = 36.\n\nDifferentiate:\n8x + 18y(dy/dx) = 0\n\nSolve:\ndy/dx = -8x / (18y) = -4x / (9y)",
    },
    {
      heading: "5. Tangent Lines to Implicit Curves",
      body: "Example:\nFind the tangent line to x^2 + y^2 = 25 at the point (3, 4).\n\nFrom above: dy/dx = -x/y.\nAt (3, 4): slope = -3/4.\n\nTangent line:\ny - 4 = (-3/4)(x - 3)\ny = -3x/4 + 9/4 + 4\ny = -3x/4 + 25/4.",
    },
    {
      heading: "6. Implicit Differentiation with Products",
      body: "Example:\nFind dy/dx for x^2*y + y^3 = 6.\n\nDifferentiate term by term:\nd/dx[x^2*y] + d/dx[y^3] = 0\n\nFor x^2*y, use the product rule:\n2x*y + x^2*(dy/dx)\n\nFor y^3:\n3y^2*(dy/dx)\n\nSo:\n2xy + x^2(dy/dx) + 3y^2(dy/dx) = 0\n(x^2 + 3y^2)(dy/dx) = -2xy\ndy/dx = -2xy / (x^2 + 3y^2).",
    },
    {
      heading: "7. More Complex Example",
      body: "Find dy/dx for sin(xy) = x + y.\n\nDifferentiate left side using chain rule:\ncos(xy) * d/dx[xy] = cos(xy) * (y + x dy/dx)\n\nRight side:\n1 + dy/dx\n\nSo:\ncos(xy)(y + x dy/dx) = 1 + dy/dx\ny cos(xy) + x cos(xy) dy/dx = 1 + dy/dx\n\nCollect dy/dx:\nx cos(xy) dy/dx - dy/dx = 1 - y cos(xy)\n(x cos(xy) - 1) dy/dx = 1 - y cos(xy)\ndy/dx = (1 - y cos(xy)) / (x cos(xy) - 1).",
    },
    {
      heading: "8. Second Derivatives Implicitly",
      body: "To find d^2y/dx^2, differentiate dy/dx implicitly with respect to x again, substituting back in for dy/dx when needed.\n\nExample:\nFor x^2 + y^2 = 25, we have dy/dx = -x/y.\n\nDifferentiate again:\nd^2y/dx^2 = d/dx[-x/y]\n= [-y - (-x)(dy/dx)] / y^2\n= (-y + x * (-x/y)) / y^2\n= (-y^2 - x^2) / y^3\n= -25 / y^3.",
    },
    {
      heading: "9. Application: Related Rates Preview",
      body: "Implicit differentiation with respect to time t gives related rates.\n\nIf x^2 + y^2 = 25 and both x and y are functions of time:\n2x(dx/dt) + 2y(dy/dt) = 0\n\nIf x = 3, y = 4, and dx/dt = 2, then:\n2(3)(2) + 2(4)(dy/dt) = 0\n12 + 8(dy/dt) = 0\ndy/dt = -3/2.",
    },
    {
      heading: "10. Common Mistakes",
      body: "- Forgetting to write dy/dx when differentiating a y term.\n- Treating y as a constant instead of a function of x.\n- Not using the product rule when differentiating xy or x^2*y.\n- Not factoring out dy/dx before solving.\n- Plugging in the point too early before solving for dy/dx algebraically.",
    },
  ],
  homework: [
    { id: 1, question: "Find dy/dx for x^2 + y^2 = 1.", correctAnswer: "-x/y", hint: "Differentiate both sides; 2y dy/dx = -2x.", difficulty: "easy" },
    { id: 2, question: "Find dy/dx for x^2 - y^2 = 4.", correctAnswer: "x/y", hint: "Differentiate: 2x - 2y dy/dx = 0.", difficulty: "easy" },
    { id: 3, question: "Find dy/dx for 2x + 3y = 7.", correctAnswer: "-2/3", hint: "Differentiate: 2 + 3 dy/dx = 0.", difficulty: "easy" },
    { id: 4, question: "Find dy/dx for y^2 = x^3.", correctAnswer: "3x^2/(2y)", hint: "Differentiate: 2y dy/dx = 3x^2.", difficulty: "easy" },
    { id: 5, question: "Find dy/dx for x^3 + y^3 = 8.", correctAnswer: "-x^2/y^2", hint: "3x^2 + 3y^2 dy/dx = 0.", difficulty: "easy" },
    { id: 6, question: "Find dy/dx for xy = 5.", correctAnswer: "-y/x", hint: "Product rule: y + x dy/dx = 0.", difficulty: "easy" },
    { id: 7, question: "Find dy/dx for x^2 + 4y^2 = 16.", correctAnswer: "-x/(4y)", hint: "2x + 8y dy/dx = 0.", difficulty: "easy" },
    { id: 8, question: "Find the slope of x^2 + y^2 = 25 at (3, -4).", correctAnswer: "3/4", hint: "dy/dx = -x/y; plug in (3, -4).", difficulty: "easy" },
    { id: 9, question: "Find the slope of x^2 + y^2 = 25 at (0, 5).", correctAnswer: "0", hint: "dy/dx = -x/y; at x=0, slope = 0.", difficulty: "easy" },
    { id: 10, question: "Find dy/dx for x^2*y = 4.", correctAnswer: "-2y/x", hint: "Product rule on x^2*y: 2xy + x^2 dy/dx = 0.", difficulty: "medium" },
    { id: 11, question: "Find dy/dx for x*y^2 = 3.", correctAnswer: "-y/(2x)", hint: "Product rule: y^2 + 2xy dy/dx = 0.", difficulty: "medium" },
    { id: 12, question: "Find dy/dx for x^2 + xy + y^2 = 7.", correctAnswer: "-(2x+y)/(x+2y)", hint: "Differentiate each term; factor out dy/dx.", difficulty: "medium" },
    { id: 13, question: "Find the tangent line to x^2 + y^2 = 25 at (4, 3). Give the slope.", correctAnswer: "-4/3", hint: "dy/dx = -x/y; at (4,3), slope = -4/3.", difficulty: "medium" },
    { id: 14, question: "Find dy/dx for y = sin(x + y).", correctAnswer: "cos(x+y)/(1-cos(x+y))", hint: "Chain rule: dy/dx = cos(x+y)(1 + dy/dx). Solve for dy/dx.", difficulty: "challenge" },
    { id: 15, question: "Find dy/dx for x^2*y^2 = 1.", correctAnswer: "-y/x", hint: "Product rule and chain rule: 2x*y^2 + 2x^2*y*dy/dx = 0.", difficulty: "medium" },
    { id: 16, question: "Find dy/dx for x + y = sin(y).", correctAnswer: "1/(cos(y)-1)", hint: "1 + dy/dx = cos(y) dy/dx. Collect dy/dx terms.", difficulty: "challenge" },
    { id: 17, question: "Find dy/dx for y^3 - x^3 = 9.", correctAnswer: "x^2/y^2", hint: "-3x^2 + 3y^2 dy/dx = 0.", difficulty: "easy" },
    { id: 18, question: "Find dy/dx for x^2 + y = x*y.", correctAnswer: "(2x-y)/(x-1)", hint: "Differentiate: 2x + dy/dx = y + x dy/dx. Solve.", difficulty: "medium" },
    { id: 19, question: "Find dy/dx for sqrt(x) + sqrt(y) = 4.", correctAnswer: "-sqrt(y)/sqrt(x)", hint: "1/(2sqrt(x)) + 1/(2sqrt(y)) dy/dx = 0.", difficulty: "medium" },
    { id: 20, question: "Find dy/dx for sin(x)*cos(y) = 1.", correctAnswer: "cos(x)*cos(y)/(sin(x)*sin(y))", hint: "Differentiate: cos(x)cos(y) + sin(x)(-sin(y)) dy/dx = 0.", difficulty: "challenge" },
    { id: 21, question: "For x^2 + y^2 = 25, find d^2y/dx^2.", correctAnswer: "-25/y^3", hint: "First: dy/dx = -x/y. Differentiate again.", difficulty: "challenge" },
    { id: 22, question: "Find dy/dx for e^y = x. (Treat e^y as a chain rule application.)", correctAnswer: "1/e^y", hint: "e^y * dy/dx = 1, so dy/dx = 1/e^y.", difficulty: "challenge" },
    { id: 23, question: "Find dy/dx for y^2 + x = 5 at the point (4, 1).", correctAnswer: "-1/2", hint: "2y dy/dx + 1 = 0; solve for dy/dx, then plug in y=1.", difficulty: "medium" },
    { id: 24, question: "Find dy/dx for x*y^3 + x^3*y = 4.", correctAnswer: "-(y^3 + 3x^2*y)/(3x*y^2 + x^3)", hint: "Product rule on each term, then factor dy/dx.", difficulty: "challenge" },
    { id: 25, question: "Find dy/dx for 3x^2 - y^2 = 1.", correctAnswer: "3x/y", hint: "6x - 2y dy/dx = 0.", difficulty: "easy" },
  ],
  quiz: [
    { id: 1, question: "Find dy/dx for x^2 + y^2 = 9.", correctAnswer: "-x/y", hint: "Differentiate both sides: 2x + 2y dy/dx = 0.", difficulty: "easy" },
    { id: 2, question: "Find dy/dx for x^3 + y^3 = 1.", correctAnswer: "-x^2/y^2", hint: "3x^2 + 3y^2 dy/dx = 0.", difficulty: "easy" },
    { id: 3, question: "Find dy/dx for xy = 10.", correctAnswer: "-y/x", hint: "Product rule: y + x dy/dx = 0.", difficulty: "easy" },
    { id: 4, question: "Find dy/dx for x^2 + xy + y^2 = 3.", correctAnswer: "-(2x+y)/(x+2y)", hint: "Differentiate each term, including xy with product rule.", difficulty: "medium" },
    { id: 5, question: "Find the slope of x^2 + y^2 = 25 at the point (-4, 3).", correctAnswer: "4/3", hint: "dy/dx = -x/y; plug in (-4, 3).", difficulty: "medium" },
    { id: 6, question: "Find dy/dx for 3x^2 + 4y^2 = 7.", correctAnswer: "-3x/(4y)", hint: "6x + 8y dy/dx = 0.", difficulty: "easy" },
    { id: 7, question: "Find dy/dx for y^4 = x.", correctAnswer: "1/(4y^3)", hint: "4y^3 dy/dx = 1.", difficulty: "medium" },
    { id: 8, question: "Find dy/dx for x^2*y = 8.", correctAnswer: "-2y/x", hint: "Product rule: 2xy + x^2 dy/dx = 0.", difficulty: "medium" },
    { id: 9, question: "Find the slope of x^2 - y^2 = 7 at the point (4, 3).", correctAnswer: "4/3", hint: "dy/dx = x/y; plug in (4, 3).", difficulty: "medium" },
    { id: 10, question: "Find dy/dx for sin(y) = x.", correctAnswer: "1/cos(y)", hint: "cos(y) dy/dx = 1.", difficulty: "medium" },
  ],
};
