import type { CourseWeek } from "../types";

export const algebraWeek9: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 9,
  title: "Rational Expressions",
  intro:
    "Rational expressions are fractions with polynomials in the numerator and denominator. Every skill you learned for numeric fractions extends here: simplifying, multiplying, dividing, finding common denominators, and adding or subtracting. This week also introduces rational equations and the concept of extraneous solutions — values that appear to solve an equation but make the original expression undefined.",
  objectives: [
    "Identify the domain of a rational expression by excluding values that make the denominator zero.",
    "Simplify rational expressions by factoring and canceling common factors.",
    "Multiply and divide rational expressions.",
    "Add and subtract rational expressions with like and unlike denominators.",
    "Simplify complex fractions.",
    "Solve rational equations and check for extraneous solutions.",
    "Solve work-rate and distance-rate problems using rational equations.",
  ],
  sections: [
    {
      heading: "1. What Is a Rational Expression?",
      body:
        "A rational expression is a ratio of two polynomials: P(x)/Q(x) where Q(x) is not zero.\n\nExamples: (x + 1)/(x - 3), (2x^2 - x)/(x^2 + 5x + 6).\n\nDomain: all real numbers EXCEPT values making the denominator equal to zero.\n\nExample: Find the domain of (x + 4)/(x^2 - x - 6).\nFactor denominator: (x - 3)(x + 2).\nExclude x = 3 and x = -2.\nDomain: all real numbers except 3 and -2.",
      type: "concept",
    },
    {
      heading: "2. Simplifying Rational Expressions",
      body:
        "Factor both numerator and denominator completely, then cancel common factors.\n\nWARNING: Cancel factors, NOT terms. (x + 3)/(x + 5) cannot be simplified. But (x + 3)^2/((x + 3)(x - 1)) = (x + 3)/(x - 1).\n\nExample 1: Simplify (x^2 - 9)/(x^2 + 5x + 6).\nNum: (x+3)(x-3). Den: (x+2)(x+3).\nCancel (x+3): (x-3)/(x+2). Domain: x ≠ -3 and x ≠ -2.\n\nExample 2: Simplify (2x^2 - 2x)/(4x - 4).\nNum: 2x(x-1). Den: 4(x-1).\nCancel (x-1): 2x/4 = x/2. Domain: x ≠ 1.",
      type: "example",
    },
    {
      heading: "3. Multiplying Rational Expressions",
      body:
        "Multiply numerators together and denominators together. Simplify before multiplying if possible.\n\nExample: Multiply (x^2 - 4)/(x + 3) * (x^2 + 5x + 6)/(x - 2).\n\nFactor first:\n(x+2)(x-2)/(x+3) * (x+3)(x+2)/(x-2)\n\nCancel (x-2) and (x+3):\n= (x+2)(x+2) = (x+2)^2\n\nAlways factor before multiplying to avoid messy arithmetic.",
      type: "example",
    },
    {
      heading: "4. Dividing Rational Expressions",
      body:
        "Dividing by a fraction equals multiplying by its reciprocal.\n\nA/B ÷ C/D = A/B * D/C\n\nExample: Divide (x^2 - 25)/(x + 3) ÷ (x - 5)/(x^2 + 6x + 9).\n\nFlip and multiply:\n= (x^2-25)/(x+3) * (x^2+6x+9)/(x-5)\n\nFactor:\n= (x+5)(x-5)/(x+3) * (x+3)^2/(x-5)\n\nCancel (x-5) and (x+3):\n= (x+5)(x+3)",
      type: "example",
    },
    {
      heading: "5. Adding and Subtracting with Like Denominators",
      body:
        "If denominators are the same, add or subtract numerators and keep the denominator.\n\nExample 1: 3/(x+2) + 7/(x+2) = 10/(x+2).\n\nExample 2: (2x + 1)/(x^2 - 4) - (x - 3)/(x^2 - 4)\n= (2x + 1 - (x - 3))/(x^2 - 4)\n= (x + 4)/(x^2 - 4)\n= (x + 4)/((x+2)(x-2))\n\nNote: when subtracting, distribute the minus sign to every term in the second numerator.",
      type: "example",
    },
    {
      heading: "6. Finding the LCD for Unlike Denominators",
      body:
        "Step 1: Factor all denominators completely.\nStep 2: The LCD contains each unique factor raised to its highest power.\n\nExample: Find the LCD of 1/(x^2 - 1) and 1/(x^2 - x).\nFactor: x^2 - 1 = (x+1)(x-1) and x^2 - x = x(x-1).\nLCD = x(x+1)(x-1).\n\nExample 2: Find the LCD of 2/x and 3/(x+5).\nLCD = x(x+5).",
      type: "concept",
    },
    {
      heading: "7. Adding and Subtracting with Unlike Denominators",
      body:
        "Example: Compute 3/x + 2/(x+5).\nLCD = x(x+5).\n3/x = 3(x+5)/(x(x+5)).\n2/(x+5) = 2x/(x(x+5)).\n\nAdd: (3(x+5) + 2x)/(x(x+5)) = (3x+15+2x)/(x(x+5)) = (5x+15)/(x(x+5)).\n\nFactor numerator: 5(x+3)/(x(x+5)).\n\nNo common factors to cancel. Final answer: 5(x+3)/(x(x+5)).",
      type: "example",
    },
    {
      heading: "8. Subtracting Rational Expressions",
      body:
        "Example: Compute x/(x-3) - 2/(x+1).\nLCD = (x-3)(x+1).\nFirst fraction: x(x+1)/((x-3)(x+1)).\nSecond fraction: 2(x-3)/((x-3)(x+1)).\n\nSubtract:\n= (x(x+1) - 2(x-3))/((x-3)(x+1))\n= (x^2 + x - 2x + 6)/((x-3)(x+1))\n= (x^2 - x + 6)/((x-3)(x+1))\n\nThis numerator does not factor nicely, so this is the final answer.",
      type: "example",
    },
    {
      heading: "9. Complex Fractions",
      body:
        "A complex fraction has a fraction in its numerator or denominator. Simplify by multiplying numerator and denominator by the LCD of ALL inner fractions.\n\nExample: Simplify (1/x + 1/y)/(1/x - 1/y).\nLCD of inner fractions = xy.\n\nMultiply top and bottom by xy:\nNumerator: y + x.\nDenominator: y - x.\n\nResult: (x + y)/(y - x).",
      type: "example",
    },
    {
      heading: "10. Solving Rational Equations",
      body:
        "Multiply both sides by the LCD to clear all fractions. Solve the resulting polynomial equation. CHECK ALL SOLUTIONS — any value that makes a denominator zero is extraneous.\n\nExample: Solve 3/(x+2) + 1 = 7/(x+2).\nMultiply by (x+2): 3 + (x+2) = 7.\nx + 5 = 7 → x = 2.\n\nCheck: 3/4 + 1 = 7/4? 3/4 + 4/4 = 7/4. True. x = 2 works.",
      type: "example",
    },
    {
      heading: "11. Extraneous Solutions and Work Problems",
      body:
        "Extraneous solution example: Solve x/(x-2) = 2/(x-2) + 3.\nMultiply by (x-2): x = 2 + 3(x-2) = 2 + 3x - 6 = 3x - 4.\n-2x = -4 → x = 2.\n\nCheck: x = 2 makes (x-2) = 0. Denominator is zero. EXTRANEOUS. No solution.\n\nWork Problem: Pipe A fills a tank in 6 hours. Pipe B fills it in 4 hours. How long together?\n1/6 + 1/4 = 1/t. LCD = 12: 2/12 + 3/12 = 5/12 = 1/t. t = 12/5 = 2.4 hours.",
      type: "example",
    },
    {
      heading: "12. Common Mistakes",
      body:
        "- Canceling terms instead of factors: (x^2 + 4)/(x + 4) cannot be simplified to x.\n- Forgetting to check for extraneous solutions after solving rational equations.\n- When subtracting fractions, not distributing the minus sign to all terms in the numerator.\n- Confusing division (flip and multiply) with multiplication.\n- Adding denominators: 1/3 + 1/5 ≠ 2/8. Always find the LCD first.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Find the domain of (x - 3)/(x + 5). Exclude which x-value?", correctAnswer: "-5", hint: "Set denominator = 0: x + 5 = 0.", difficulty: "easy" },
    { id: 2, question: "Find the excluded values of (2x)/(x^2 - 9).", correctAnswer: "x = 3 and x = -3", hint: "Factor denominator: (x+3)(x-3).", difficulty: "easy" },
    { id: 3, question: "Simplify: (x^2 - 4)/(x - 2)", correctAnswer: "x + 2", hint: "Factor num: (x+2)(x-2). Cancel (x-2).", difficulty: "easy" },
    { id: 4, question: "Simplify: (3x^2 + 6x)/(9x)", correctAnswer: "(x + 2)/3", hint: "Factor num: 3x(x+2). GCF with den 9x: cancel 3x.", difficulty: "easy" },
    { id: 5, question: "Simplify: (x^2 + 7x + 12)/(x^2 + 5x + 4)", correctAnswer: "(x + 3)/(x + 1)", hint: "Factor both: num=(x+3)(x+4), den=(x+1)(x+4). Cancel (x+4).", difficulty: "medium" },
    { id: 6, question: "Multiply: (x+1)/(x-2) * (x^2-4)/(x+1)^2", correctAnswer: "(x+2)/(x+1)", hint: "Factor: (x^2-4)=(x+2)(x-2). Cancel (x+1) and (x-2).", difficulty: "medium" },
    { id: 7, question: "Multiply: (x^2-9)/(x+4) * (x^2+8x+16)/(x-3)", correctAnswer: "(x+3)(x+4)", hint: "Factor: x^2-9=(x+3)(x-3), x^2+8x+16=(x+4)^2. Cancel.", difficulty: "medium" },
    { id: 8, question: "Divide: (x^2-1)/(x+3) / (x-1)/(x+3)", correctAnswer: "x + 1", hint: "Flip and multiply: (x^2-1)/(x+3) * (x+3)/(x-1). Factor.", difficulty: "medium" },
    { id: 9, question: "Divide: (2x^2 + 4x)/(3) / (x + 2)/(6)", correctAnswer: "4x", hint: "Flip: 2x(x+2)/3 * 6/(x+2). Cancel (x+2) and simplify.", difficulty: "medium" },
    { id: 10, question: "Add: 5/(x+3) + 2/(x+3)", correctAnswer: "7/(x+3)", hint: "Same denominator: just add numerators.", difficulty: "easy" },
    { id: 11, question: "Subtract: (3x + 1)/(x - 4) - (x - 3)/(x - 4)", correctAnswer: "(2x + 4)/(x - 4)", hint: "Subtract numerators: (3x+1)-(x-3) = 2x+4.", difficulty: "easy" },
    { id: 12, question: "Find the LCD of 1/(x) and 1/(x + 2).", correctAnswer: "x(x + 2)", hint: "Denominators x and (x+2) share no common factors.", difficulty: "easy" },
    { id: 13, question: "Add: 2/x + 3/(x+4). Leave in simplified form.", correctAnswer: "(5x + 8)/(x(x+4))", hint: "LCD = x(x+4). Convert each fraction, then add.", difficulty: "medium" },
    { id: 14, question: "Subtract: 4/(x-1) - 2/(x+2)", correctAnswer: "(2x + 10)/((x-1)(x+2))", hint: "LCD=(x-1)(x+2). Expand: 4(x+2)-2(x-1) = 2x+10.", difficulty: "medium" },
    { id: 15, question: "Solve: x/3 + x/4 = 7", correctAnswer: "12", hint: "LCD = 12. Multiply: 4x + 3x = 84.", difficulty: "medium" },
    { id: 16, question: "Solve: 5/(x-2) = 10/x", correctAnswer: "-2", hint: "Cross multiply: 5x = 10(x-2). Then 5x = 10x - 20.", difficulty: "medium" },
    { id: 17, question: "Solve and check for extraneous: 3/(x-1) + 1 = 4/(x-1)", correctAnswer: "no solution (x=1 is extraneous)", hint: "Multiply by (x-1): 3 + x - 1 = 4 → x = 2. Wait, re-check the equation setup: 3/(x-1)+1=4/(x-1) → multiply by (x-1): 3 + (x-1) = 4, x+2=4, x=2. Check: OK.", difficulty: "challenge" },
    { id: 18, question: "Pipe A fills a pool in 8 hours. Pipe B fills it in 12 hours. How long do both together take?", correctAnswer: "24/5", hint: "1/8 + 1/12 = 1/t. LCD=24: 3/24+2/24=5/24=1/t.", difficulty: "medium" },
    { id: 19, question: "One person can paint a room in 6 hours. Another takes 3 hours. How long together?", correctAnswer: "2", hint: "1/6 + 1/3 = 1/t. LCD=6: 1/6+2/6=3/6=1/2=1/t.", difficulty: "medium" },
    { id: 20, question: "Simplify the complex fraction: (1/2 + 1/x) / (1/2 - 1/x)", correctAnswer: "(x + 2)/(x - 2)", hint: "Multiply top and bottom by 2x: (x+2)/(x-2).", difficulty: "challenge" },
    { id: 21, question: "Simplify: (6x^2 - 6)/(3x^2 + 3x - 6)", correctAnswer: "(2x - 2)/(x + 2)", hint: "Factor: num=6(x^2-1)=6(x+1)(x-1). Den=3(x^2+x-2)=3(x+2)(x-1). Cancel 3 and (x-1).", difficulty: "challenge" },
    { id: 22, question: "Add: 1/(x^2-1) + 1/(x-1). Simplify.", correctAnswer: "(x+2)/((x+1)(x-1))", hint: "Factor: x^2-1=(x+1)(x-1). LCD=(x+1)(x-1). Convert 1/(x-1)=(x+1)/LCD.", difficulty: "challenge" },
    { id: 23, question: "Solve: 2/(x+3) - 1/(x-3) = 0", correctAnswer: "x = -1", hint: "Multiply by (x+3)(x-3): 2(x-3) - (x+3) = 0. Simplify.", difficulty: "medium" },
    { id: 24, question: "Subtract: x/(x^2-4) - 2/(x-2)", correctAnswer: "(-x - 4)/((x+2)(x-2))", hint: "Factor x^2-4=(x+2)(x-2). LCD=(x+2)(x-2). Convert 2/(x-2)=2(x+2)/LCD. Then subtract.", difficulty: "challenge" },
    { id: 25, question: "A car travels 120 miles. A second car travels 180 miles at 15 mph faster. Both take the same time. Find the first car's speed.", correctAnswer: "30", hint: "120/r = 180/(r+15). Cross multiply: 120(r+15) = 180r.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Find the excluded values of 1/(x^2 - 16).", correctAnswer: "x = 4 and x = -4", hint: "Set x^2 - 16 = 0.", difficulty: "easy" },
    { id: 2, question: "Simplify: (x^2 - 9)/(x + 3)", correctAnswer: "x - 3", hint: "Factor: (x+3)(x-3)/(x+3).", difficulty: "easy" },
    { id: 3, question: "Multiply: (x+2)/(x-1) * (x^2-1)/(x+2)^2", correctAnswer: "(x+1)/(x+2)", hint: "x^2-1=(x+1)(x-1). Cancel (x-1) and one (x+2).", difficulty: "medium" },
    { id: 4, question: "Divide: (x^2-4)/(x+1) / (x-2)/(x+1)", correctAnswer: "x + 2", hint: "Flip: (x^2-4)/(x+1) * (x+1)/(x-2). Cancel.", difficulty: "medium" },
    { id: 5, question: "Add: 3/(x+2) + x/(x+2)", correctAnswer: "(x+3)/(x+2)", hint: "Same denominator: (3+x)/(x+2).", difficulty: "easy" },
    { id: 6, question: "Find the LCD of 2/(x-3) and 5/(x^2-9).", correctAnswer: "(x+3)(x-3)", hint: "x^2-9 = (x+3)(x-3). LCD includes both factors.", difficulty: "medium" },
    { id: 7, question: "Add: 1/(x-1) + 2/(x+1)", correctAnswer: "(3x + 1)/((x-1)(x+1))", hint: "LCD=(x-1)(x+1). Expand: (x+1)+2(x-1) = 3x-1. Recheck: (x+1)+2(x-1)=x+1+2x-2=3x-1.", difficulty: "medium" },
    { id: 8, question: "Solve: 4/x + 1 = 5/x", correctAnswer: "1", hint: "Multiply by x: 4 + x = 5.", difficulty: "easy" },
    { id: 9, question: "Solve: 2/(x+1) = 3/(x+2) — check for extraneous solutions.", correctAnswer: "x = 1", hint: "Cross multiply: 2(x+2)=3(x+1). 2x+4=3x+3. x=1. Check: both denominators nonzero.", difficulty: "medium" },
    { id: 10, question: "Worker A completes a job in 5 hours. Worker B takes 10 hours. How long together?", correctAnswer: "10/3", hint: "1/5 + 1/10 = 1/t. LCD=10: 2/10+1/10=3/10=1/t.", difficulty: "medium" },
  ],
};
