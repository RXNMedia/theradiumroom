import type { CourseWeek } from "../types";

export const algebraWeek10: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 10,
  title: "Radicals and Rational Exponents",
  intro:
    "Radicals extend the number system beyond what can be expressed with integers and fractions. This week you connect radical notation to rational exponents, simplify radical expressions, perform arithmetic on radicals, rationalize denominators, and solve radical equations. These skills are essential for geometry, trigonometry, and the derivative rules of calculus.",
  objectives: [
    "Convert between radical notation and rational exponent notation.",
    "Simplify radical expressions using the product and quotient rules.",
    "Rationalize denominators involving square roots and cube roots.",
    "Add and subtract like radicals by combining like terms.",
    "Multiply radical expressions using the distributive property and FOIL.",
    "Solve radical equations and check for extraneous solutions.",
    "Simplify higher-order radicals and radicals with multiple variables.",
  ],
  sections: [
    {
      heading: "1. Radical Notation and Definitions",
      body:
        "The square root sqrt(a) is the non-negative number whose square equals a.\nsqrt(9) = 3 because 3^2 = 9.\n\nThe nth root is written as n-root(a) or a^(1/n).\n\nPrincipal root: the non-negative root. sqrt(4) = 2, not -2.\n\nNote: sqrt(a^2) = |a| for real numbers. This matters when a might be negative.\nsqrt(x^2) = |x|, not just x.\n\nFor odd roots: n-root(-8) = -2 since (-2)^3 = -8. Odd roots of negatives are real.",
      type: "concept",
    },
    {
      heading: "2. Rational Exponents",
      body:
        "Rational exponents connect to radicals:\na^(1/n) = n-root(a)\na^(m/n) = (n-root(a))^m = n-root(a^m)\n\nExamples:\n8^(1/3) = cube-root(8) = 2\n27^(2/3) = (cube-root(27))^2 = 3^2 = 9\n16^(3/4) = (4th-root(16))^3 = 2^3 = 8\n(-8)^(1/3) = -2\n4^(-1/2) = 1/sqrt(4) = 1/2\n\nAll exponent rules apply to rational exponents.",
      type: "example",
    },
    {
      heading: "3. Product and Quotient Rules for Radicals",
      body:
        "Product rule: sqrt(a) * sqrt(b) = sqrt(ab)   (for a, b >= 0)\nQuotient rule: sqrt(a)/sqrt(b) = sqrt(a/b)\n\nSimplifying: find the largest perfect square factor.\n\nExample 1: sqrt(50) = sqrt(25 * 2) = 5*sqrt(2)\nExample 2: sqrt(72) = sqrt(36 * 2) = 6*sqrt(2)\nExample 3: sqrt(200) = sqrt(100 * 2) = 10*sqrt(2)\nExample 4: sqrt(18x^3) = sqrt(9 * 2 * x^2 * x) = 3x*sqrt(2x) (assuming x >= 0)",
      type: "example",
    },
    {
      heading: "4. Simplifying Radical Expressions with Variables",
      body:
        "Divide the exponent by the index. The quotient goes outside, the remainder stays inside.\n\nExample 1: sqrt(x^7) = sqrt(x^6 * x) = x^3 * sqrt(x)\nExample 2: cube-root(a^8) = a^2 * cube-root(a^2) (8 = 2*3 + 2)\nExample 3: sqrt(12x^4y^3) = sqrt(4 * 3 * x^4 * y^2 * y) = 2x^2y*sqrt(3y)\n\nAlways factor out the largest perfect nth power.",
      type: "example",
    },
    {
      heading: "5. Adding and Subtracting Radicals",
      body:
        "Like radicals have the same index and same radicand. Add/subtract coefficients only.\n\n5*sqrt(3) + 2*sqrt(3) = 7*sqrt(3)\n6*sqrt(5) - sqrt(5) = 5*sqrt(5)\n\nSimplify first, then combine:\nExample: 3*sqrt(12) + sqrt(75) - 2*sqrt(3)\n= 3*sqrt(4*3) + sqrt(25*3) - 2*sqrt(3)\n= 6*sqrt(3) + 5*sqrt(3) - 2*sqrt(3)\n= 9*sqrt(3)",
      type: "example",
    },
    {
      heading: "6. Multiplying Radical Expressions",
      body:
        "Use the product rule and distributive property (including FOIL).\n\nExample 1: sqrt(2) * sqrt(8) = sqrt(16) = 4\n\nExample 2: sqrt(3)(sqrt(6) + 2*sqrt(3))\n= sqrt(18) + 2*3 = 3*sqrt(2) + 6\n\nExample 3: (sqrt(x) + 3)(sqrt(x) - 3) = x - 9 (difference of squares)\n\nExample 4: (2*sqrt(3) + sqrt(5))^2\n= 4*3 + 2*2*sqrt(3)*sqrt(5) + 5\n= 12 + 4*sqrt(15) + 5 = 17 + 4*sqrt(15)",
      type: "example",
    },
    {
      heading: "7. Rationalizing the Denominator: Monomial",
      body:
        "An expression with a radical in the denominator is not fully simplified. Rationalize by multiplying by 1 in a form that eliminates the radical.\n\nExample 1: Rationalize 3/sqrt(5).\nMultiply by sqrt(5)/sqrt(5): 3*sqrt(5)/5.\n\nExample 2: Rationalize 2/sqrt(12).\n2/sqrt(12) = 2/(2*sqrt(3)) = 1/sqrt(3).\nMultiply by sqrt(3)/sqrt(3): sqrt(3)/3.\n\nExample 3: Rationalize 4/cube-root(2).\nMultiply by cube-root(4)/cube-root(4) (need cube-root(2^3)=2):\n4*cube-root(4)/2 = 2*cube-root(4).",
      type: "example",
    },
    {
      heading: "8. Rationalizing: Binomial Denominators (Conjugates)",
      body:
        "When the denominator has the form a + sqrt(b), multiply by the conjugate a - sqrt(b).\n\nExample: Rationalize 5/(3 + sqrt(2)).\nMultiply by (3 - sqrt(2))/(3 - sqrt(2)):\n= 5(3 - sqrt(2))/(9 - 2)\n= 5(3 - sqrt(2))/7\n= (15 - 5*sqrt(2))/7\n\nThe conjugate eliminates the radical from the denominator via difference of squares.",
      type: "example",
    },
    {
      heading: "9. Solving Radical Equations",
      body:
        "To solve an equation with a radical:\n1. Isolate the radical on one side.\n2. Raise both sides to the power equal to the index (square both sides for sqrt).\n3. Solve the resulting equation.\n4. CHECK ALL SOLUTIONS — squaring can introduce extraneous solutions.\n\nExample: Solve sqrt(x + 3) = 4.\nSquare both sides: x + 3 = 16 → x = 13.\nCheck: sqrt(13+3) = sqrt(16) = 4. True.",
      type: "example",
    },
    {
      heading: "10. Extraneous Solutions in Radical Equations",
      body:
        "Example: Solve sqrt(3x - 2) = x - 2.\nSquare: 3x - 2 = (x-2)^2 = x^2 - 4x + 4.\n0 = x^2 - 7x + 6 = (x-1)(x-6).\nx = 1 or x = 6.\n\nCheck x = 1: sqrt(1) = -1? No. sqrt(3-2)=1 and 1-2=-1. 1 ≠ -1. EXTRANEOUS.\nCheck x = 6: sqrt(16) = 4 and 6-2=4. True.\n\nSolution: x = 6 only.",
      type: "example",
    },
    {
      heading: "11. Higher-Order Radicals and Rational Exponent Arithmetic",
      body:
        "All standard exponent rules apply when exponents are rational.\n\nx^(1/2) * x^(1/3) = x^(1/2 + 1/3) = x^(5/6)\n\n(x^(2/3))^(3/4) = x^(2/3 * 3/4) = x^(1/2) = sqrt(x)\n\nx^(1/2) / x^(1/4) = x^(1/2 - 1/4) = x^(1/4)\n\nThis is especially important in calculus where derivatives of root functions are computed using rational exponents.",
      type: "example",
    },
    {
      heading: "12. Common Mistakes",
      body:
        "- sqrt(a + b) ≠ sqrt(a) + sqrt(b). For example, sqrt(9 + 16) = 5, not 3 + 4 = 7.\n- Not checking for extraneous solutions after squaring.\n- Forgetting to take the absolute value: sqrt(x^2) = |x|, not x.\n- Simplifying cube-root(-8) is valid (-2), but sqrt(-4) is not real.\n- Leaving radicals in the denominator (not rationalized).\n- When multiplying, using sqrt(a) * sqrt(b) = sqrt(ab) only works for like indices.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Simplify: sqrt(49)", correctAnswer: "7", hint: "7^2 = 49.", difficulty: "easy" },
    { id: 2, question: "Simplify: cube-root(125)", correctAnswer: "5", hint: "5^3 = 125.", difficulty: "easy" },
    { id: 3, question: "Write in radical form: 16^(1/4)", correctAnswer: "fourth-root(16) = 2", hint: "16 = 2^4, so 16^(1/4) = 2.", difficulty: "easy" },
    { id: 4, question: "Write in radical form: 27^(2/3)", correctAnswer: "9", hint: "(cube-root(27))^2 = 3^2 = 9.", difficulty: "easy" },
    { id: 5, question: "Simplify: sqrt(48)", correctAnswer: "4*sqrt(3)", hint: "48 = 16 * 3. sqrt(16) = 4.", difficulty: "easy" },
    { id: 6, question: "Simplify: sqrt(75)", correctAnswer: "5*sqrt(3)", hint: "75 = 25 * 3.", difficulty: "easy" },
    { id: 7, question: "Simplify: sqrt(18x^5)", correctAnswer: "3x^2*sqrt(2x)", hint: "18x^5 = 9 * 2 * x^4 * x. sqrt(9x^4) = 3x^2.", difficulty: "medium" },
    { id: 8, question: "Add: 3*sqrt(5) + 7*sqrt(5)", correctAnswer: "10*sqrt(5)", hint: "Like radicals: add coefficients.", difficulty: "easy" },
    { id: 9, question: "Simplify: 2*sqrt(8) + 3*sqrt(2)", correctAnswer: "7*sqrt(2)", hint: "2*sqrt(8) = 2*2*sqrt(2) = 4*sqrt(2). Then 4+3=7.", difficulty: "medium" },
    { id: 10, question: "Simplify: sqrt(50) - 2*sqrt(18)", correctAnswer: "-sqrt(2)", hint: "sqrt(50)=5sqrt(2), 2sqrt(18)=6sqrt(2). Then 5-6=-1.", difficulty: "medium" },
    { id: 11, question: "Multiply: sqrt(3) * sqrt(15)", correctAnswer: "3*sqrt(5)", hint: "sqrt(45) = sqrt(9*5) = 3*sqrt(5).", difficulty: "easy" },
    { id: 12, question: "Multiply: sqrt(5)(sqrt(10) - sqrt(5))", correctAnswer: "5*sqrt(2) - 5", hint: "sqrt(5)*sqrt(10)=sqrt(50)=5sqrt(2). sqrt(5)*sqrt(5)=5.", difficulty: "medium" },
    { id: 13, question: "Multiply: (sqrt(3) + 2)(sqrt(3) - 2)", correctAnswer: "-1", hint: "Difference of squares: 3 - 4 = -1.", difficulty: "medium" },
    { id: 14, question: "Rationalize: 6/sqrt(3)", correctAnswer: "2*sqrt(3)", hint: "Multiply by sqrt(3)/sqrt(3): 6sqrt(3)/3 = 2sqrt(3).", difficulty: "easy" },
    { id: 15, question: "Rationalize: 5/(sqrt(7) - 2)", correctAnswer: "5(sqrt(7) + 2)/3", hint: "Multiply by conjugate (sqrt(7)+2): denom = 7-4=3.", difficulty: "medium" },
    { id: 16, question: "Rationalize: 3/(4 + sqrt(5))", correctAnswer: "3(4 - sqrt(5))/11", hint: "Conjugate: 4-sqrt(5). Denom: 16-5=11.", difficulty: "medium" },
    { id: 17, question: "Solve: sqrt(x) = 7", correctAnswer: "49", hint: "Square both sides: x = 49.", difficulty: "easy" },
    { id: 18, question: "Solve: sqrt(2x + 1) = 5", correctAnswer: "12", hint: "Square: 2x + 1 = 25. Then 2x = 24.", difficulty: "easy" },
    { id: 19, question: "Solve: sqrt(x - 3) = x - 9", correctAnswer: "no solution (both solutions are extraneous)", hint: "Square: x-3=(x-9)^2. Solve and check. x=28: sqrt(25)=5, 28-9=19. 5≠19. x=4: sqrt(1)=1, 4-9=-5. Extraneous.", difficulty: "challenge" },
    { id: 20, question: "Solve: cube-root(x + 4) = 3", correctAnswer: "23", hint: "Cube both sides: x + 4 = 27.", difficulty: "medium" },
    { id: 21, question: "Simplify: x^(3/4) * x^(1/4)", correctAnswer: "x", hint: "Add exponents: 3/4 + 1/4 = 1.", difficulty: "medium" },
    { id: 22, question: "Simplify: (x^(1/2))^4", correctAnswer: "x^2", hint: "Multiply exponents: (1/2)*4 = 2.", difficulty: "easy" },
    { id: 23, question: "Simplify: sqrt(12x^2y^4)", correctAnswer: "2xy^2*sqrt(3)", hint: "12x^2y^4 = 4*3*x^2*y^4. sqrt(4x^2y^4) = 2xy^2.", difficulty: "medium" },
    { id: 24, question: "Solve: sqrt(3x + 1) - 1 = x", correctAnswer: "x = 0 or x = 1", hint: "Isolate radical: sqrt(3x+1) = x+1. Square: 3x+1=x^2+2x+1. Factor: x(x-1)=0. Check both.", difficulty: "challenge" },
    { id: 25, question: "Simplify: (27x^6)^(2/3)", correctAnswer: "9x^4", hint: "27^(2/3)=(cube-root(27))^2=9. (x^6)^(2/3)=x^4.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Simplify: sqrt(144)", correctAnswer: "12", hint: "12^2 = 144.", difficulty: "easy" },
    { id: 2, question: "Write as a radical: 8^(2/3)", correctAnswer: "4", hint: "(cube-root(8))^2 = 2^2 = 4.", difficulty: "easy" },
    { id: 3, question: "Simplify: sqrt(32)", correctAnswer: "4*sqrt(2)", hint: "32 = 16 * 2.", difficulty: "easy" },
    { id: 4, question: "Add: 4*sqrt(7) + 2*sqrt(7) - sqrt(7)", correctAnswer: "5*sqrt(7)", hint: "Combine coefficients: 4+2-1=5.", difficulty: "easy" },
    { id: 5, question: "Simplify: 3*sqrt(27) - 2*sqrt(48)", correctAnswer: "9*sqrt(3) - 8*sqrt(3) = sqrt(3)", hint: "3sqrt(27)=9sqrt(3), 2sqrt(48)=8sqrt(3).", difficulty: "medium" },
    { id: 6, question: "Multiply: (sqrt(5) + 3)(sqrt(5) - 3)", correctAnswer: "-4", hint: "Difference of squares: 5 - 9 = -4.", difficulty: "medium" },
    { id: 7, question: "Rationalize: 4/sqrt(2)", correctAnswer: "2*sqrt(2)", hint: "Multiply by sqrt(2)/sqrt(2): 4sqrt(2)/2.", difficulty: "easy" },
    { id: 8, question: "Solve: sqrt(4x - 3) = 5", correctAnswer: "7", hint: "Square: 4x - 3 = 25. Then 4x = 28.", difficulty: "medium" },
    { id: 9, question: "Solve and check: sqrt(x + 6) = x. Is x = -2 extraneous?", correctAnswer: "x = 3 only (x = -2 is extraneous)", hint: "Square: x+6=x^2. x^2-x-6=0. (x-3)(x+2)=0. Check: sqrt(-2+6)=2, but -2≠2.", difficulty: "challenge" },
    { id: 10, question: "Simplify: x^(2/3) / x^(1/6)", correctAnswer: "x^(1/2)", hint: "Subtract exponents: 2/3 - 1/6 = 4/6 - 1/6 = 3/6 = 1/2.", difficulty: "medium" },
  ],
};
