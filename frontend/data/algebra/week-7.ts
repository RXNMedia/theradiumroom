import type { CourseWeek } from "../types";

export const algebraWeek7: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 7,
  title: "Polynomials",
  intro:
    "Polynomials are the building blocks of algebra. From constants and linear expressions to cubics and beyond, this week you master the vocabulary, arithmetic operations, and multiplication techniques for polynomials. Special products — including FOIL, the square of a binomial, and the difference of squares — appear constantly in factoring, calculus, and beyond.",
  objectives: [
    "Identify degree, leading coefficient, and classify polynomials by term count.",
    "Add and subtract polynomials by combining like terms.",
    "Multiply monomials and apply the rules of exponents.",
    "Multiply polynomials using the distributive property and FOIL.",
    "Apply the special product formulas: (a+b)^2, (a-b)^2, and (a+b)(a-b).",
    "Divide a polynomial by a monomial.",
    "Perform polynomial long division.",
  ],
  sections: [
    {
      heading: "1. Polynomial Vocabulary",
      body:
        "A polynomial is a sum of terms of the form ax^n where a is a real number and n is a non-negative integer.\n\nExamples:\n- Monomial: 5x^3 (one term)\n- Binomial: 3x^2 - 7 (two terms)\n- Trinomial: x^2 + 4x - 9 (three terms)\n\nDegree: the highest power of the variable. The degree of 4x^5 - 2x^3 + x is 5.\nLeading coefficient: the coefficient of the highest-degree term.\nConstant term: the term with no variable (degree 0).",
      type: "concept",
    },
    {
      heading: "2. Rules of Exponents",
      body:
        "These rules must be memorized:\n\n1. Product rule: x^a * x^b = x^(a+b)\n2. Quotient rule: x^a / x^b = x^(a-b)\n3. Power rule: (x^a)^b = x^(ab)\n4. Power of product: (xy)^n = x^n * y^n\n5. Zero exponent: x^0 = 1 (x not 0)\n6. Negative exponent: x^(-n) = 1/x^n\n\nExamples:\nx^3 * x^5 = x^8\n(x^2)^4 = x^8\n(2x^3)^2 = 4x^6\n6x^5 / 2x^2 = 3x^3",
      type: "concept",
    },
    {
      heading: "3. Adding and Subtracting Polynomials",
      body:
        "Add or subtract polynomials by combining like terms. Like terms have the same variable raised to the same power.\n\nExample 1: Add (3x^2 + 5x - 2) + (x^2 - 3x + 7).\nGroup like terms: (3x^2 + x^2) + (5x - 3x) + (-2 + 7) = 4x^2 + 2x + 5.\n\nExample 2: Subtract (4x^2 - x + 3) - (2x^2 + 5x - 1).\nDistribute the minus sign: 4x^2 - x + 3 - 2x^2 - 5x + 1.\nCombine: 2x^2 - 6x + 4.\n\nKey: distributing the minus sign means EVERY term of the second polynomial changes sign.",
      type: "example",
    },
    {
      heading: "4. Multiplying Monomials",
      body:
        "Multiply coefficients together and add exponents for matching variables.\n\nExample 1: (3x^2)(5x^4) = 15x^6\nExample 2: (2x^3y)(4xy^2) = 8x^4y^3\nExample 3: (-2ab^2)(3a^3b) = -6a^4b^3\n\nRemember: when multiplying like bases, add the exponents.",
      type: "example",
    },
    {
      heading: "5. Multiplying a Polynomial by a Monomial",
      body:
        "Distribute the monomial to EVERY term in the polynomial.\n\nExample 1: 3x(2x^2 - 5x + 1)\n= 6x^3 - 15x^2 + 3x\n\nExample 2: -2x^2(x^3 - 4x + 7)\n= -2x^5 + 8x^3 - 14x^2\n\nExample 3: 5xy(3x^2 - 2xy + y^2)\n= 15x^3y - 10x^2y^2 + 5xy^3",
      type: "example",
    },
    {
      heading: "6. Multiplying Binomials: FOIL",
      body:
        "FOIL: First, Outer, Inner, Last.\n\n(a + b)(c + d) = ac + ad + bc + bd\n\nExample 1: (x + 3)(x + 5)\nF: x*x = x^2\nO: x*5 = 5x\nI: 3*x = 3x\nL: 3*5 = 15\nResult: x^2 + 8x + 15\n\nExample 2: (2x - 3)(x + 4)\nF: 2x^2, O: 8x, I: -3x, L: -12\nResult: 2x^2 + 5x - 12",
      type: "example",
    },
    {
      heading: "7. Multiplying Larger Polynomials",
      body:
        "Distribute each term of one polynomial to every term of the other.\n\nExample: (x + 2)(x^2 - 3x + 4)\nDistribute x: x^3 - 3x^2 + 4x\nDistribute 2: 2x^2 - 6x + 8\nAdd: x^3 - x^2 - 2x + 8\n\nExample 2: (2x - 1)(3x^2 + x - 5)\nDistribute 2x: 6x^3 + 2x^2 - 10x\nDistribute -1: -3x^2 - x + 5\nAdd: 6x^3 - x^2 - 11x + 5",
      type: "example",
    },
    {
      heading: "8. Special Products: Squares of Binomials",
      body:
        "These patterns appear constantly — memorize them.\n\n(a + b)^2 = a^2 + 2ab + b^2\n(a - b)^2 = a^2 - 2ab + b^2\n\nWarning: (a + b)^2 is NOT a^2 + b^2! The middle term 2ab is always there.\n\nExamples:\n(x + 4)^2 = x^2 + 8x + 16\n(2x - 3)^2 = 4x^2 - 12x + 9\n(x + y)^2 = x^2 + 2xy + y^2",
      type: "example",
    },
    {
      heading: "9. Special Products: Difference of Squares",
      body:
        "(a + b)(a - b) = a^2 - b^2\n\nThe middle terms cancel! This is one of the most useful patterns in algebra.\n\nExamples:\n(x + 5)(x - 5) = x^2 - 25\n(3x + 2)(3x - 2) = 9x^2 - 4\n(2x + 7y)(2x - 7y) = 4x^2 - 49y^2\n\nRecognizing this pattern in reverse is the key to factoring next week.",
      type: "example",
    },
    {
      heading: "10. Dividing a Polynomial by a Monomial",
      body:
        "Divide each term of the polynomial by the monomial.\n\nExample: (12x^4 - 8x^3 + 4x^2) / 4x^2\n= 12x^4/(4x^2) - 8x^3/(4x^2) + 4x^2/(4x^2)\n= 3x^2 - 2x + 1\n\nExample 2: (15x^3y^2 - 9xy) / 3xy\n= 5x^2y - 3",
      type: "example",
    },
    {
      heading: "11. Polynomial Long Division",
      body:
        "Divide x^2 + 5x + 6 by (x + 2).\n\nStep 1: Divide leading terms: x^2 / x = x. Write x on top.\nStep 2: Multiply x * (x + 2) = x^2 + 2x. Subtract: (x^2 + 5x + 6) - (x^2 + 2x) = 3x + 6.\nStep 3: Divide: 3x / x = 3. Write +3 on top.\nStep 4: Multiply 3 * (x + 2) = 3x + 6. Subtract: (3x + 6) - (3x + 6) = 0.\nAnswer: x + 3\n\nVerify: (x + 2)(x + 3) = x^2 + 5x + 6. Correct.",
      type: "example",
    },
    {
      heading: "12. Common Mistakes",
      body:
        "- (a + b)^2 ≠ a^2 + b^2. Always expand fully.\n- When subtracting polynomials, NOT distributing the minus to every term.\n- Adding exponents when they should be multiplied: x^2 * x^3 = x^5, not x^6.\n- In FOIL, forgetting the Outer or Inner terms.\n- In long division, forgetting to subtract (not add) at each step.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "State the degree of: 5x^4 - 3x^2 + 7x - 1.", correctAnswer: "4", hint: "Degree = highest exponent.", difficulty: "easy" },
    { id: 2, question: "Add: (4x^2 - 3x + 5) + (2x^2 + x - 8)", correctAnswer: "6x^2 - 2x - 3", hint: "Combine like terms.", difficulty: "easy" },
    { id: 3, question: "Subtract: (5x^2 + 2x - 3) - (3x^2 - x + 7)", correctAnswer: "2x^2 + 3x - 10", hint: "Distribute the minus sign to all terms of the second polynomial.", difficulty: "easy" },
    { id: 4, question: "Simplify: (2x^3)(3x^4)", correctAnswer: "6x^7", hint: "Multiply coefficients, add exponents.", difficulty: "easy" },
    { id: 5, question: "Simplify: (-4x^2y)(3xy^3)", correctAnswer: "-12x^3y^4", hint: "Multiply -4*3, then add exponents for each variable.", difficulty: "easy" },
    { id: 6, question: "Expand: 3x^2(4x - 5y + 2)", correctAnswer: "12x^3 - 15x^2y + 6x^2", hint: "Distribute 3x^2 to each term.", difficulty: "easy" },
    { id: 7, question: "Expand using FOIL: (x + 6)(x - 2)", correctAnswer: "x^2 + 4x - 12", hint: "F: x^2, O: -2x, I: 6x, L: -12.", difficulty: "easy" },
    { id: 8, question: "Expand using FOIL: (3x - 4)(2x + 5)", correctAnswer: "6x^2 + 7x - 20", hint: "F: 6x^2, O: 15x, I: -8x, L: -20.", difficulty: "medium" },
    { id: 9, question: "Expand: (x + 5)^2", correctAnswer: "x^2 + 10x + 25", hint: "Use (a+b)^2 = a^2 + 2ab + b^2.", difficulty: "easy" },
    { id: 10, question: "Expand: (2x - 3)^2", correctAnswer: "4x^2 - 12x + 9", hint: "Use (a-b)^2 = a^2 - 2ab + b^2 with a=2x, b=3.", difficulty: "medium" },
    { id: 11, question: "Expand: (x + 7)(x - 7)", correctAnswer: "x^2 - 49", hint: "Difference of squares: (a+b)(a-b) = a^2 - b^2.", difficulty: "easy" },
    { id: 12, question: "Expand: (4x + 3)(4x - 3)", correctAnswer: "16x^2 - 9", hint: "Difference of squares: a = 4x, b = 3.", difficulty: "easy" },
    { id: 13, question: "Expand: (x + 1)(x^2 - x + 1)", correctAnswer: "x^3 + 1", hint: "Distribute x then 1, then combine. Notice this is (x+1)(x^2-x+1) = sum of cubes.", difficulty: "medium" },
    { id: 14, question: "Expand: (2x - 1)(3x^2 + x - 4)", correctAnswer: "6x^3 - x^2 - 9x + 4", hint: "Distribute 2x and then -1.", difficulty: "medium" },
    { id: 15, question: "Divide: (12x^3 - 6x^2 + 9x) / 3x", correctAnswer: "4x^2 - 2x + 3", hint: "Divide each term by 3x.", difficulty: "medium" },
    { id: 16, question: "Divide: (20x^4y^2 - 15x^2y^3) / 5x^2y", correctAnswer: "4x^2y - 3y^2", hint: "Divide each term: 20x^4y^2/(5x^2y) = 4x^2y.", difficulty: "medium" },
    { id: 17, question: "Divide using long division: (x^2 + 7x + 10) / (x + 2)", correctAnswer: "x + 5", hint: "x^2 / x = x. Multiply, subtract, repeat.", difficulty: "medium" },
    { id: 18, question: "Divide using long division: (2x^2 - 5x - 3) / (x - 3)", correctAnswer: "2x + 1", hint: "2x^2 / x = 2x. Multiply 2x*(x-3), subtract, continue.", difficulty: "medium" },
    { id: 19, question: "Simplify: (x^3)^2 / x^4", correctAnswer: "x^2", hint: "(x^3)^2 = x^6. Then x^6 / x^4 = x^2.", difficulty: "medium" },
    { id: 20, question: "Expand: (3x + 2y)^2", correctAnswer: "9x^2 + 12xy + 4y^2", hint: "(a+b)^2 = a^2 + 2ab + b^2 with a=3x, b=2y.", difficulty: "medium" },
    { id: 21, question: "Expand: (x - y)(x^2 + xy + y^2)", correctAnswer: "x^3 - y^3", hint: "This is the difference of cubes pattern.", difficulty: "challenge" },
    { id: 22, question: "Simplify: (2x^2 - 3x + 1) + 3(x^2 + 2x - 4)", correctAnswer: "5x^2 + 3x - 11", hint: "Distribute 3 to the second polynomial, then combine.", difficulty: "medium" },
    { id: 23, question: "Divide using long division: (x^3 - 8) / (x - 2)", correctAnswer: "x^2 + 2x + 4", hint: "x^3 - 8 is difference of cubes. Long division gives x^2 + 2x + 4.", difficulty: "challenge" },
    { id: 24, question: "Expand and simplify: (x + 3)^2 - (x - 3)^2", correctAnswer: "12x", hint: "(x+3)^2 = x^2+6x+9, (x-3)^2 = x^2-6x+9. Subtract.", difficulty: "challenge" },
    { id: 25, question: "State the leading coefficient of: -7x^5 + 2x^4 - x + 3.", correctAnswer: "-7", hint: "The leading coefficient is the coefficient of the highest-degree term.", difficulty: "easy" },
  ],
  quiz: [
    { id: 1, question: "Add: (3x^2 - 5x + 2) + (x^2 + 4x - 6)", correctAnswer: "4x^2 - x - 4", hint: "Combine like terms.", difficulty: "easy" },
    { id: 2, question: "Subtract: (6x^2 + x - 3) - (2x^2 + 4x + 1)", correctAnswer: "4x^2 - 3x - 4", hint: "Distribute the minus, then combine.", difficulty: "easy" },
    { id: 3, question: "Expand using FOIL: (x - 4)(x + 9)", correctAnswer: "x^2 + 5x - 36", hint: "F+O+I+L: x^2+9x-4x-36.", difficulty: "easy" },
    { id: 4, question: "Expand: (5x - 2)^2", correctAnswer: "25x^2 - 20x + 4", hint: "(a-b)^2 = a^2-2ab+b^2.", difficulty: "medium" },
    { id: 5, question: "Expand: (6x + 1)(6x - 1)", correctAnswer: "36x^2 - 1", hint: "Difference of squares.", difficulty: "easy" },
    { id: 6, question: "Expand: 4x(3x^2 - 2x + 7)", correctAnswer: "12x^3 - 8x^2 + 28x", hint: "Distribute 4x to each term.", difficulty: "easy" },
    { id: 7, question: "Divide: (15x^4 - 10x^3 + 5x) / 5x", correctAnswer: "3x^3 - 2x^2 + 1", hint: "Divide each term by 5x.", difficulty: "medium" },
    { id: 8, question: "Divide using long division: (x^2 - x - 12) / (x + 3)", correctAnswer: "x - 4", hint: "x^2/x = x. Multiply x*(x+3), subtract, get -4x-12.", difficulty: "medium" },
    { id: 9, question: "Expand: (x + 2)(x - 2)(x^2 + 4)", correctAnswer: "x^4 - 16", hint: "First: (x+2)(x-2) = x^2-4. Then (x^2-4)(x^2+4) = x^4-16.", difficulty: "challenge" },
    { id: 10, question: "Find the area of a rectangle with length (3x + 5) and width (2x - 1).", correctAnswer: "6x^2 + 7x - 5", hint: "Area = length * width. Use FOIL.", difficulty: "medium" },
  ],
};
