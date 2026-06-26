import type { CourseWeek } from "../types";

export const algebraWeek1: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 1,
  title: "Expressions and Equations",
  intro:
    "Every algebraic manipulation begins with expressions and equations. This week you build the foundation: evaluating expressions, simplifying using the order of operations, applying the properties of real numbers, and solving your first linear equations. Mastery here accelerates every topic that follows.",
  objectives: [
    "Identify and classify real numbers (natural, integer, rational, irrational).",
    "Apply the order of operations (PEMDAS) correctly to numerical and algebraic expressions.",
    "Evaluate algebraic expressions by substituting given values.",
    "Simplify expressions by combining like terms.",
    "Apply the distributive property to expand and factor simple expressions.",
    "Solve one-step and two-step linear equations in one variable.",
    "Check a solution by substituting it back into the original equation.",
  ],
  sections: [
    {
      heading: "1. The Real Number System",
      body:
        "Real numbers include all numbers on the number line.\n\n- Natural numbers: 1, 2, 3, ... (counting numbers)\n- Whole numbers: 0, 1, 2, 3, ...\n- Integers: ..., -3, -2, -1, 0, 1, 2, 3, ...\n- Rational numbers: any number expressible as p/q where p and q are integers and q is not 0. Examples: 1/2, -3/4, 0.75, 5\n- Irrational numbers: cannot be expressed as a fraction of integers. Examples: sqrt(2), pi, e\n\nEvery rational or irrational number is a real number. The real line is continuous and complete.",
      type: "concept",
    },
    {
      heading: "2. Order of Operations (PEMDAS)",
      body:
        "Always evaluate expressions in this order:\n1. Parentheses (and all grouping symbols)\n2. Exponents\n3. Multiplication and Division (left to right)\n4. Addition and Subtraction (left to right)\n\nExample 1: Evaluate 3 + 4 * 2\nMultiplication first: 4 * 2 = 8\nThen addition: 3 + 8 = 11\n\nExample 2: Evaluate (3 + 4) * 2\nParentheses first: 3 + 4 = 7\nThen multiplication: 7 * 2 = 14\n\nExample 3: Evaluate 2^3 + 4 / 2 - 1\nExponent: 2^3 = 8\nDivision: 4 / 2 = 2\nLeft to right: 8 + 2 - 1 = 9",
      type: "example",
    },
    {
      heading: "3. Evaluating Algebraic Expressions",
      body:
        "To evaluate an expression, replace each variable with its given value and compute.\n\nExample 1: Evaluate 3x - 5 when x = 4.\n3(4) - 5 = 12 - 5 = 7\n\nExample 2: Evaluate 2a^2 + b when a = 3 and b = -1.\n2(3)^2 + (-1) = 2(9) - 1 = 18 - 1 = 17\n\nExample 3: Evaluate (x + y)^2 - xy when x = 2 and y = -3.\n(2 + (-3))^2 - (2)(-3)\n= (-1)^2 - (-6)\n= 1 + 6 = 7",
      type: "example",
    },
    {
      heading: "4. Properties of Real Numbers",
      body:
        "These properties hold for all real numbers a, b, c:\n\nCommutative: a + b = b + a and a * b = b * a\nAssociative: (a + b) + c = a + (b + c) and (a * b) * c = a * (b * c)\nDistributive: a(b + c) = ab + ac\nIdentity: a + 0 = a and a * 1 = a\nInverse: a + (-a) = 0 and a * (1/a) = 1 (for a not 0)\nZero property: a * 0 = 0\n\nThese are not arbitrary rules — they are provable from the axioms of arithmetic and underlie every algebraic step you will take.",
      type: "concept",
    },
    {
      heading: "5. Combining Like Terms",
      body:
        "Like terms have the same variable raised to the same power.\n\n3x and -7x are like terms.\n5x^2 and 2x are NOT like terms.\n\nTo simplify, add or subtract the coefficients of like terms.\n\nExample 1: Simplify 4x + 3y - 2x + 5y\n= (4x - 2x) + (3y + 5y)\n= 2x + 8y\n\nExample 2: Simplify 3a^2 - 5a + 2a^2 + 7a - 1\n= (3a^2 + 2a^2) + (-5a + 7a) - 1\n= 5a^2 + 2a - 1",
      type: "example",
    },
    {
      heading: "6. The Distributive Property",
      body:
        "a(b + c) = ab + ac for any real numbers a, b, c.\n\nExample 1: Expand 3(x + 4)\n= 3x + 12\n\nExample 2: Expand -2(5x - 3)\n= -10x + 6\n\nExample 3: Expand 4(2x + 3y - 1)\n= 8x + 12y - 4\n\nExample 4: Simplify 2(x + 3) + 5(x - 1)\n= 2x + 6 + 5x - 5\n= 7x + 1\n\nWarning: When distributing a negative sign, every term inside the parentheses changes sign.\n-(x - 4) = -x + 4",
      type: "example",
    },
    {
      heading: "7. Introduction to Equations",
      body:
        "An equation is a statement that two expressions are equal.\n3x + 1 = 10 is an equation.\n\nA solution is a value that makes the equation true.\n\nTo solve an equation, isolate the variable by performing the same operation on both sides.\n\nThe three tools:\n1. Add/subtract the same number to both sides.\n2. Multiply/divide both sides by the same non-zero number.\n3. Simplify each side first (distribute, combine like terms).",
      type: "concept",
    },
    {
      heading: "8. Solving One-Step Equations",
      body:
        "Example 1: Solve x + 7 = 12.\nSubtract 7 from both sides:\nx = 5\n\nCheck: 5 + 7 = 12. True.\n\nExample 2: Solve 4x = 28.\nDivide both sides by 4:\nx = 7\n\nCheck: 4(7) = 28. True.\n\nExample 3: Solve x/3 = -5.\nMultiply both sides by 3:\nx = -15\n\nCheck: -15/3 = -5. True.",
      type: "example",
    },
    {
      heading: "9. Solving Two-Step Equations",
      body:
        "Example 1: Solve 3x + 4 = 19.\nSubtract 4: 3x = 15.\nDivide by 3: x = 5.\n\nCheck: 3(5) + 4 = 15 + 4 = 19. True.\n\nExample 2: Solve 2x - 7 = -1.\nAdd 7: 2x = 6.\nDivide by 2: x = 3.\n\nExample 3: Solve 5 - 3x = 20.\nSubtract 5: -3x = 15.\nDivide by -3: x = -5.\n\nCheck: 5 - 3(-5) = 5 + 15 = 20. True.",
      type: "example",
    },
    {
      heading: "10. Always Check Your Solution",
      body:
        "After solving, substitute the answer back into the original equation.\n\nIf the left side equals the right side, the solution is correct.\nIf not, an error was made — go back and find it.\n\nChecking takes 30 seconds and prevents losing full credit on exams.\n\nThis habit becomes especially important in later topics (rational equations, radical equations) where extraneous solutions can appear that seem to work algebraically but actually fail the original equation.",
      type: "warning",
    },
    {
      heading: "11. Word Problem Setup",
      body:
        "Many algebra problems describe a situation in words. The skill is translating words into equations.\n\nKey word translations:\n- 'Is', 'equals', 'is the same as' → =\n- 'Sum of x and 5' → x + 5\n- 'Difference of x and 3' → x - 3\n- 'Twice a number' → 2x\n- 'A number increased by 7' → x + 7\n\nExample: The sum of a number and 9 is 22. Find the number.\nTranslate: x + 9 = 22.\nSolve: x = 13.\nCheck: 13 + 9 = 22. True.",
      type: "example",
    },
    {
      heading: "12. Common Mistakes",
      body:
        "- Forgetting to apply the distributive property to all terms.\n- Dividing by a number instead of using the inverse operation (e.g., subtracting a product).\n- Sign errors when subtracting negative numbers: -(-3) = +3.\n- Treating 0/0 as valid in an equation step.\n- Combining unlike terms: 3x + 2 cannot be simplified to 5x.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Classify the number -7: natural, integer, rational, or irrational?", correctAnswer: "integer", hint: "Integers include negative whole numbers.", difficulty: "easy" },
    { id: 2, question: "Classify sqrt(5): rational or irrational?", correctAnswer: "irrational", hint: "sqrt(5) cannot be expressed as a ratio of integers.", difficulty: "easy" },
    { id: 3, question: "Evaluate: 5 + 3 * 4", correctAnswer: "17", hint: "Multiply first: 3 * 4 = 12, then add 5.", difficulty: "easy" },
    { id: 4, question: "Evaluate: (5 + 3) * 4", correctAnswer: "32", hint: "Parentheses first: 5 + 3 = 8, then 8 * 4.", difficulty: "easy" },
    { id: 5, question: "Evaluate: 2^4 - 3 * 2 + 1", correctAnswer: "11", hint: "Exponent first: 2^4 = 16. Then 3 * 2 = 6. Then 16 - 6 + 1.", difficulty: "easy" },
    { id: 6, question: "Evaluate 4x - 3 when x = 5.", correctAnswer: "17", hint: "Substitute x = 5: 4(5) - 3.", difficulty: "easy" },
    { id: 7, question: "Evaluate a^2 - 2b when a = 3 and b = 4.", correctAnswer: "1", hint: "a^2 = 9, 2b = 8. Then 9 - 8 = 1.", difficulty: "easy" },
    { id: 8, question: "Simplify: 5x + 3 - 2x + 7", correctAnswer: "3x + 10", hint: "Combine like terms: (5x - 2x) = 3x and (3 + 7) = 10.", difficulty: "easy" },
    { id: 9, question: "Simplify: 4a^2 - 3a + a^2 + 5a", correctAnswer: "5a^2 + 2a", hint: "Combine a^2 terms and a terms separately.", difficulty: "medium" },
    { id: 10, question: "Expand: 3(2x - 5)", correctAnswer: "6x - 15", hint: "Distribute 3 to each term: 3*2x and 3*(-5).", difficulty: "easy" },
    { id: 11, question: "Expand: -4(x + 3)", correctAnswer: "-4x - 12", hint: "Distribute -4: -4*x and -4*3.", difficulty: "easy" },
    { id: 12, question: "Simplify: 2(x + 4) + 3(x - 2)", correctAnswer: "5x + 2", hint: "Expand both: 2x + 8 + 3x - 6. Then combine.", difficulty: "medium" },
    { id: 13, question: "Solve: x + 8 = 15", correctAnswer: "7", hint: "Subtract 8 from both sides.", difficulty: "easy" },
    { id: 14, question: "Solve: x - 5 = -3", correctAnswer: "2", hint: "Add 5 to both sides.", difficulty: "easy" },
    { id: 15, question: "Solve: 3x = 21", correctAnswer: "7", hint: "Divide both sides by 3.", difficulty: "easy" },
    { id: 16, question: "Solve: x/4 = -6", correctAnswer: "-24", hint: "Multiply both sides by 4.", difficulty: "easy" },
    { id: 17, question: "Solve: 2x + 5 = 13", correctAnswer: "4", hint: "Subtract 5, then divide by 2.", difficulty: "easy" },
    { id: 18, question: "Solve: 4x - 3 = 9", correctAnswer: "3", hint: "Add 3 to both sides, then divide by 4.", difficulty: "easy" },
    { id: 19, question: "Solve: -3x + 7 = 22", correctAnswer: "-5", hint: "Subtract 7: -3x = 15. Divide by -3.", difficulty: "medium" },
    { id: 20, question: "Solve: 5 - 2x = -1", correctAnswer: "3", hint: "Subtract 5: -2x = -6. Divide by -2.", difficulty: "medium" },
    { id: 21, question: "Solve: 6x - 4 = 2x + 8", correctAnswer: "3", hint: "Move x terms to one side: 4x = 12.", difficulty: "medium" },
    { id: 22, question: "The sum of a number and 14 is 31. Find the number.", correctAnswer: "17", hint: "Translate: x + 14 = 31.", difficulty: "easy" },
    { id: 23, question: "Three times a number minus 5 is 16. Find the number.", correctAnswer: "7", hint: "Translate: 3x - 5 = 16.", difficulty: "medium" },
    { id: 24, question: "Evaluate: -(3x - 2) when x = 4", correctAnswer: "-10", hint: "First substitute: -(12 - 2) = -(10).", difficulty: "medium" },
    { id: 25, question: "Simplify: 5(2x - 1) - 3(x + 4)", correctAnswer: "7x - 17", hint: "Expand: 10x - 5 - 3x - 12. Combine like terms.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Evaluate: 8 + 2 * 3 - 4", correctAnswer: "10", hint: "Multiply first: 2*3=6. Then 8+6-4.", difficulty: "easy" },
    { id: 2, question: "Evaluate 3x^2 - x when x = 2.", correctAnswer: "10", hint: "3(4) - 2 = 12 - 2 = 10.", difficulty: "easy" },
    { id: 3, question: "Simplify: 7x - 3 + 2x + 8", correctAnswer: "9x + 5", hint: "Combine x terms and constant terms.", difficulty: "easy" },
    { id: 4, question: "Expand: -3(2x - 5)", correctAnswer: "-6x + 15", hint: "Distribute -3 to both terms.", difficulty: "easy" },
    { id: 5, question: "Solve: x + 11 = 4", correctAnswer: "-7", hint: "Subtract 11 from both sides.", difficulty: "easy" },
    { id: 6, question: "Solve: 5x = -35", correctAnswer: "-7", hint: "Divide both sides by 5.", difficulty: "easy" },
    { id: 7, question: "Solve: 2x + 9 = 1", correctAnswer: "-4", hint: "Subtract 9: 2x = -8. Divide by 2.", difficulty: "medium" },
    { id: 8, question: "Solve: -4x - 3 = 13", correctAnswer: "-4", hint: "Add 3: -4x = 16. Divide by -4.", difficulty: "medium" },
    { id: 9, question: "Simplify: 3(x + 5) - 2(x - 1)", correctAnswer: "x + 17", hint: "Expand: 3x+15 - 2x+2. Combine.", difficulty: "medium" },
    { id: 10, question: "Twice a number plus 7 equals 3. Find the number.", correctAnswer: "-2", hint: "2x + 7 = 3. Subtract 7, divide by 2.", difficulty: "medium" },
  ],
};
