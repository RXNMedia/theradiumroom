import type { CourseWeek } from "../types";

export const precalculusWeek12: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 12,
  title: "Limits Preview and Calculus Readiness",
  intro:
    "This final week is the bridge to Calculus I. You have spent eleven weeks building the algebra, graphing, and trigonometry that calculus requires. Now you get an honest preview of limits — the definition, how to evaluate them numerically and algebraically, and the intuition of what happens when x approaches a value without reaching it. Students who understand this week enter Calculus I with a significant advantage.",
  objectives: [
    "Understand the informal definition of a limit and what it means for x to approach a value.",
    "Evaluate limits numerically using tables of values.",
    "Evaluate limits graphically.",
    "Evaluate limits algebraically by direct substitution.",
    "Recognize and resolve indeterminate forms by factoring.",
    "Understand the concept of continuity and how limits relate to it.",
    "Estimate instantaneous rate of change as the limit of average rates of change.",
    "Summarize the prerequisite algebra and trig skills for Calculus I.",
  ],
  sections: [
    {
      heading: "1. The Idea of a Limit",
      body:
        "A limit asks: what value does f(x) approach as x gets close to some number a?\n\nWe write: lim x->a f(x) = L.\n\nImportant: we are NOT asking what f(a) equals. We ask what the OUTPUT approaches as the INPUT gets close to a.\n\nExample: f(x) = x + 3. As x approaches 2, f(x) approaches 5.\nlim x->2 (x + 3) = 5.\n\nThis is obvious for polynomial functions. Limits become interesting when f(a) is undefined or when there is a hole or jump in the graph.",
      type: "concept",
    },
    {
      heading: "2. Evaluating Limits Numerically",
      body:
        "Build a table of values with x approaching a from both sides.\n\nExample: Estimate lim x->2 (x^2 - 4)/(x - 2).\n\nx values: 1.9, 1.99, 1.999, 2.001, 2.01, 2.1\nf(x) values: 3.9, 3.99, 3.999, 4.001, 4.01, 4.1\n\nThe outputs approach 4 from both sides. So lim x->2 (x^2-4)/(x-2) = 4.\n\nNote: at x=2, the function is 0/0 (undefined). But the LIMIT still exists because the function approaches a value.",
      type: "example",
    },
    {
      heading: "3. One-Sided Limits",
      body:
        "Left-hand limit: lim x->a^(-) f(x) — approaching a from the left (values less than a).\nRight-hand limit: lim x->a^(+) f(x) — approaching a from the right (values greater than a).\n\nThe two-sided limit lim x->a f(x) exists if and only if both one-sided limits are equal.\n\nExample: f(x) = {x + 1 if x < 2; x^2 - 1 if x >= 2}.\nLeft: lim x->2^(-) = 2 + 1 = 3.\nRight: lim x->2^(+) = 4 - 1 = 3.\nTwo-sided limit exists: lim x->2 f(x) = 3.\n\nBut f(2) = 4 - 1 = 3 as well. So the function IS continuous at x=2.",
      type: "example",
    },
    {
      heading: "4. Direct Substitution",
      body:
        "For polynomial and rational functions (where the denominator is not zero), simply substitute.\n\nExample 1: lim x->3 (x^2 + 2x - 1).\nSubstitute: 9 + 6 - 1 = 14.\n\nExample 2: lim x->1 (x^3 - x)/(x + 1).\nSubstitute: (1 - 1)/2 = 0/2 = 0.\n\nExample 3: lim x->-2 (x^2 + 3x + 2)/(x + 2).\nSubstitute: (4 - 6 + 2)/0 = 0/0. Indeterminate form. Need more work.",
      type: "example",
    },
    {
      heading: "5. Resolving 0/0 by Factoring",
      body:
        "When direct substitution gives 0/0, factor and cancel.\n\nExample 1: lim x->2 (x^2 - 4)/(x - 2).\nFactor: (x-2)(x+2)/(x-2) = x+2 (for x not equal 2).\nSubstitute: 2 + 2 = 4.\n\nExample 2: lim x->-2 (x^2 + 3x + 2)/(x + 2).\nFactor numerator: (x+2)(x+1)/(x+2) = x+1.\nSubstitute: -2 + 1 = -1.\n\nExample 3: lim x->1 (x^3 - 1)/(x - 1).\nFactor: (x-1)(x^2+x+1)/(x-1) = x^2+x+1.\nSubstitute: 1 + 1 + 1 = 3.",
      type: "example",
    },
    {
      heading: "6. Limits at Infinity",
      body:
        "lim x->infinity f(x) describes the end behavior of f(x).\n\nFor rational functions:\n- If degree of numerator < denominator: limit is 0.\n- If degrees are equal: limit is ratio of leading coefficients.\n- If degree of numerator > denominator: limit is ±infinity (no finite limit).\n\nExample 1: lim x->inf (3x^2)/(x^2 + 1).\nDivide numerator and denominator by x^2: 3/(1 + 1/x^2) -> 3/1 = 3.\n\nExample 2: lim x->inf (5x + 1)/(x^2 - 3).\nDivide by x^2: (5/x + 1/x^2)/(1 - 3/x^2) -> 0/1 = 0.",
      type: "example",
    },
    {
      heading: "7. Continuity",
      body:
        "A function f is continuous at x = a if three conditions hold:\n1. f(a) is defined.\n2. lim x->a f(x) exists.\n3. lim x->a f(x) = f(a).\n\nIf any condition fails, f has a discontinuity at a.\n\nTypes of discontinuity:\n- Removable (hole): lim exists but f(a) is undefined or different. You can 'remove' it by redefining f(a).\n- Jump: left and right limits exist but are not equal.\n- Infinite: the limit is ±infinity (vertical asymptote).\n\nPolynomials are continuous everywhere. Rational functions are continuous on their domain.",
      type: "concept",
    },
    {
      heading: "8. Instantaneous Rate of Change",
      body:
        "Average rate of change of f on [a, a+h]:\nARC = (f(a+h) - f(a))/h.\n\nAs h approaches 0, this becomes the instantaneous rate of change — the derivative.\n\nExample: f(x) = x^2. Find the average rate of change from x=2 to x=2+h.\nf(2) = 4, f(2+h) = (2+h)^2 = 4 + 4h + h^2.\nARC = (4 + 4h + h^2 - 4)/h = (4h + h^2)/h = 4 + h.\n\nAs h->0, ARC approaches 4. So the instantaneous rate of change at x=2 is 4.\n\nThis is exactly what calculus does: lim h->0 (f(a+h)-f(a))/h = f'(a).",
      type: "example",
    },
    {
      heading: "9. Algebra Review for Calculus",
      body:
        "Calculus I assumes mastery of these Pre-Calculus skills:\n\n1. Factoring: trinomials, difference of squares, sum/difference of cubes.\n2. Simplifying rational expressions.\n3. Exponent rules (especially negative and fractional exponents).\n4. Solving equations (linear, quadratic, rational, exponential, logarithmic).\n5. Function composition and inverses.\n6. Graphing: lines, parabolas, exponentials, logs.\n7. Trig values for 30°, 45°, 60° and their quadrant analogs.\n8. Pythagorean and reciprocal identities.\n\nWeak algebra is the #1 reason students struggle in Calculus I — not the calculus itself.",
      type: "concept",
    },
    {
      heading: "10. Trig Review for Calculus",
      body:
        "Calculus I uses trig in:\n- Derivatives of sin(x) and cos(x) (you will need to know d/dx sin(x) = cos(x) and d/dx cos(x) = -sin(x)).\n- Integration: integrals of trig functions.\n- Related rates problems with angles.\n- Trig substitution in integration (Calculus II).\n\nBefore starting Calculus I, you should be able to:\n- State sin, cos, tan for 0°, 30°, 45°, 60°, 90°, and their quadrant analogs, from memory.\n- Apply Pythagorean identities without hesitation.\n- Graph y = sin(x) and y = cos(x) and state their key features.",
      type: "concept",
    },
    {
      heading: "11. What's Next: Calculus I",
      body:
        "Calculus I topics in order:\n1. Limits (formal definition, properties, L'Hôpital's rule).\n2. Derivatives (limit definition, power rule, product/quotient/chain rules).\n3. Applications of derivatives (optimization, related rates, curve sketching).\n4. Antiderivatives and integration.\n5. The Fundamental Theorem of Calculus (connecting derivatives and integrals).\n\nThe most common student mistake: underestimating how much algebra and trig you need during calculus. The calculus concepts are not that hard. The algebra errors on every step cost points.\n\nYou are now ready. The foundation is solid.",
      type: "summary",
    },
  ],
  homework: [
    { id: 1, question: "Evaluate lim x->4 (2x + 3) by direct substitution.", correctAnswer: "11", hint: "2(4)+3.", difficulty: "easy" },
    { id: 2, question: "Evaluate lim x->-1 (x^2 - 3x + 1) by direct substitution.", correctAnswer: "5", hint: "1+3+1=5.", difficulty: "easy" },
    { id: 3, question: "Use a table to estimate lim x->0 (sin(x)/x). (Use x = 0.1, 0.01, 0.001 in radians.)", correctAnswer: "1", hint: "sin(0.1)/0.1 ≈ 0.9983, approaches 1.", difficulty: "medium" },
    { id: 4, question: "Evaluate lim x->3 (x^2 - 9)/(x - 3).", correctAnswer: "6", hint: "Factor: (x-3)(x+3)/(x-3) = x+3. Substitute x=3.", difficulty: "easy" },
    { id: 5, question: "Evaluate lim x->-1 (x^2 + 2x + 1)/(x + 1).", correctAnswer: "0", hint: "Numerator = (x+1)^2. Cancel one (x+1). Result: x+1 -> 0.", difficulty: "easy" },
    { id: 6, question: "Evaluate lim x->2 (x^3 - 8)/(x - 2).", correctAnswer: "12", hint: "x^3-8=(x-2)(x^2+2x+4). At x=2: 4+4+4=12.", difficulty: "medium" },
    { id: 7, question: "Evaluate lim x->infinity (5x^2 - 3)/(2x^2 + 1).", correctAnswer: "5/2", hint: "Same degree. Ratio of leading coefficients.", difficulty: "easy" },
    { id: 8, question: "Evaluate lim x->infinity (4x + 1)/(x^2 - 3).", correctAnswer: "0", hint: "Numerator degree (1) < denominator degree (2).", difficulty: "easy" },
    { id: 9, question: "Evaluate lim x->infinity (x^3 - 2x)/(3x^2 + 1).", correctAnswer: "infinity", hint: "Numerator degree (3) > denominator degree (2). Limit is infinity.", difficulty: "medium" },
    { id: 10, question: "Is f(x) = (x^2-1)/(x-1) continuous at x=1? Explain.", correctAnswer: "no; f(1) is undefined, so it has a removable discontinuity (hole at x=1)", hint: "f(1) = 0/0 is undefined, even though the limit exists (= 2).", difficulty: "medium" },
    { id: 11, question: "For f(x) = {x^2 if x<1; 2x-1 if x>=1}, is f continuous at x=1? Show the check.", correctAnswer: "yes; left limit=1, right limit=1, f(1)=1. All three equal.", hint: "Left: 1^2=1. Right: 2(1)-1=1. f(1)=1.", difficulty: "medium" },
    { id: 12, question: "For f(x) = {x+3 if x<2; x^2 if x>2} and f(2) undefined, classify the discontinuity at x=2.", correctAnswer: "jump discontinuity; left limit=5, right limit=4", hint: "Left: 2+3=5. Right: 2^2=4. Different, so jump.", difficulty: "medium" },
    { id: 13, question: "Find the average rate of change of f(x) = x^2 + 1 from x=1 to x=1+h, and state what it approaches as h->0.", correctAnswer: "ARC = 2+h; approaches 2 as h->0", hint: "f(1+h)=(1+h)^2+1=1+2h+h^2+1. Subtract f(1)=2: 2h+h^2. Divide by h: 2+h.", difficulty: "medium" },
    { id: 14, question: "Find the instantaneous rate of change (limit) of f(x) = 3x^2 at x=2.", correctAnswer: "12", hint: "ARC = [3(2+h)^2-12]/h = [12h+3h^2]/h = 12+3h. As h->0: 12.", difficulty: "challenge" },
    { id: 15, question: "Evaluate lim x->0 (sqrt(x+4) - 2)/x by multiplying by the conjugate.", correctAnswer: "1/4", hint: "Multiply by (sqrt(x+4)+2): numerator = x. Result = 1/(sqrt(x+4)+2) -> 1/4.", difficulty: "challenge" },
    { id: 16, question: "Factor and simplify: (x^2 + x - 6)/(x - 2).", correctAnswer: "x + 3 (for x not equal 2)", hint: "Numerator: (x+3)(x-2). Cancel (x-2).", difficulty: "easy" },
    { id: 17, question: "What is lim x->0 (1-cos(x))/x? (State the answer — this is a standard calculus limit.)", correctAnswer: "0", hint: "This is one of the two fundamental trig limits. The other is sin(x)/x -> 1.", difficulty: "medium" },
    { id: 18, question: "Evaluate lim x->3 (x^2 - 5x + 6)/(x^2 - x - 6).", correctAnswer: "1/5", hint: "Factor both: (x-2)(x-3)/((x-3)(x+2)). Cancel. At x=3: 1/5.", difficulty: "medium" },
    { id: 19, question: "Name three skills from Pre-Calculus that you will use every week in Calculus I.", correctAnswer: "factoring, trig values, and function notation (any 3 are acceptable)", hint: "Think about what operations appear in every derivative and integral problem.", difficulty: "easy" },
    { id: 20, question: "Evaluate lim x->pi sin(x).", correctAnswer: "0", hint: "Direct substitution: sin(π)=0.", difficulty: "easy" },
    { id: 21, question: "State the three conditions for a function to be continuous at x=a.", correctAnswer: "f(a) is defined; lim x->a f(x) exists; lim x->a f(x) = f(a)", hint: "All three must hold simultaneously.", difficulty: "easy" },
    { id: 22, question: "Evaluate lim x->1 (x^n - 1)/(x - 1) for positive integer n.", correctAnswer: "n", hint: "Factor x^n-1=(x-1)(x^(n-1)+...+1). At x=1: n terms of 1.", difficulty: "challenge" },
    { id: 23, question: "Find the average rate of change of f(x) = sin(x) from x=0 to x=π/2.", correctAnswer: "2/π", hint: "(sin(π/2)-sin(0))/(π/2-0) = (1-0)/(π/2).", difficulty: "medium" },
    { id: 24, question: "What does lim h->0 (f(x+h)-f(x))/h represent in calculus?", correctAnswer: "the derivative f'(x)", hint: "This is the limit definition of the derivative.", difficulty: "medium" },
    { id: 25, question: "Set up the limit definition of the derivative for f(x) = x^2 at x=3 and evaluate it.", correctAnswer: "lim h->0 ((3+h)^2 - 9)/h = lim h->0 (6h+h^2)/h = lim h->0 (6+h) = 6", hint: "f(3+h)=(3+h)^2=9+6h+h^2. Subtract 9. Divide by h.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Evaluate lim x->5 (x^2 - 25)/(x - 5).", correctAnswer: "10", hint: "Factor: (x-5)(x+5)/(x-5). At x=5: 10.", difficulty: "easy" },
    { id: 2, question: "Evaluate lim x->infinity (3x^3)/(x^3 + 1).", correctAnswer: "3", hint: "Same degree. Leading coefficient ratio.", difficulty: "easy" },
    { id: 3, question: "Is f(x) = 1/(x-2) continuous at x=2?", correctAnswer: "no; infinite discontinuity (vertical asymptote)", hint: "f(2) is undefined and the limit is ±infinity.", difficulty: "easy" },
    { id: 4, question: "Evaluate lim x->0 (x^2 + 3x)/x.", correctAnswer: "3", hint: "Factor x: x(x+3)/x = x+3. At x=0: 3.", difficulty: "easy" },
    { id: 5, question: "Find the average rate of change of f(x) = x^2 - 2x from x=1 to x=3.", correctAnswer: "2", hint: "(f(3)-f(1))/(3-1) = (3-(-1))/2 = 4/2.", difficulty: "medium" },
    { id: 6, question: "What does lim h->0 (sin(h)/h) equal?", correctAnswer: "1", hint: "Fundamental trig limit. Used in deriving d/dx sin(x).", difficulty: "medium" },
    { id: 7, question: "Evaluate lim x->2 (x^3 - 2x^2)/(x - 2).", correctAnswer: "4", hint: "Factor: x^2(x-2)/(x-2)=x^2. At x=2: 4.", difficulty: "medium" },
    { id: 8, question: "For f(x)={x+1 if x<0; x^2+1 if x>=0}, find lim x->0 f(x).", correctAnswer: "1", hint: "Left: 0+1=1. Right: 0+1=1. Limit=1.", difficulty: "medium" },
    { id: 9, question: "Evaluate: lim h->0 ((1+h)^3 - 1)/h.", correctAnswer: "3", hint: "Expand: 1+3h+3h^2+h^3-1=3h+3h^2+h^3. Divide by h: 3+3h+h^2 -> 3.", difficulty: "challenge" },
    { id: 10, question: "What is the derivative of f(x)=x^2 at x=a? (Express as a limit and evaluate.)", correctAnswer: "f'(a) = lim h->0 ((a+h)^2-a^2)/h = 2a", hint: "Expand: (2ah+h^2)/h = 2a+h -> 2a.", difficulty: "challenge" },
  ],
};
