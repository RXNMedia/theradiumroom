import type { CourseWeek } from "../types";

export const calculus1Week7: CourseWeek = {
  courseSlug: "calculus-1",
  courseName: "Calculus I",
  week: 7,
  title: "Linear Approximation and Differentials",
  intro:
    "The tangent line to a function at a point is the best linear approximation to the function near that point. This week formalizes that idea with linearization and differentials, then connects it to Newton's method and error estimation in physics and engineering.",
  objectives: [
    "Find the linearization L(x) of a function at a given point.",
    "Use linear approximation to estimate function values near a known point.",
    "Define differentials dx and dy and interpret them geometrically.",
    "Use differentials to estimate errors in measurements.",
    "Understand when linear approximation is accurate and when it breaks down.",
    "Apply linearization to physics formulas involving small changes.",
  ],
  sections: [
    {
      heading: "1. The Tangent Line as an Approximation",
      body: "Near x = a, a smooth function looks like its tangent line.\n\nThe tangent line at x = a has equation:\ny = f(a) + f'(a)(x - a)\n\nFor x close to a, f(x) is approximately equal to this line.\n\nThis is the linear approximation or linearization of f at x = a.",
    },
    {
      heading: "2. The Linearization Formula",
      body: "The linearization of f at x = a is:\nL(x) = f(a) + f'(a)(x - a)\n\nWhen x is near a, f(x) ≈ L(x).\n\nExample:\nLinearize f(x) = sqrt(x) at a = 4.\n\nf(4) = 2, f'(x) = 1/(2*sqrt(x)), f'(4) = 1/4.\n\nL(x) = 2 + (1/4)(x - 4)\n\nEstimate sqrt(4.1) ≈ L(4.1) = 2 + (1/4)(0.1) = 2.025.\nActual: sqrt(4.1) ≈ 2.0248. Very close!",
    },
    {
      heading: "3. More Linearization Examples",
      body: "Example:\nEstimate (1.02)^10 using linearization of f(x) = x^10 at a = 1.\n\nf(1) = 1, f'(x) = 10x^9, f'(1) = 10.\nL(x) = 1 + 10(x - 1).\nL(1.02) = 1 + 10(0.02) = 1.2.\n\nActual: (1.02)^10 ≈ 1.2190. Close for a 2% change.\n\nExample:\nEstimate cube root of 27.3.\nf(x) = x^(1/3) at a = 27.\nf(27) = 3, f'(x) = (1/3)x^(-2/3), f'(27) = 1/27.\nL(x) = 3 + (1/27)(x - 27).\nL(27.3) = 3 + (0.3/27) = 3 + 1/90 ≈ 3.011.",
    },
    {
      heading: "4. Differentials",
      body: "If y = f(x), the differential dy is defined as:\ndy = f'(x) dx\n\nHere dx is an arbitrary small change in x, and dy is the corresponding change in y predicted by the tangent line (not the actual change in f).\n\nThe actual change in y is Delta_y = f(x + dx) - f(x).\n\nFor small dx: Delta_y ≈ dy = f'(x) dx.",
    },
    {
      heading: "5. Using Differentials for Error Estimation",
      body: "Example:\nA sphere has radius measured at r = 10 cm with possible error dr = 0.1 cm. Estimate the error in the computed volume.\n\nV = (4/3)*pi*r^3\ndV = 4*pi*r^2 dr = 4*pi*(100)(0.1) = 40*pi cm^3.\n\nRelative error: dV/V = 3*(dr/r) = 3*(0.1/10) = 0.03 = 3%.\n\nThis is a useful formula in physics: relative error in volume is three times the relative error in radius.",
    },
    {
      heading: "6. Differentials for Area",
      body: "Example:\nA square has side s = 5 cm ± 0.05 cm. Estimate the error in area.\n\nA = s^2\ndA = 2s ds = 2(5)(0.05) = 0.5 cm^2.\n\nRelative error: dA/A = 2*(ds/s) = 2*(0.05/5) = 2%.\n\nNote: doubling the exponent doubles the relative error — area error is twice radius error.",
    },
    {
      heading: "7. Accuracy of Linear Approximation",
      body: "Linear approximation works well when:\n- x is very close to a\n- f does not curve sharply (small second derivative)\n\nThe error in linear approximation is approximately (1/2)*f''(a)*(x - a)^2.\n\nIf f'' is large (strong curvature), linear approximation becomes inaccurate more quickly.",
    },
    {
      heading: "8. Physics Application: Small Angle Approximation",
      body: "For small angles theta (in radians):\nsin(theta) ≈ theta\ncos(theta) ≈ 1\ntan(theta) ≈ theta\n\nThese come from linearizing sin(x) at x = 0:\nL(x) = sin(0) + cos(0)(x - 0) = x.\n\nThe small angle approximation is used everywhere in physics: pendulums, optics, and mechanics.",
    },
    {
      heading: "9. Newton's Method Preview",
      body: "Linear approximation underlies Newton's method for solving f(x) = 0.\n\nStarting with a guess x_0, the next guess is:\nx_1 = x_0 - f(x_0)/f'(x_0)\n\nThis is the x-intercept of the tangent line at x_0. If f is well-behaved, the guesses converge rapidly to the root.",
    },
    {
      heading: "10. Common Mistakes",
      body: "- Confusing dy with Delta_y — dy is the tangent line approximation, Delta_y is the actual change.\n- Forgetting to evaluate f'(a) at the specific point a, not at a general x.\n- Using a point a that is too far from the target x.\n- Sign errors when computing f'(a).",
    },
  ],
  homework: [
    { id: 1, question: "Find the linearization of f(x) = x^2 at a = 3.", correctAnswer: "6x - 9", hint: "L(x) = f(3) + f'(3)(x-3) = 9 + 6(x-3).", difficulty: "easy" },
    { id: 2, question: "Find the linearization of f(x) = sqrt(x) at a = 9.", correctAnswer: "x/6 + 3/2", hint: "f(9)=3, f'(9)=1/6. L(x)=3+(1/6)(x-9).", difficulty: "easy" },
    { id: 3, question: "Use linearization of f(x) = sqrt(x) at a = 25 to estimate sqrt(26).", correctAnswer: "51/10", hint: "L(26) = 5 + (1/10)(1) = 5.1.", difficulty: "easy" },
    { id: 4, question: "Use linearization of f(x) = x^(1/3) at a = 8 to estimate the cube root of 9.", correctAnswer: "25/12", hint: "f(8)=2, f'(8)=1/12. L(9)=2+(1/12)(1).", difficulty: "medium" },
    { id: 5, question: "Find dy for f(x) = x^3 when x = 2, dx = 0.1.", correctAnswer: "1.2", hint: "dy = f'(x) dx = 3x^2 * 0.1 = 3(4)(0.1) = 1.2.", difficulty: "easy" },
    { id: 6, question: "Find dy for f(x) = sin(x) when x = 0, dx = 0.05.", correctAnswer: "0.05", hint: "dy = cos(0) * 0.05 = 1 * 0.05 = 0.05.", difficulty: "easy" },
    { id: 7, question: "A circle has radius 8 cm ± 0.2 cm. Estimate the error in area.", correctAnswer: "3.2*pi", hint: "A = pi*r^2; dA = 2*pi*r*dr = 2*pi*8*0.2.", difficulty: "medium" },
    { id: 8, question: "A sphere has radius 5 cm ± 0.1 cm. Estimate the relative error in volume.", correctAnswer: "0.06", hint: "Relative error = 3 dr/r = 3(0.1/5) = 0.06.", difficulty: "medium" },
    { id: 9, question: "Estimate (0.99)^5 using linearization of f(x)=x^5 at a=1.", correctAnswer: "0.95", hint: "f(1)=1, f'(1)=5. L(0.99)=1+5(-0.01)=0.95.", difficulty: "easy" },
    { id: 10, question: "Estimate sin(0.1) using the linearization of sin(x) at a=0.", correctAnswer: "0.1", hint: "L(x) = x at a=0. sin(0.1) ≈ 0.1.", difficulty: "easy" },
    { id: 11, question: "Estimate cos(0.05) using linearization of cos(x) at a=0.", correctAnswer: "1", hint: "L(x) = 1 - 0*x = 1 (since sin(0)=0). cos(0.05) ≈ 1.", difficulty: "easy" },
    { id: 12, question: "Find dy for f(x) = 3x^2 + x when dx = 0.01 at x = 4.", correctAnswer: "0.25", hint: "dy = (6x+1) dx = (25)(0.01) = 0.25.", difficulty: "medium" },
    { id: 13, question: "Find the linearization of f(x) = 1/x at a = 2.", correctAnswer: "-x/4 + 1", hint: "f(2)=1/2, f'(2)=-1/4. L(x)=1/2-(1/4)(x-2).", difficulty: "medium" },
    { id: 14, question: "Use the linearization of 1/x at a=2 to estimate 1/2.1.", correctAnswer: "19/40", hint: "L(2.1) = 1/2 - (1/4)(0.1) = 0.5 - 0.025 = 0.475.", difficulty: "medium" },
    { id: 15, question: "Find the linearization of f(x) = tan(x) at a = 0.", correctAnswer: "x", hint: "f(0)=0, f'(0)=sec^2(0)=1. L(x) = 0 + 1(x) = x.", difficulty: "easy" },
    { id: 16, question: "If the radius of a cylinder (fixed height h=10) has error dr=0.05 at r=4, estimate the error in volume.", correctAnswer: "4*pi", hint: "V = pi*r^2*h; dV = 2*pi*r*h*dr = 2*pi*4*10*0.05.", difficulty: "medium" },
    { id: 17, question: "Estimate sqrt(4.2) using the linearization of sqrt(x) at a=4.", correctAnswer: "2.05", hint: "L(x)=2+(1/4)(x-4). L(4.2)=2+0.05.", difficulty: "easy" },
    { id: 18, question: "Find dy for y = cos(x) at x = pi/2, dx = 0.02.", correctAnswer: "-0.02", hint: "dy = -sin(x) dx = -sin(pi/2)(0.02) = -0.02.", difficulty: "medium" },
    { id: 19, question: "The relative error in r is 2%. What is the relative error in r^3?", correctAnswer: "6%", hint: "Relative error multiplies by the exponent: 3 * 2% = 6%.", difficulty: "medium" },
    { id: 20, question: "Use linearization to estimate (8.01)^(1/3) given f(x)=x^(1/3) at a=8.", correctAnswer: "2.000833", hint: "L(x)=2+(1/12)(x-8). L(8.01)=2+0.01/12.", difficulty: "medium" },
    { id: 21, question: "Find the linearization of f(x) = ln(x) at a = 1. (Use d/dx[ln x] = 1/x.)", correctAnswer: "x - 1", hint: "f(1)=0, f'(1)=1. L(x)=0+1*(x-1)=x-1.", difficulty: "medium" },
    { id: 22, question: "Use the linearization of ln(x) at a=1 to estimate ln(1.05).", correctAnswer: "0.05", hint: "L(1.05)=1.05-1=0.05.", difficulty: "easy" },
    { id: 23, question: "A square's side is measured at 10 cm ± 0.3 cm. Estimate the error in the area.", correctAnswer: "6", hint: "A=s^2; dA=2s ds=2(10)(0.3)=6.", difficulty: "easy" },
    { id: 24, question: "Find the linearization of f(x) = x^4 at a = 2.", correctAnswer: "32x - 48", hint: "f(2)=16, f'(2)=4*8=32. L(x)=16+32(x-2).", difficulty: "medium" },
    { id: 25, question: "Estimate (1.98)^4 using linearization at a=2.", correctAnswer: "15.36", hint: "L(1.98) = 16+32(-0.02)=16-0.64=15.36.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "Find the linearization of f(x) = x^3 at a = 2.", correctAnswer: "12x - 16", hint: "f(2)=8, f'(2)=12. L(x)=8+12(x-2).", difficulty: "medium" },
    { id: 2, question: "Use linearization of sqrt(x) at a=16 to estimate sqrt(17).", correctAnswer: "33/8", hint: "L(x)=4+(1/8)(x-16). L(17)=4+1/8.", difficulty: "easy" },
    { id: 3, question: "Find dy for y = x^4 when x = 1, dx = 0.02.", correctAnswer: "0.08", hint: "dy = 4x^3 dx = 4(1)(0.02) = 0.08.", difficulty: "easy" },
    { id: 4, question: "Estimate sin(pi/6 + 0.01) using linearization. (sin(pi/6)=1/2, cos(pi/6)=sqrt(3)/2.)", correctAnswer: "1/2 + 0.01*sqrt(3)/2", hint: "L(x) = sin(a) + cos(a)(x-a). Plug in a=pi/6, x=pi/6+0.01.", difficulty: "challenge" },
    { id: 5, question: "A cube's side is 6 cm ± 0.1 cm. Estimate error in volume.", correctAnswer: "10.8", hint: "V=s^3; dV=3s^2 ds=3(36)(0.1).", difficulty: "medium" },
    { id: 6, question: "Estimate (0.98)^3 using linearization at a=1.", correctAnswer: "0.94", hint: "f(x)=x^3, f'(1)=3. L(0.98)=1+3(-0.02)=0.94.", difficulty: "easy" },
    { id: 7, question: "Find the relative error in area A = pi*r^2 if the relative error in r is 1%.", correctAnswer: "2%", hint: "Relative error in A is 2 times relative error in r.", difficulty: "easy" },
    { id: 8, question: "Find the linearization of f(x) = 1/sqrt(x) at a = 4.", correctAnswer: "-x/16 + 3/8", hint: "f(4)=1/2, f'(4)=-1/(2*(4)^(3/2))=-1/16. L(x)=1/2-(1/16)(x-4).", difficulty: "medium" },
    { id: 9, question: "Use linearization of 1/x at a=5 to estimate 1/5.2.", correctAnswer: "0.192", hint: "f(5)=1/5, f'(5)=-1/25. L(5.2)=0.2-(0.2/25)=0.2-0.008=0.192.", difficulty: "medium" },
    { id: 10, question: "State what dy = f'(x) dx approximates geometrically.", correctAnswer: "the change in y along the tangent line", hint: "dy is the tangent line's rise for a given run dx.", difficulty: "easy" },
  ],
};
