import type { CourseWeek } from "../types";

export const calculus1Week1: CourseWeek = {
  courseSlug: "calculus-1",
  courseName: "Calculus I",
  week: 1,
  title: "Limits and Continuity",
  intro:
    "This week introduces the foundation of calculus: limits. Students learn how to evaluate limits numerically, graphically, and algebraically, then use limits to understand continuity and the beginning of instantaneous motion.",
  objectives: [
    "Explain limits using plain language and mathematical notation.",
    "Evaluate limits by direct substitution.",
    "Recognize indeterminate forms like 0/0.",
    "Use factoring to evaluate limits.",
    "Use conjugates to simplify limits involving radicals.",
    "Understand left-hand and right-hand limits.",
    "Determine whether a two-sided limit exists.",
    "Identify removable, jump, and infinite discontinuities.",
    "Determine whether a function is continuous at a point.",
    "Connect limits to instantaneous velocity in physics.",
  ],
  sections: [
    {
      heading: "1. The Big Idea of a Limit",
      body:
        "A limit asks what a function approaches as x gets close to a certain value.\n\nThe word approaches is the key. We are not always asking what the function equals at that point. We are asking what the y-values get close to as x moves toward that point.\n\nExample:\nIf f(x) = x + 2, then as x approaches 3, f(x) approaches 5.\n\nWe write:\nlim x->3 f(x) = 5\n\nThis means the y-values get closer and closer to 5 as x gets closer and closer to 3.",
    },
    {
      heading: "2. Why Limits Matter in Calculus",
      body:
        "Calculus is built on change. To understand change at one exact instant, we need limits.\n\nA derivative is a limit. Instantaneous velocity is a limit. The slope of a curve at one exact point is a limit.\n\nWithout limits, we can only talk about average change over an interval. With limits, we can talk about what happens at a single instant.",
    },
    {
      heading: "3. Evaluating Limits by Direct Substitution",
      body:
        "The first method is direct substitution.\n\nIf plugging in the x-value gives a normal number, that number is the limit.\n\nExample 1:\nEvaluate lim x->4 (2x + 1).\n\nSubstitute x = 4:\n2(4) + 1 = 9\n\nSo:\nlim x->4 (2x + 1) = 9\n\nExample 2:\nEvaluate lim x->-1 (x^2 + 3x).\n\nSubstitute x = -1:\n(-1)^2 + 3(-1) = 1 - 3 = -2\n\nSo the limit is -2.",
    },
    {
      heading: "4. When Direct Substitution Gives 0/0",
      body:
        "Sometimes direct substitution gives 0/0. This does not mean the answer is 0. It also does not mean the limit automatically does not exist.\n\n0/0 is called an indeterminate form. It means more work is needed.\n\nMost early Calculus I limit problems that produce 0/0 can be solved by simplifying the expression first.",
    },
    {
      heading: "5. Factoring Limits",
      body:
        "Example:\nEvaluate lim x->2 (x^2 - 4)/(x - 2).\n\nDirect substitution gives:\n(4 - 4)/(2 - 2) = 0/0\n\nFactor the numerator:\nx^2 - 4 = (x - 2)(x + 2)\n\nRewrite:\n((x - 2)(x + 2))/(x - 2)\n\nCancel the common factor:\nx + 2\n\nNow substitute x = 2:\n2 + 2 = 4\n\nSo the limit is 4.\n\nImportant: We are not saying the original function is defined at x = 2. We are saying the function approaches 4 as x gets close to 2.",
    },
    {
      heading: "6. More Factoring Examples",
      body:
        "Example:\nEvaluate lim x->3 (x^2 - 9)/(x - 3).\n\nFactor:\nx^2 - 9 = (x - 3)(x + 3)\n\nCancel:\n((x - 3)(x + 3))/(x - 3) = x + 3\n\nSubstitute:\n3 + 3 = 6\n\nSo the limit is 6.\n\nExample:\nEvaluate lim x->-2 (x^2 - 4)/(x + 2).\n\nFactor:\nx^2 - 4 = (x - 2)(x + 2)\n\nCancel:\n(x - 2)(x + 2)/(x + 2) = x - 2\n\nSubstitute x = -2:\n-2 - 2 = -4\n\nSo the limit is -4.",
    },
    {
      heading: "7. Limits with Radicals and Conjugates",
      body:
        "Some limits involving square roots can be simplified using a conjugate.\n\nThe conjugate of sqrt(x + 1) - 2 is sqrt(x + 1) + 2.\n\nExample:\nEvaluate lim x->3 (sqrt(x + 1) - 2)/(x - 3).\n\nDirect substitution gives 0/0.\n\nMultiply top and bottom by the conjugate:\n(sqrt(x + 1) + 2)/(sqrt(x + 1) + 2)\n\nThe numerator becomes:\n(x + 1) - 4 = x - 3\n\nNow cancel x - 3.\n\nThe expression becomes:\n1/(sqrt(x + 1) + 2)\n\nSubstitute x = 3:\n1/(sqrt(4) + 2) = 1/(2 + 2) = 1/4\n\nSo the limit is 1/4.",
    },
    {
      heading: "8. One-Sided Limits",
      body:
        "A left-hand limit looks at what happens as x approaches a value from the left.\n\nA right-hand limit looks at what happens as x approaches a value from the right.\n\nIf both sides approach the same number, the two-sided limit exists.\n\nIf the left-hand and right-hand limits approach different numbers, the two-sided limit does not exist.",
    },
    {
      heading: "9. Continuity",
      body:
        "A function is continuous at x = a when three things are true:\n\n1. f(a) exists.\n2. lim x->a f(x) exists.\n3. lim x->a f(x) = f(a).\n\nIn plain English, the graph has no break, hole, jump, or vertical asymptote at that point.\n\nA hole is often called a removable discontinuity. A sudden jump is called a jump discontinuity. A vertical blow-up is called an infinite discontinuity.",
    },
    {
      heading: "10. Physics Connection: Instantaneous Velocity",
      body:
        "Average velocity is change in position divided by change in time.\n\nAverage velocity = (s(t2) - s(t1))/(t2 - t1)\n\nBut physics often asks for velocity at one exact instant. To do that, we let the time interval shrink toward zero.\n\nThat process is a limit.\n\nThis is why limits are the gateway to derivatives and why derivatives are so useful in physics.",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Thinking 0/0 means the answer is automatically 0.\n- Canceling terms instead of factors.\n- Forgetting to factor completely.\n- Forgetting that a limit can exist even when the function is undefined at that point.\n- Assuming a two-sided limit exists without checking both one-sided limits.\n- Confusing f(a) with lim x->a f(x).",
    },
  ],
  homework: [
    { id: 1, question: "Evaluate lim x->3 of x + 5", correctAnswer: "8", hint: "Use direct substitution." },
    { id: 2, question: "Evaluate lim x->4 of 2x - 1", correctAnswer: "7", hint: "Plug in x = 4." },
    { id: 3, question: "Evaluate lim x->-2 of x^2 + 3x", correctAnswer: "-2", hint: "Direct substitution works." },
    { id: 4, question: "Evaluate lim x->2 of (x^2 - 4)/(x - 2)", correctAnswer: "4", hint: "Factor x^2 - 4." },
    { id: 5, question: "Evaluate lim x->3 of (x^2 - 9)/(x - 3)", correctAnswer: "6", hint: "Use difference of squares." },
    { id: 6, question: "Evaluate lim x->5 of (x^2 - 25)/(x - 5)", correctAnswer: "10", hint: "Factor x^2 - 25." },
    { id: 7, question: "Evaluate lim x->1 of (x^2 - 1)/(x - 1)", correctAnswer: "2", hint: "Factor x^2 - 1." },
    { id: 8, question: "Evaluate lim x->-2 of (x^2 - 4)/(x + 2)", correctAnswer: "-4", hint: "Factor and cancel." },
    { id: 9, question: "Evaluate lim x->0 of sin(x)/x", correctAnswer: "1", hint: "This is a special trig limit." },
    { id: 10, question: "Simplify x + x", correctAnswer: "2x", hint: "Combine like terms." },
    { id: 11, question: "Simplify 3x + 2x", correctAnswer: "5x", hint: "Add the coefficients." },
    { id: 12, question: "Expand (x + 1)^2", correctAnswer: "x^2 + 2x + 1", hint: "Use FOIL." },
    { id: 13, question: "Expand (x + 2)^2", correctAnswer: "x^2 + 4x + 4", hint: "Square the first, double the product, square the last." },
    { id: 14, question: "Evaluate lim x->2 of x^2 + 3x", correctAnswer: "10", hint: "Use direct substitution." },
    { id: 15, question: "Evaluate lim x->-1 of 4x^2 - x", correctAnswer: "5", hint: "Plug in x = -1." },
    { id: 16, question: "Evaluate lim x->2 of (x^2 + x - 6)/(x - 2)", correctAnswer: "5", hint: "Factor x^2 + x - 6." },
    { id: 17, question: "Evaluate lim x->3 of (x^2 - 5x + 6)/(x - 3)", correctAnswer: "1", hint: "Factor the numerator." },
    { id: 18, question: "Evaluate lim x->1 of (x^2 + x - 2)/(x - 1)", correctAnswer: "3", hint: "Factor x^2 + x - 2." },
    { id: 19, question: "Evaluate lim x->4 of (sqrt(x) - 2)/(x - 4)", correctAnswer: "1/4", hint: "Use the conjugate." },
    { id: 20, question: "Evaluate lim x->0 of (sqrt(x + 9) - 3)/x", correctAnswer: "1/6", hint: "Use the conjugate." },
    { id: 21, question: "If f(x)=x^2, evaluate lim x->3 f(x)", correctAnswer: "9", hint: "Substitute 3 into x^2." },
    { id: 22, question: "If f(x)=2x+7, evaluate lim x->-2 f(x)", correctAnswer: "3", hint: "Use direct substitution." },
    { id: 23, question: "For continuity at x=a, how many conditions must be true?", correctAnswer: "3", hint: "f(a), the limit, and equality." },
    { id: 24, question: "If the left-hand limit is 4 and the right-hand limit is 4, what is the two-sided limit?", correctAnswer: "4", hint: "Both sides match." },
    { id: 25, question: "If the left-hand limit is 2 and the right-hand limit is 5, does the two-sided limit exist? Answer yes or no.", correctAnswer: "no", hint: "The one-sided limits must match." },
  ],
  quiz: [
    { id: 1, question: "Evaluate lim x->2 of x + 7", correctAnswer: "9", hint: "Substitute x = 2." },
    { id: 2, question: "Evaluate lim x->3 of (x^2 - 9)/(x - 3)", correctAnswer: "6", hint: "Factor first." },
    { id: 3, question: "Evaluate lim x->5 of (x^2 - 25)/(x - 5)", correctAnswer: "10", hint: "Factor difference of squares." },
    { id: 4, question: "Evaluate lim x->0 of sin(x)/x", correctAnswer: "1", hint: "Special trig limit." },
    { id: 5, question: "Simplify 3x + 2x", correctAnswer: "5x", hint: "Combine like terms." },
    { id: 6, question: "Expand (x + 2)^2", correctAnswer: "x^2 + 4x + 4", hint: "Use FOIL." },
    { id: 7, question: "Evaluate lim x->1 of (x^2 - 1)/(x - 1)", correctAnswer: "2", hint: "Factor the numerator." },
    { id: 8, question: "Evaluate lim x->-2 of (x^2 - 4)/(x + 2)", correctAnswer: "-4", hint: "Factor then substitute." },
    { id: 9, question: "If the left-hand limit is 7 and the right-hand limit is 7, what is the two-sided limit?", correctAnswer: "7", hint: "They match." },
    { id: 10, question: "If the left-hand limit is 1 and the right-hand limit is 3, does the two-sided limit exist? Answer yes or no.", correctAnswer: "no", hint: "The sides do not match." },
  ],
};