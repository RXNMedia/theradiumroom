import type { CourseWeek } from "../types";

export const calculus1Week4: CourseWeek = {
  courseSlug: "calculus-1",
  courseName: "Calculus I",
  week: 4,
  title: "Derivatives of Trigonometric Functions",
  intro:
    "This week covers the derivatives of all six trigonometric functions, their derivations using limits, and applications in physics involving oscillation, waves, and circular motion. Students practice chaining trig derivatives with the chain rule.",
  objectives: [
    "Derive the derivative of sin(x) using the limit definition.",
    "State and apply the derivatives of all six trig functions.",
    "Combine trig derivatives with the chain, product, and quotient rules.",
    "Differentiate functions like sin(2x), cos(x^2), and tan(3x).",
    "Apply trig derivatives to find slopes and tangent lines.",
    "Recognize trig derivatives in physics contexts (waves, oscillations).",
  ],
  sections: [
    {
      heading: "1. Why Trig Functions Matter",
      body: "Trigonometric functions describe waves, oscillations, and circular motion. The position of a pendulum, the height of a wave, and the voltage in an AC circuit all involve sin and cos. To work with these in calculus, we need their derivatives.",
    },
    {
      heading: "2. Derivative of sin(x)",
      body: "Using the limit definition and two special limits:\nlim h->0 sin(h)/h = 1\nlim h->0 (cos(h) - 1)/h = 0\n\nWe can show:\nd/dx [sin(x)] = cos(x)\n\nThis means the slope of y = sin(x) at any point x equals cos(x).",
    },
    {
      heading: "3. Derivative of cos(x)",
      body: "Similarly:\nd/dx [cos(x)] = -sin(x)\n\nNotice the negative sign. Where cos is decreasing (between 0 and pi), its slope is negative, which matches -sin(x) > 0 on (0, pi)... wait — let's be careful.\n\nsin(x) is positive on (0, pi), so -sin(x) is negative on (0, pi). And cos is indeed decreasing from 1 to -1 on (0, pi). The negative sign is correct.",
    },
    {
      heading: "4. All Six Trig Derivatives",
      body: "d/dx [sin(x)] = cos(x)\nd/dx [cos(x)] = -sin(x)\nd/dx [tan(x)] = sec^2(x)\nd/dx [csc(x)] = -csc(x)cot(x)\nd/dx [sec(x)] = sec(x)tan(x)\nd/dx [cot(x)] = -csc^2(x)\n\nThe top three (sin, cos, tan) are the most important. The bottom three (csc, sec, cot) come from the quotient rule applied to their definitions.",
    },
    {
      heading: "5. Chain Rule with Trig Functions",
      body: "When the argument is not just x, apply the chain rule.\n\nd/dx [sin(g(x))] = cos(g(x)) * g'(x)\n\nExamples:\n- d/dx [sin(2x)] = cos(2x) * 2 = 2cos(2x)\n- d/dx [cos(x^2)] = -sin(x^2) * 2x = -2x sin(x^2)\n- d/dx [tan(3x)] = sec^2(3x) * 3 = 3sec^2(3x)",
    },
    {
      heading: "6. Product Rule with Trig Functions",
      body: "Example:\nDifferentiate h(x) = x * sin(x).\n\nf(x) = x, f'(x) = 1.\ng(x) = sin(x), g'(x) = cos(x).\n\nh'(x) = 1 * sin(x) + x * cos(x) = sin(x) + x cos(x).\n\nExample:\nDifferentiate h(x) = x^2 * cos(x).\n\nh'(x) = 2x cos(x) + x^2(-sin(x)) = 2x cos(x) - x^2 sin(x).",
    },
    {
      heading: "7. Quotient Rule with Trig Functions",
      body: "Example:\nDifferentiate h(x) = sin(x) / x.\n\nf = sin(x), f' = cos(x). g = x, g' = 1.\n\nh'(x) = [cos(x) * x - sin(x) * 1] / x^2 = (x cos(x) - sin(x)) / x^2.\n\nExample:\nDifferentiate tan(x) = sin(x)/cos(x) using the quotient rule.\n\nh'(x) = [cos(x)*cos(x) - sin(x)*(-sin(x))] / cos^2(x)\n= [cos^2(x) + sin^2(x)] / cos^2(x)\n= 1 / cos^2(x) = sec^2(x).",
    },
    {
      heading: "8. Tangent Lines to Trig Curves",
      body: "Example:\nFind the tangent line to y = sin(x) at x = pi/2.\n\nPoint: (pi/2, sin(pi/2)) = (pi/2, 1).\nSlope: y' = cos(pi/2) = 0.\n\nThe tangent line is horizontal: y = 1.\n\nExample:\nFind the slope of y = cos(x) at x = pi/3.\n\ny' = -sin(x), so slope = -sin(pi/3) = -sqrt(3)/2.",
    },
    {
      heading: "9. Physics: Simple Harmonic Motion",
      body: "A mass on a spring has position:\nx(t) = A cos(wt)\n\nwhere A is the amplitude and w is the angular frequency.\n\nVelocity:\nv(t) = x'(t) = -Aw sin(wt)\n\nAcceleration:\na(t) = v'(t) = -Aw^2 cos(wt) = -w^2 x(t)\n\nThis last equation, a = -w^2 x, is the defining equation of simple harmonic motion.",
    },
    {
      heading: "10. Common Mistakes",
      body: "- Writing d/dx[cos(x)] = sin(x) (missing the negative sign).\n- Forgetting to multiply by the inner derivative in chain rule applications.\n- Confusing sec^2(x) and sec(x)tan(x) — remember tan's derivative is sec^2(x).\n- Writing d/dx[sin^2(x)] as 2sin(x) without the chain rule multiply — correct answer is 2sin(x)cos(x).",
    },
  ],
  homework: [
    { id: 1, question: "Differentiate f(x) = sin(x) + cos(x).", correctAnswer: "cos(x) - sin(x)", hint: "Differentiate each term separately.", difficulty: "easy" },
    { id: 2, question: "Differentiate f(x) = 3sin(x).", correctAnswer: "3cos(x)", hint: "Constant multiple of sin(x).", difficulty: "easy" },
    { id: 3, question: "Differentiate f(x) = cos(2x).", correctAnswer: "-2sin(2x)", hint: "Chain rule: derivative of cos is -sin, inner derivative is 2.", difficulty: "easy" },
    { id: 4, question: "Differentiate f(x) = sin(3x).", correctAnswer: "3cos(3x)", hint: "Chain rule: derivative of sin is cos, inner derivative is 3.", difficulty: "easy" },
    { id: 5, question: "Differentiate f(x) = tan(x).", correctAnswer: "sec^2(x)", hint: "Standard trig derivative.", difficulty: "easy" },
    { id: 6, question: "Differentiate f(x) = sin(x^2).", correctAnswer: "2x*cos(x^2)", hint: "Chain rule: outer sin becomes cos, inner derivative is 2x.", difficulty: "medium" },
    { id: 7, question: "Differentiate f(x) = cos(x^3).", correctAnswer: "-3x^2*sin(x^3)", hint: "Chain rule: -sin(x^3) times 3x^2.", difficulty: "medium" },
    { id: 8, question: "Differentiate f(x) = x*sin(x).", correctAnswer: "sin(x) + x*cos(x)", hint: "Product rule: f=x, g=sin(x).", difficulty: "easy" },
    { id: 9, question: "Differentiate f(x) = x^2*cos(x).", correctAnswer: "2x*cos(x) - x^2*sin(x)", hint: "Product rule: f=x^2, g=cos(x).", difficulty: "medium" },
    { id: 10, question: "Differentiate f(x) = sin(x)/x.", correctAnswer: "(x*cos(x) - sin(x))/x^2", hint: "Quotient rule: f=sin(x), g=x.", difficulty: "medium" },
    { id: 11, question: "Differentiate f(x) = tan(2x).", correctAnswer: "2*sec^2(2x)", hint: "Chain rule with tan derivative.", difficulty: "easy" },
    { id: 12, question: "Differentiate f(x) = sec(x).", correctAnswer: "sec(x)*tan(x)", hint: "Standard derivative.", difficulty: "easy" },
    { id: 13, question: "Differentiate f(x) = sin(x)*cos(x).", correctAnswer: "cos^2(x) - sin^2(x)", hint: "Product rule. Alternatively, sin(x)cos(x) = (1/2)sin(2x).", difficulty: "medium" },
    { id: 14, question: "Differentiate f(x) = sin^2(x).", correctAnswer: "2*sin(x)*cos(x)", hint: "Write as [sin(x)]^2 and use chain rule.", difficulty: "medium" },
    { id: 15, question: "Differentiate f(x) = cos^2(x).", correctAnswer: "-2*sin(x)*cos(x)", hint: "Chain rule: 2cos(x) times derivative of cos(x).", difficulty: "medium" },
    { id: 16, question: "Find the slope of y = sin(x) at x = 0.", correctAnswer: "1", hint: "y' = cos(x), and cos(0) = 1.", difficulty: "easy" },
    { id: 17, question: "Find the slope of y = cos(x) at x = pi.", correctAnswer: "0", hint: "y' = -sin(x), and sin(pi) = 0.", difficulty: "easy" },
    { id: 18, question: "If x(t) = cos(4t), find the velocity v(t).", correctAnswer: "-4*sin(4t)", hint: "Differentiate with respect to t using the chain rule.", difficulty: "medium" },
    { id: 19, question: "Differentiate f(x) = tan(x^2).", correctAnswer: "2x*sec^2(x^2)", hint: "Chain rule: sec^2(x^2) times 2x.", difficulty: "medium" },
    { id: 20, question: "Differentiate f(x) = x*cos(x) - sin(x).", correctAnswer: "-x*sin(x)", hint: "Product rule on x*cos(x) gives cos(x) - x*sin(x), then subtract cos(x).", difficulty: "challenge" },
    { id: 21, question: "Differentiate f(x) = sin(5x) + cos(3x).", correctAnswer: "5*cos(5x) - 3*sin(3x)", hint: "Chain rule on each term.", difficulty: "easy" },
    { id: 22, question: "Differentiate f(x) = cot(x).", correctAnswer: "-csc^2(x)", hint: "Standard trig derivative.", difficulty: "easy" },
    { id: 23, question: "Find f'(pi/4) for f(x) = tan(x).", correctAnswer: "2", hint: "f'(x) = sec^2(x). sec(pi/4) = sqrt(2), so sec^2(pi/4) = 2.", difficulty: "medium" },
    { id: 24, question: "Differentiate f(x) = cos(sqrt(x)).", correctAnswer: "-sin(sqrt(x))/(2*sqrt(x))", hint: "Chain rule: outer cos becomes -sin, inner derivative of sqrt(x) is 1/(2sqrt(x)).", difficulty: "challenge" },
    { id: 25, question: "Differentiate f(x) = sin(x) / (1 + cos(x)).", correctAnswer: "1/(1+cos(x))", hint: "Quotient rule. The numerator simplifies using sin^2+cos^2=1.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Find d/dx[sin(x)].", correctAnswer: "cos(x)", hint: "Standard trig derivative.", difficulty: "easy" },
    { id: 2, question: "Find d/dx[cos(x)].", correctAnswer: "-sin(x)", hint: "Standard trig derivative — note the negative sign.", difficulty: "easy" },
    { id: 3, question: "Differentiate f(x) = sin(4x).", correctAnswer: "4*cos(4x)", hint: "Chain rule: cos(4x) times inner derivative 4.", difficulty: "easy" },
    { id: 4, question: "Differentiate f(x) = cos(x^2).", correctAnswer: "-2x*sin(x^2)", hint: "Chain rule: -sin(x^2) times 2x.", difficulty: "medium" },
    { id: 5, question: "Find d/dx[tan(x)].", correctAnswer: "sec^2(x)", hint: "Derive it or memorize it.", difficulty: "easy" },
    { id: 6, question: "Differentiate f(x) = x*sin(x).", correctAnswer: "sin(x) + x*cos(x)", hint: "Product rule.", difficulty: "medium" },
    { id: 7, question: "Differentiate f(x) = sin^2(x) + cos^2(x).", correctAnswer: "0", hint: "This equals 1 (Pythagorean identity), so the derivative is 0.", difficulty: "medium" },
    { id: 8, question: "Find the slope of y = tan(x) at x = 0.", correctAnswer: "1", hint: "y' = sec^2(x). sec(0) = 1, so sec^2(0) = 1.", difficulty: "easy" },
    { id: 9, question: "If x(t) = 3sin(2t), find v(t).", correctAnswer: "6*cos(2t)", hint: "Differentiate using chain rule.", difficulty: "medium" },
    { id: 10, question: "Differentiate f(x) = tan(x^2).", correctAnswer: "2x*sec^2(x^2)", hint: "Chain rule: sec^2(x^2) times 2x.", difficulty: "medium" },
  ],
};
