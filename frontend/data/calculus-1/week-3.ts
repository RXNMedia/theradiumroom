import type { CourseWeek } from "../types";

export const calculus1Week3: CourseWeek = {
  courseSlug: "calculus-1",
  courseName: "Calculus I",
  week: 3,
  title: "Derivative Rules: Product, Quotient, and Chain",
  intro:
    "This week equips students with the three essential rules for differentiating composite and combined functions. The product rule, quotient rule, and chain rule together allow differentiation of nearly any function built from elementary pieces.",
  objectives: [
    "State and apply the product rule.",
    "State and apply the quotient rule.",
    "Recognize a composite function and identify its inner and outer parts.",
    "Apply the chain rule to composite functions.",
    "Combine rules when multiple rules are needed in one problem.",
    "Differentiate functions of the form (f(x))^n using the chain rule.",
  ],
  sections: [
    {
      heading: "1. Why We Need More Rules",
      body: "The power rule differentiates x^n easily. But what about x^2 * sin(x), or (x^2 + 1)^10, or (x^3 + 1)/(x^2 - 1)?\n\nThese functions are built by multiplying, dividing, or composing simpler functions. The power rule alone cannot handle them. We need the product rule, quotient rule, and chain rule.",
    },
    {
      heading: "2. The Product Rule",
      body: "If h(x) = f(x) * g(x), then:\n\nh'(x) = f'(x) * g(x) + f(x) * g'(x)\n\nMemory device: 'first times derivative of second, plus second times derivative of first.'\n\nExample:\nDifferentiate h(x) = x^2 * (3x + 1).\n\nLet f(x) = x^2 and g(x) = 3x + 1.\nf'(x) = 2x, g'(x) = 3.\n\nh'(x) = 2x(3x + 1) + x^2(3) = 6x^2 + 2x + 3x^2 = 9x^2 + 2x.",
    },
    {
      heading: "3. Another Product Rule Example",
      body: "Differentiate h(x) = (x^3 + 2x)(x^2 - 5).\n\nf(x) = x^3 + 2x, f'(x) = 3x^2 + 2.\ng(x) = x^2 - 5, g'(x) = 2x.\n\nh'(x) = (3x^2 + 2)(x^2 - 5) + (x^3 + 2x)(2x)\n\nExpand:\n= 3x^4 - 15x^2 + 2x^2 - 10 + 2x^4 + 4x^2\n= 5x^4 - 9x^2 - 10.",
    },
    {
      heading: "4. The Quotient Rule",
      body: "If h(x) = f(x) / g(x), then:\n\nh'(x) = [f'(x) * g(x) - f(x) * g'(x)] / [g(x)]^2\n\nMemory device: 'low d-high minus high d-low, over low-squared.'\n\nExample:\nDifferentiate h(x) = x^2 / (x + 1).\n\nf(x) = x^2, f'(x) = 2x.\ng(x) = x + 1, g'(x) = 1.\n\nh'(x) = [2x(x + 1) - x^2(1)] / (x + 1)^2\n= [2x^2 + 2x - x^2] / (x + 1)^2\n= (x^2 + 2x) / (x + 1)^2.",
    },
    {
      heading: "5. Another Quotient Rule Example",
      body: "Differentiate h(x) = (3x - 1) / (x^2 + 2).\n\nf(x) = 3x - 1, f'(x) = 3.\ng(x) = x^2 + 2, g'(x) = 2x.\n\nh'(x) = [3(x^2 + 2) - (3x - 1)(2x)] / (x^2 + 2)^2\n= [3x^2 + 6 - 6x^2 + 2x] / (x^2 + 2)^2\n= (-3x^2 + 2x + 6) / (x^2 + 2)^2.",
    },
    {
      heading: "6. What Is a Composite Function?",
      body: "A composite function is a function inside another function.\n\nIf f(x) = x^10 and g(x) = x^2 + 1, then f(g(x)) = (x^2 + 1)^10.\n\nThe outer function is f (raise to the 10th power) and the inner function is g (x^2 + 1).\n\nAnother example: h(x) = sin(x^2). The outer function is sin and the inner is x^2.",
    },
    {
      heading: "7. The Chain Rule",
      body: "If h(x) = f(g(x)), then:\n\nh'(x) = f'(g(x)) * g'(x)\n\nIn words: the derivative of the outer function evaluated at the inner function, times the derivative of the inner function.\n\nExample:\nh(x) = (x^2 + 1)^5.\n\nOuter: f(u) = u^5, f'(u) = 5u^4.\nInner: g(x) = x^2 + 1, g'(x) = 2x.\n\nh'(x) = 5(x^2 + 1)^4 * 2x = 10x(x^2 + 1)^4.",
    },
    {
      heading: "8. More Chain Rule Examples",
      body: "Example 1:\nh(x) = (3x - 2)^7.\n\nOuter derivative: 7(3x - 2)^6.\nInner derivative: 3.\n\nh'(x) = 7(3x - 2)^6 * 3 = 21(3x - 2)^6.\n\nExample 2:\nh(x) = sqrt(x^2 + 9) = (x^2 + 9)^(1/2).\n\nOuter derivative: (1/2)(x^2 + 9)^(-1/2).\nInner derivative: 2x.\n\nh'(x) = (1/2)(x^2 + 9)^(-1/2) * 2x = x / sqrt(x^2 + 9).",
    },
    {
      heading: "9. Combining Rules",
      body: "Sometimes you need to apply more than one rule.\n\nExample:\nDifferentiate h(x) = x^2 * (x^3 + 1)^4.\n\nThis is a product of x^2 and (x^3 + 1)^4. Use the product rule and chain rule together.\n\nLet f = x^2, g = (x^3 + 1)^4.\nf' = 2x.\ng' = 4(x^3 + 1)^3 * 3x^2 = 12x^2(x^3 + 1)^3.\n\nh'(x) = 2x(x^3 + 1)^4 + x^2 * 12x^2(x^3 + 1)^3\n= 2x(x^3 + 1)^4 + 12x^4(x^3 + 1)^3\n= 2x(x^3 + 1)^3 [(x^3 + 1) + 6x^3]\n= 2x(x^3 + 1)^3 (7x^3 + 1).",
    },
    {
      heading: "10. Common Mistakes",
      body: "- Product rule: forgetting to add both terms — you cannot just multiply derivatives.\n- Quotient rule: subtracting in the wrong order (numerator must be f'd times g minus f times g'd).\n- Chain rule: forgetting to multiply by the derivative of the inner function.\n- Chain rule: applying the outer derivative to x instead of to the inner function.\n- Trying to use the power rule on (x^2 + 1)^5 without the chain rule — the inner function is not just x.",
    },
  ],
  homework: [
    { id: 1, question: "Differentiate h(x) = x^3 * (x + 2).", correctAnswer: "4x^3 + 6x^2", hint: "Product rule: f=x^3, g=x+2.", difficulty: "easy" },
    { id: 2, question: "Differentiate h(x) = x * (x^2 - 1).", correctAnswer: "3x^2 - 1", hint: "Product rule: f=x, g=x^2-1.", difficulty: "easy" },
    { id: 3, question: "Differentiate h(x) = (2x + 1)(x^2 + 3).", correctAnswer: "6x^2 + 2x + 6", hint: "Product rule then expand.", difficulty: "easy" },
    { id: 4, question: "Differentiate h(x) = x^2 / (x - 1).", correctAnswer: "(x^2 - 2x)/(x-1)^2", hint: "Quotient rule: f=x^2, g=x-1.", difficulty: "medium" },
    { id: 5, question: "Differentiate h(x) = (x + 1) / (x - 1).", correctAnswer: "-2/(x-1)^2", hint: "Quotient rule.", difficulty: "easy" },
    { id: 6, question: "Differentiate h(x) = (x^2 + 1) / x.", correctAnswer: "1 - 1/x^2", hint: "Quotient rule or simplify first to x + 1/x.", difficulty: "medium" },
    { id: 7, question: "Differentiate h(x) = (x^2 + 3)^4.", correctAnswer: "8x*(x^2+3)^3", hint: "Chain rule: outer is u^4, inner is x^2+3.", difficulty: "easy" },
    { id: 8, question: "Differentiate h(x) = (5x - 2)^6.", correctAnswer: "30*(5x-2)^5", hint: "Chain rule: outer derivative is 6*(5x-2)^5, inner derivative is 5.", difficulty: "easy" },
    { id: 9, question: "Differentiate h(x) = sqrt(x^2 + 4).", correctAnswer: "x/sqrt(x^2+4)", hint: "Write as (x^2+4)^(1/2) and apply chain rule.", difficulty: "medium" },
    { id: 10, question: "Differentiate h(x) = (3x^2 + 1)^5.", correctAnswer: "30x*(3x^2+1)^4", hint: "Chain rule: outer 5u^4 evaluated at inner, times inner derivative 6x.", difficulty: "medium" },
    { id: 11, question: "Differentiate h(x) = (x^2 - 1)^3.", correctAnswer: "6x*(x^2-1)^2", hint: "Chain rule: 3(x^2-1)^2 * 2x.", difficulty: "easy" },
    { id: 12, question: "Differentiate h(x) = 1/(x + 1). Use the quotient rule.", correctAnswer: "-1/(x+1)^2", hint: "Quotient rule with f=1, g=x+1.", difficulty: "easy" },
    { id: 13, question: "Differentiate h(x) = x^2 * (x^2 + 1)^3.", correctAnswer: "2x*(x^2+1)^3 + 6x^3*(x^2+1)^2", hint: "Product rule and chain rule combined.", difficulty: "challenge" },
    { id: 14, question: "Differentiate h(x) = (x^3 + x) / (x^2 + 1).", correctAnswer: "(x^4 + x^2 + 1)/(x^2+1)^2", hint: "Quotient rule. Simplify numerator after expanding.", difficulty: "challenge" },
    { id: 15, question: "Differentiate h(x) = (2x + 5)^10.", correctAnswer: "20*(2x+5)^9", hint: "Chain rule: 10*(2x+5)^9 * 2.", difficulty: "easy" },
    { id: 16, question: "Differentiate h(x) = sqrt(3x + 1).", correctAnswer: "3/(2*sqrt(3x+1))", hint: "Write as (3x+1)^(1/2) and apply chain rule.", difficulty: "medium" },
    { id: 17, question: "Find h'(x) for h(x) = (x + 1)^2 * (x - 1)^2.", correctAnswer: "4x*(x^2-1)", hint: "Product rule. Or expand first: (x^2-1)^2, then chain rule.", difficulty: "challenge" },
    { id: 18, question: "Differentiate h(x) = 5x^2 * (x^3 - 2).", correctAnswer: "25x^4 - 20x", hint: "You can expand or use the product rule.", difficulty: "medium" },
    { id: 19, question: "Differentiate h(x) = (x^4 - 1)^(1/2).", correctAnswer: "2x^3/(x^4-1)^(1/2)", hint: "Chain rule: (1/2)(x^4-1)^(-1/2) * 4x^3.", difficulty: "challenge" },
    { id: 20, question: "Differentiate h(x) = x / (x^2 + 1).", correctAnswer: "(1 - x^2)/(x^2+1)^2", hint: "Quotient rule: f=x, g=x^2+1.", difficulty: "medium" },
    { id: 21, question: "Differentiate h(x) = (x - 3)^4.", correctAnswer: "4*(x-3)^3", hint: "Chain rule: outer 4u^3, inner derivative is 1.", difficulty: "easy" },
    { id: 22, question: "Find h'(1) for h(x) = (x^2 + 3)^4.", correctAnswer: "128", hint: "h'(x) = 8x(x^2+3)^3. Plug in x=1.", difficulty: "medium" },
    { id: 23, question: "Differentiate h(x) = (x^2 + 1)^3 / x.", correctAnswer: "(x^2+1)^2*(5x^2-1)/x^2", hint: "Quotient rule with chain rule in numerator.", difficulty: "challenge" },
    { id: 24, question: "Differentiate h(x) = (1 - x^2)^5.", correctAnswer: "-10x*(1-x^2)^4", hint: "Chain rule: 5(1-x^2)^4 times inner derivative -2x.", difficulty: "medium" },
    { id: 25, question: "Find h'(0) for h(x) = x * (x^2 + 1)^3.", correctAnswer: "1", hint: "h'(x) = (x^2+1)^3 + 6x^2(x^2+1)^2. Plug in x=0.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "Differentiate h(x) = x^2 * (x + 3).", correctAnswer: "3x^2 + 6x", hint: "Product rule: f=x^2, g=x+3.", difficulty: "easy" },
    { id: 2, question: "Differentiate h(x) = (x^2 - 1) / x.", correctAnswer: "1 + 1/x^2", hint: "Quotient rule or simplify to x - 1/x first.", difficulty: "medium" },
    { id: 3, question: "Differentiate h(x) = (x + 4)^5.", correctAnswer: "5*(x+4)^4", hint: "Chain rule: outer 5u^4, inner derivative is 1.", difficulty: "easy" },
    { id: 4, question: "Differentiate h(x) = (2x^2 + 1)^3.", correctAnswer: "12x*(2x^2+1)^2", hint: "Chain rule: 3(2x^2+1)^2 * 4x.", difficulty: "medium" },
    { id: 5, question: "Differentiate h(x) = (x + 1) / (x - 2).", correctAnswer: "-3/(x-2)^2", hint: "Quotient rule: f=x+1, g=x-2.", difficulty: "easy" },
    { id: 6, question: "Differentiate h(x) = sqrt(x^2 + 1).", correctAnswer: "x/sqrt(x^2+1)", hint: "Write as (x^2+1)^(1/2). Chain rule gives (1/2)(x^2+1)^(-1/2)*2x.", difficulty: "medium" },
    { id: 7, question: "Differentiate h(x) = x^3 * (x^2 - 2).", correctAnswer: "5x^4 - 6x^2", hint: "Product rule: f=x^3, g=x^2-2.", difficulty: "medium" },
    { id: 8, question: "Find h'(x) for h(x) = (3x - 1)^4.", correctAnswer: "12*(3x-1)^3", hint: "Chain rule: 4*(3x-1)^3 * 3.", difficulty: "easy" },
    { id: 9, question: "Differentiate h(x) = x^2 / (x^2 + 1).", correctAnswer: "2x/(x^2+1)^2", hint: "Quotient rule.", difficulty: "medium" },
    { id: 10, question: "Find h'(2) for h(x) = (x^2 - 1)^3.", correctAnswer: "108", hint: "h'(x) = 6x(x^2-1)^2. Plug in x=2: 6*2*(4-1)^2 = 12*9.", difficulty: "challenge" },
  ],
};
