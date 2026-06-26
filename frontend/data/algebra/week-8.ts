import type { CourseWeek } from "../types";

export const algebraWeek8: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 8,
  title: "Factoring",
  intro:
    "Factoring is the inverse of multiplication — you reverse an expanded polynomial back to a product of simpler expressions. This week you master every standard factoring technique: GCF extraction, factoring trinomials, special patterns, and factoring completely by combining methods. Factoring is the gateway to solving quadratic equations and simplifying rational expressions.",
  objectives: [
    "Factor out the greatest common factor (GCF) from a polynomial.",
    "Factor trinomials of the form x^2 + bx + c.",
    "Factor trinomials of the form ax^2 + bx + c using the AC method or trial and error.",
    "Apply the difference of squares and sum/difference of cubes formulas.",
    "Factor perfect square trinomials.",
    "Factor by grouping when a polynomial has four terms.",
    "Solve quadratic equations by factoring and applying the zero product property.",
  ],
  sections: [
    {
      heading: "1. The GCF: Greatest Common Factor",
      body:
        "The GCF is the largest expression that divides evenly into every term.\n\nStep 1: Find the GCF of the coefficients.\nStep 2: Find the GCF of the variable parts (lowest power of each variable present).\nStep 3: Factor out the GCF.\n\nExample 1: Factor 12x^3 + 8x^2 - 4x.\nGCF of 12, 8, 4 is 4. GCF of x^3, x^2, x is x.\nGCF = 4x.\n12x^3 + 8x^2 - 4x = 4x(3x^2 + 2x - 1).\n\nExample 2: Factor 6a^3b^2 + 9a^2b^3.\nGCF = 3a^2b^2.\n= 3a^2b^2(2a + 3b).",
      type: "example",
    },
    {
      heading: "2. Factoring Trinomials: x^2 + bx + c",
      body:
        "Find two integers m and n such that m + n = b and m * n = c.\n\nThen: x^2 + bx + c = (x + m)(x + n).\n\nExample 1: Factor x^2 + 7x + 12.\nFind m, n with m + n = 7 and m * n = 12.\n3 and 4: 3 + 4 = 7 and 3 * 4 = 12. \nResult: (x + 3)(x + 4).\n\nExample 2: Factor x^2 - 5x + 6.\nNeed sum -5, product 6. Both negative: -2 and -3.\nResult: (x - 2)(x - 3).\n\nExample 3: Factor x^2 + 2x - 15.\nNeed sum 2, product -15. Signs differ: 5 and -3.\nResult: (x + 5)(x - 3).",
      type: "example",
    },
    {
      heading: "3. Factoring Trinomials: ax^2 + bx + c",
      body:
        "When the leading coefficient a ≠ 1, use the AC method:\n1. Multiply a * c.\n2. Find factors of (a*c) that sum to b.\n3. Split bx into two terms using those factors.\n4. Factor by grouping.\n\nExample: Factor 6x^2 + 11x + 4.\na*c = 24. Find factors of 24 summing to 11: 3 and 8.\n6x^2 + 3x + 8x + 4\nGroup: 3x(2x + 1) + 4(2x + 1)\n= (3x + 4)(2x + 1)\n\nVerify: (3x+4)(2x+1) = 6x^2+3x+8x+4 = 6x^2+11x+4. Correct.",
      type: "example",
    },
    {
      heading: "4. Factoring Trinomials: More AC Method Examples",
      body:
        "Example: Factor 4x^2 - 4x - 15.\na*c = -60. Find factors of -60 summing to -4: -10 and 6.\n4x^2 - 10x + 6x - 15\n2x(2x - 5) + 3(2x - 5)\n= (2x + 3)(2x - 5)\n\nExample: Factor 2x^2 - 7x + 3.\na*c = 6. Find factors summing to -7 with product 6: -1 and -6.\n2x^2 - 6x - x + 3\n2x(x - 3) - 1(x - 3)\n= (2x - 1)(x - 3)",
      type: "example",
    },
    {
      heading: "5. Special Pattern: Difference of Squares",
      body:
        "a^2 - b^2 = (a + b)(a - b)\n\nThis is one of the fastest patterns to recognize.\n\nExamples:\nx^2 - 9 = (x + 3)(x - 3)\n4x^2 - 25 = (2x + 5)(2x - 5)\n9a^2 - 16b^2 = (3a + 4b)(3a - 4b)\nx^4 - 1 = (x^2 + 1)(x^2 - 1) = (x^2 + 1)(x + 1)(x - 1)\n\nNote: a SUM of squares (a^2 + b^2) does NOT factor over real numbers.",
      type: "example",
    },
    {
      heading: "6. Perfect Square Trinomials",
      body:
        "a^2 + 2ab + b^2 = (a + b)^2\na^2 - 2ab + b^2 = (a - b)^2\n\nRecognize these by checking:\n- First and last terms are perfect squares.\n- Middle term is ±2 * sqrt(first) * sqrt(last).\n\nExamples:\nx^2 + 10x + 25 = (x + 5)^2\nx^2 - 6x + 9 = (x - 3)^2\n4x^2 + 12x + 9 = (2x + 3)^2\n9x^2 - 24x + 16 = (3x - 4)^2",
      type: "example",
    },
    {
      heading: "7. Sum and Difference of Cubes",
      body:
        "a^3 + b^3 = (a + b)(a^2 - ab + b^2)\na^3 - b^3 = (a - b)(a^2 + ab + b^2)\n\nMemory device: SOAP — Same, Opposite, Always Positive for the signs.\n\nExamples:\nx^3 + 8 = (x + 2)(x^2 - 2x + 4)\nx^3 - 27 = (x - 3)(x^2 + 3x + 9)\n8x^3 - 125 = (2x - 5)(4x^2 + 10x + 25)\n\nThe trinomial factor (a^2 ± ab + b^2) does NOT factor further over the reals.",
      type: "example",
    },
    {
      heading: "8. Factoring by Grouping",
      body:
        "When a polynomial has four terms, try grouping:\n1. Split into two groups of two terms.\n2. Factor the GCF from each group.\n3. Factor out the common binomial.\n\nExample: Factor 2x^3 + 3x^2 + 4x + 6.\nGroup: (2x^3 + 3x^2) + (4x + 6)\nFactor: x^2(2x + 3) + 2(2x + 3)\nCommon factor: (x^2 + 2)(2x + 3)\n\nExample 2: Factor ax + bx + ay + by.\nGroup: x(a + b) + y(a + b) = (x + y)(a + b).",
      type: "example",
    },
    {
      heading: "9. Factoring Completely",
      body:
        "Always factor completely:\n1. First, factor out any GCF.\n2. Then apply other techniques (trinomial, difference of squares, etc.).\n3. Check whether any factor can be factored further.\n\nExample: Factor 2x^3 - 18x.\nGCF = 2x: 2x(x^2 - 9).\nFactor difference of squares: 2x(x + 3)(x - 3).\n\nExample 2: Factor 3x^4 - 12x^2.\nGCF = 3x^2: 3x^2(x^2 - 4) = 3x^2(x + 2)(x - 2).",
      type: "example",
    },
    {
      heading: "10. Solving by Factoring: Zero Product Property",
      body:
        "Zero Product Property: If AB = 0, then A = 0 or B = 0.\n\nTo solve a quadratic equation by factoring:\n1. Move all terms to one side (set equation = 0).\n2. Factor completely.\n3. Set each factor equal to 0.\n4. Solve each equation.\n\nExample: Solve x^2 + 2x - 15 = 0.\nFactor: (x + 5)(x - 3) = 0.\nx + 5 = 0 → x = -5.\nx - 3 = 0 → x = 3.\nSolutions: x = -5 or x = 3.",
      type: "example",
    },
    {
      heading: "11. Solving Quadratic Equations: More Examples",
      body:
        "Example 1: Solve 2x^2 - 8 = 0.\n2(x^2 - 4) = 0 → 2(x+2)(x-2) = 0.\nSolutions: x = 2 or x = -2.\n\nExample 2: Solve 3x^2 + 5x = 0.\nx(3x + 5) = 0.\nx = 0 or x = -5/3.\n\nExample 3: Solve 6x^2 + x - 2 = 0.\nFactor: (3x + 2)(2x - 1) = 0.\nx = -2/3 or x = 1/2.",
      type: "example",
    },
    {
      heading: "12. Common Mistakes",
      body:
        "- Not factoring out the GCF first, making subsequent factoring harder.\n- Forgetting to check that each factor is fully factored.\n- Sign errors in trinomial factoring: for x^2 - 5x - 6, the factors are -6 and +1 (not +6 and -1).\n- x^2 - 9 = (x-3)^2 is WRONG. x^2 - 9 = (x+3)(x-3).\n- Setting factors equal to something other than zero: (x+3)(x-2) = 6 cannot be split as x+3=6 or x-2=6.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Factor out the GCF: 6x^2 - 9x", correctAnswer: "3x(2x - 3)", hint: "GCF of 6 and 9 is 3. GCF of x^2 and x is x.", difficulty: "easy" },
    { id: 2, question: "Factor out the GCF: 12x^3y - 8x^2y^2 + 4xy", correctAnswer: "4xy(3x^2 - 2xy + 1)", hint: "GCF = 4xy.", difficulty: "easy" },
    { id: 3, question: "Factor: x^2 + 9x + 20", correctAnswer: "(x + 4)(x + 5)", hint: "Find two numbers that multiply to 20 and sum to 9.", difficulty: "easy" },
    { id: 4, question: "Factor: x^2 - 8x + 15", correctAnswer: "(x - 3)(x - 5)", hint: "Both negative: -3 and -5 multiply to 15 and sum to -8.", difficulty: "easy" },
    { id: 5, question: "Factor: x^2 + 3x - 28", correctAnswer: "(x + 7)(x - 4)", hint: "7 and -4: product -28, sum 3.", difficulty: "easy" },
    { id: 6, question: "Factor: x^2 - 64", correctAnswer: "(x + 8)(x - 8)", hint: "Difference of squares: a = x, b = 8.", difficulty: "easy" },
    { id: 7, question: "Factor: 4x^2 - 81", correctAnswer: "(2x + 9)(2x - 9)", hint: "Difference of squares: a = 2x, b = 9.", difficulty: "easy" },
    { id: 8, question: "Factor: x^2 + 12x + 36", correctAnswer: "(x + 6)^2", hint: "Perfect square trinomial: (x + 6)^2.", difficulty: "easy" },
    { id: 9, question: "Factor: 9x^2 - 24x + 16", correctAnswer: "(3x - 4)^2", hint: "Perfect square: a=3x, b=4. Check middle: 2(3x)(4)=24x.", difficulty: "medium" },
    { id: 10, question: "Factor: x^3 - 27", correctAnswer: "(x - 3)(x^2 + 3x + 9)", hint: "Difference of cubes: a=x, b=3.", difficulty: "medium" },
    { id: 11, question: "Factor: 8x^3 + 125", correctAnswer: "(2x + 5)(4x^2 - 10x + 25)", hint: "Sum of cubes: a=2x, b=5.", difficulty: "medium" },
    { id: 12, question: "Factor by grouping: x^3 + 2x^2 + 3x + 6", correctAnswer: "(x^2 + 3)(x + 2)", hint: "Group (x^3 + 2x^2) and (3x + 6). Factor each.", difficulty: "medium" },
    { id: 13, question: "Factor: 2x^2 + 7x + 3", correctAnswer: "(2x + 1)(x + 3)", hint: "AC = 6. Find factors of 6 summing to 7: 1 and 6.", difficulty: "medium" },
    { id: 14, question: "Factor: 3x^2 - 10x - 8", correctAnswer: "(3x + 2)(x - 4)", hint: "AC = -24. Find factors: -12 and 2. Split and group.", difficulty: "medium" },
    { id: 15, question: "Factor completely: 3x^3 - 12x", correctAnswer: "3x(x + 2)(x - 2)", hint: "GCF = 3x, then difference of squares.", difficulty: "medium" },
    { id: 16, question: "Factor completely: 5x^4 - 20x^2", correctAnswer: "5x^2(x + 2)(x - 2)", hint: "GCF = 5x^2, then difference of squares.", difficulty: "medium" },
    { id: 17, question: "Solve by factoring: x^2 - 7x + 12 = 0", correctAnswer: "x = 3 or x = 4", hint: "Factor: (x-3)(x-4)=0.", difficulty: "medium" },
    { id: 18, question: "Solve by factoring: x^2 - 5x = 0", correctAnswer: "x = 0 or x = 5", hint: "Factor out x: x(x-5)=0.", difficulty: "easy" },
    { id: 19, question: "Solve by factoring: 2x^2 + 5x - 3 = 0", correctAnswer: "x = 1/2 or x = -3", hint: "Factor: (2x - 1)(x + 3) = 0.", difficulty: "medium" },
    { id: 20, question: "Solve by factoring: x^2 - 16 = 0", correctAnswer: "x = 4 or x = -4", hint: "Factor: (x+4)(x-4) = 0.", difficulty: "easy" },
    { id: 21, question: "Solve by factoring: 6x^2 - x - 2 = 0", correctAnswer: "x = 2/3 or x = -1/2", hint: "AC = -12. Factors: -4 and 3. (3x-2)(2x+1)=0.", difficulty: "challenge" },
    { id: 22, question: "Factor: 16x^4 - 1", correctAnswer: "(4x^2 + 1)(2x + 1)(2x - 1)", hint: "First: (4x^2+1)(4x^2-1). Then factor 4x^2-1 again.", difficulty: "challenge" },
    { id: 23, question: "Factor: x^2 + 5x + 6 and verify by expanding.", correctAnswer: "(x + 2)(x + 3)", hint: "2 and 3 multiply to 6 and sum to 5.", difficulty: "easy" },
    { id: 24, question: "Factor completely: 4x^3 - 4x^2 - 24x", correctAnswer: "4x(x + 2)(x - 3)", hint: "GCF = 4x, then factor x^2 - x - 6.", difficulty: "challenge" },
    { id: 25, question: "Solve: x(x + 4) = 21", correctAnswer: "x = 3 or x = -7", hint: "Expand: x^2 + 4x = 21. Set = 0: x^2 + 4x - 21 = 0. Factor.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Factor out the GCF: 15x^3 - 10x^2 + 5x", correctAnswer: "5x(3x^2 - 2x + 1)", hint: "GCF = 5x.", difficulty: "easy" },
    { id: 2, question: "Factor: x^2 + 6x + 8", correctAnswer: "(x + 2)(x + 4)", hint: "Find factors of 8 summing to 6: 2 and 4.", difficulty: "easy" },
    { id: 3, question: "Factor: x^2 - 49", correctAnswer: "(x + 7)(x - 7)", hint: "Difference of squares.", difficulty: "easy" },
    { id: 4, question: "Factor: x^2 - 14x + 49", correctAnswer: "(x - 7)^2", hint: "Perfect square trinomial.", difficulty: "easy" },
    { id: 5, question: "Factor: x^3 + 64", correctAnswer: "(x + 4)(x^2 - 4x + 16)", hint: "Sum of cubes: a=x, b=4.", difficulty: "medium" },
    { id: 6, question: "Factor: 6x^2 + 13x + 6", correctAnswer: "(3x + 2)(2x + 3)", hint: "AC = 36. Factors summing to 13: 9 and 4.", difficulty: "medium" },
    { id: 7, question: "Factor completely: 2x^3 - 8x", correctAnswer: "2x(x + 2)(x - 2)", hint: "GCF = 2x, then difference of squares.", difficulty: "medium" },
    { id: 8, question: "Solve by factoring: x^2 - 3x - 18 = 0", correctAnswer: "x = 6 or x = -3", hint: "Factor: (x-6)(x+3) = 0.", difficulty: "medium" },
    { id: 9, question: "Solve by factoring: 3x^2 - 12 = 0", correctAnswer: "x = 2 or x = -2", hint: "Factor: 3(x^2-4) = 3(x+2)(x-2) = 0.", difficulty: "medium" },
    { id: 10, question: "A rectangular garden has area x^2 + 7x + 10. Factor to find two possible dimensions.", correctAnswer: "(x + 2) and (x + 5)", hint: "Factor the trinomial.", difficulty: "medium" },
  ],
};
