import type { CourseWeek } from "../types";

export const precalculusWeek4: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 4,
  title: "Exponential Functions",
  intro:
    "Exponential functions model the most important real-world processes: population growth, radioactive decay, compound interest, and viral spread. Unlike polynomial growth, exponential growth accelerates continuously — doubling, then doubling again. This week you master graphing, transformations, and the number e, all of which reappear immediately in Calculus I when you differentiate exponential functions.",
  objectives: [
    "Evaluate and simplify expressions with integer and rational exponents.",
    "Define exponential functions f(x) = a^x and state the natural domain and range.",
    "Identify and apply growth vs. decay based on the base a.",
    "Graph exponential functions and describe their key features.",
    "Apply transformations to exponential graphs.",
    "Use the natural base e and understand its significance.",
    "Solve exponential equations by matching bases or using logarithms.",
    "Apply compound interest and continuous growth formulas.",
  ],
  sections: [
    {
      heading: "1. Exponent Review",
      body:
        "Key rules (a > 0, b > 0, m and n rational):\na^m * a^n = a^(m+n)\na^m / a^n = a^(m-n)\n(a^m)^n = a^(mn)\n(ab)^m = a^m * b^m\na^0 = 1\na^(-n) = 1/a^n\na^(1/n) = nth root of a\na^(m/n) = (nth root of a)^m\n\nExample: Simplify (2^3 * 2^(-1))^2 = (2^2)^2 = 2^4 = 16.\nExample: 27^(2/3) = (cube root of 27)^2 = 3^2 = 9.",
      type: "concept",
    },
    {
      heading: "2. Defining Exponential Functions",
      body:
        "An exponential function has the form f(x) = a^x where:\n- a > 0 (base must be positive)\n- a is not 1 (if a = 1, f(x) = 1 for all x — not very useful)\n- x is any real number\n\nDomain: all real numbers (-inf, inf).\nRange: (0, inf). Exponential functions are always positive.\n\nTwo behaviors:\n- a > 1: GROWTH. f is increasing. As x goes to -inf, f approaches 0. As x goes to +inf, f goes to infinity.\n- 0 < a < 1: DECAY. f is decreasing. As x goes to +inf, f approaches 0.",
      type: "concept",
    },
    {
      heading: "3. The Natural Base e",
      body:
        "The number e ≈ 2.71828... is defined as:\ne = lim n->inf (1 + 1/n)^n\n\nIt arises naturally in continuous growth models. The function f(x) = e^x is THE exponential function of calculus because its derivative is itself: d/dx(e^x) = e^x.\n\nPractical values:\ne^0 = 1\ne^1 ≈ 2.718\ne^(-1) ≈ 0.368\ne^2 ≈ 7.389\n\nThe function f(x) = e^x is increasing, has y-intercept (0, 1), and the x-axis (y = 0) is a horizontal asymptote as x goes to -infinity.",
      type: "concept",
    },
    {
      heading: "4. Graphing Exponential Functions",
      body:
        "Key points for f(x) = a^x:\nf(-1) = 1/a, f(0) = 1, f(1) = a.\nThe y-intercept is always (0, 1).\nHorizontal asymptote: y = 0.\n\nExample 1: f(x) = 2^x. Points: (-1, 1/2), (0, 1), (1, 2), (2, 4). Growing steeply to the right.\n\nExample 2: f(x) = (1/2)^x = 2^(-x). Same shape as 2^x, reflected over y-axis. Points: (-1, 2), (0, 1), (1, 1/2). Decaying.",
      type: "example",
    },
    {
      heading: "5. Transformations of Exponential Graphs",
      body:
        "Starting from f(x) = a^x:\n- f(x) + k: shift up k.\n- f(x) - k: shift down k.\n- f(x - h): shift right h.\n- f(x + h): shift left h.\n- -f(x): reflect over x-axis.\n- f(-x): reflect over y-axis (= decay if a was growth).\n\nExample 1: g(x) = 2^x + 3. Shifts graph up 3. HA moves to y = 3.\n\nExample 2: g(x) = e^(x-1) - 2. Shift right 1, down 2. HA: y = -2. y-intercept: e^(-1) - 2 ≈ -1.63.",
      type: "example",
    },
    {
      heading: "6. Compound Interest Formula",
      body:
        "If P dollars is invested at annual rate r (as a decimal), compounded n times per year for t years:\nA = P(1 + r/n)^(nt)\n\nExample: Invest $1000 at 6% annual rate, compounded monthly for 5 years.\nA = 1000(1 + 0.06/12)^(12*5)\n= 1000(1.005)^60\n≈ 1000 * 1.3489\n≈ $1348.85\n\nCompared to simple interest: A = 1000(1 + 0.06*5) = $1300.",
      type: "example",
    },
    {
      heading: "7. Continuous Compound Interest and e",
      body:
        "When compounding is continuous (n goes to infinity):\nA = Pe^(rt)\n\nThis is where e comes from in finance.\n\nExample: $1000 at 6% for 5 years continuously compounded:\nA = 1000 * e^(0.06*5) = 1000 * e^0.3 ≈ 1000 * 1.3499 ≈ $1349.86.\n\nThe continuous model A = Pe^(rt) and the decay model A = Pe^(-rt) appear constantly in calculus (population models, Newton's law of cooling, radioactive decay).",
      type: "example",
    },
    {
      heading: "8. Solving Exponential Equations by Matching Bases",
      body:
        "If the equation can be written with the same base on both sides, set the exponents equal.\n\nExample 1: Solve 2^(x+1) = 8.\n8 = 2^3. So 2^(x+1) = 2^3.\nExponents must be equal: x + 1 = 3. x = 2.\n\nExample 2: Solve 9^x = 27.\n9 = 3^2, 27 = 3^3.\n(3^2)^x = 3^3. 3^(2x) = 3^3.\n2x = 3. x = 3/2.\n\nExample 3: Solve 4^(2x-1) = 64.\n64 = 4^3. So 2x - 1 = 3. 2x = 4. x = 2.",
      type: "example",
    },
    {
      heading: "9. Solving Exponential Equations with Logarithms",
      body:
        "When bases cannot be matched, take the log of both sides. (Logarithms are covered in depth next week.)\n\nExample: Solve 5^x = 20.\nln(5^x) = ln(20)\nx * ln(5) = ln(20)\nx = ln(20)/ln(5) ≈ 2.996/1.609 ≈ 1.861.\n\nAlternatively: log(5^x) = log(20). x*log(5) = log(20). x = log(20)/log(5).\n\nThe two methods give the same answer (change-of-base formula).",
      type: "example",
    },
    {
      heading: "10. Half-Life and Radioactive Decay",
      body:
        "Radioactive decay follows: A(t) = A_0 * e^(-kt) or A(t) = A_0 * (1/2)^(t/h) where h is the half-life.\n\nExample: Carbon-14 has half-life ≈ 5730 years. A sample starts with 200 grams.\nA(t) = 200 * (1/2)^(t/5730).\nAfter 11460 years: A = 200 * (1/2)^2 = 200/4 = 50 grams.\n\nDecay constant: if half-life is h, then k = ln(2)/h. A(t) = A_0 * e^(-ln(2)*t/h).",
      type: "example",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Thinking a^(-x) is negative: a^(-x) = 1/a^x, still positive.\n- Confusing growth and decay: a > 1 is growth, 0 < a < 1 is decay.\n- Writing e^2 as 2e (wrong): e^2 means e*e ≈ 7.389, not 2e.\n- Forgetting to transform the horizontal asymptote when shifting vertically.\n- In compound interest, using r as a percentage instead of a decimal.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Simplify: 3^4 * 3^(-2).", correctAnswer: "9", hint: "3^(4-2) = 3^2.", difficulty: "easy" },
    { id: 2, question: "Evaluate: 8^(2/3).", correctAnswer: "4", hint: "Cube root of 8 is 2. 2^2 = 4.", difficulty: "easy" },
    { id: 3, question: "Evaluate: 16^(-3/4).", correctAnswer: "1/8", hint: "Fourth root of 16 = 2. 2^3 = 8. Then take reciprocal.", difficulty: "medium" },
    { id: 4, question: "Is f(x) = 3^x growth or decay? State domain and range.", correctAnswer: "growth; domain all reals; range (0, inf)", hint: "Base 3 > 1 means growth.", difficulty: "easy" },
    { id: 5, question: "Is f(x) = (0.5)^x growth or decay? State domain and range.", correctAnswer: "decay; domain all reals; range (0, inf)", hint: "Base 0.5 is between 0 and 1.", difficulty: "easy" },
    { id: 6, question: "Evaluate e^0 and e^1 (exact values, then approximate e^1 to 3 decimal places).", correctAnswer: "e^0 = 1; e^1 = e ≈ 2.718", hint: "e is approximately 2.718.", difficulty: "easy" },
    { id: 7, question: "State the horizontal asymptote of f(x) = 5^x.", correctAnswer: "y = 0", hint: "As x goes to -inf, 5^x approaches 0.", difficulty: "easy" },
    { id: 8, question: "Describe the transformation: g(x) = 2^x - 3 relative to f(x) = 2^x.", correctAnswer: "shift down 3", hint: "Subtracting 3 outside the function shifts down.", difficulty: "easy" },
    { id: 9, question: "State the new HA of g(x) = 2^x - 3.", correctAnswer: "y = -3", hint: "Original HA y=0 shifts down 3.", difficulty: "easy" },
    { id: 10, question: "Describe: g(x) = e^(x+2) + 1.", correctAnswer: "shift left 2, shift up 1", hint: "(x+2) shifts left 2, +1 shifts up 1.", difficulty: "medium" },
    { id: 11, question: "Solve: 3^x = 81.", correctAnswer: "4", hint: "81 = 3^4.", difficulty: "easy" },
    { id: 12, question: "Solve: 4^(x-1) = 16.", correctAnswer: "3", hint: "16 = 4^2. So x-1=2.", difficulty: "easy" },
    { id: 13, question: "Solve: (1/2)^x = 32.", correctAnswer: "-5", hint: "(1/2)^x = 2^(-x). 32 = 2^5. So -x=5.", difficulty: "medium" },
    { id: 14, question: "Solve: 27^x = 9. Express x as a fraction.", correctAnswer: "2/3", hint: "27 = 3^3, 9 = 3^2. 3^(3x)=3^2. 3x=2.", difficulty: "medium" },
    { id: 15, question: "$2000 is invested at 4% compounded quarterly for 10 years. Find A (round to the nearest cent).", correctAnswer: "$2971.89", hint: "A = 2000(1+0.04/4)^(40) = 2000(1.01)^40.", difficulty: "medium" },
    { id: 16, question: "$5000 is invested at 3% continuously compounded for 8 years. Find A (use e^0.24 ≈ 1.2712).", correctAnswer: "$6356.00", hint: "A = 5000 * e^(0.03*8) = 5000 * e^0.24.", difficulty: "medium" },
    { id: 17, question: "A radioactive element has half-life 10 years. Starting with 100g, how much remains after 30 years?", correctAnswer: "12.5 g", hint: "3 half-lives: 100 * (1/2)^3.", difficulty: "medium" },
    { id: 18, question: "A bacteria colony doubles every 3 hours. Starting with 500 bacteria, how many after 12 hours?", correctAnswer: "8000", hint: "4 doublings: 500 * 2^4.", difficulty: "medium" },
    { id: 19, question: "Find the y-intercept of g(x) = 3 * e^x - 1.", correctAnswer: "2", hint: "g(0) = 3*1 - 1 = 2.", difficulty: "easy" },
    { id: 20, question: "Solve 2^(3x) = 2^(x+4).", correctAnswer: "2", hint: "Same base: 3x = x+4. 2x=4.", difficulty: "easy" },
    { id: 21, question: "Which grows faster for large x: f(x) = x^10 or g(x) = 2^x?", correctAnswer: "g(x) = 2^x", hint: "Exponential growth always eventually outpaces polynomial growth.", difficulty: "medium" },
    { id: 22, question: "The population of a city is modeled by P(t) = 50000 * e^(0.02t). What is the population at t=0?", correctAnswer: "50000", hint: "e^0 = 1.", difficulty: "easy" },
    { id: 23, question: "For P(t) = 50000 * e^(0.02t), what is the approximate population after 10 years? (Use e^0.2 ≈ 1.2214)", correctAnswer: "61070", hint: "50000 * 1.2214 = 61070.", difficulty: "medium" },
    { id: 24, question: "Solve: 5^(2x+1) = 125.", correctAnswer: "1", hint: "125 = 5^3. 2x+1=3. x=1.", difficulty: "medium" },
    { id: 25, question: "Compare: which is larger, e^3 or 3^e? (Use e ≈ 2.718, e^3 ≈ 20.09, 3^e ≈ 3^2.718 ≈ 19.81)", correctAnswer: "e^3 is larger", hint: "e^3 ≈ 20.09 > 3^e ≈ 19.81.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Evaluate: 125^(1/3).", correctAnswer: "5", hint: "Cube root of 125.", difficulty: "easy" },
    { id: 2, question: "Is f(x) = (2/3)^x growth or decay?", correctAnswer: "decay", hint: "Base 2/3 is between 0 and 1.", difficulty: "easy" },
    { id: 3, question: "State the HA of g(x) = 4^x + 5.", correctAnswer: "y = 5", hint: "Original HA y=0 shifts up 5.", difficulty: "easy" },
    { id: 4, question: "Solve: 2^(x+3) = 64.", correctAnswer: "3", hint: "64 = 2^6. x+3=6.", difficulty: "easy" },
    { id: 5, question: "Solve: 9^x = 27.", correctAnswer: "3/2", hint: "9 = 3^2, 27 = 3^3. 3^(2x)=3^3. 2x=3.", difficulty: "medium" },
    { id: 6, question: "Describe all transformations of g(x) = -e^(x-1) + 2 relative to f(x) = e^x.", correctAnswer: "shift right 1, reflect over x-axis, shift up 2", hint: "(x-1) is right 1, negative is reflect, +2 is up 2.", difficulty: "medium" },
    { id: 7, question: "$1000 at 5% compounded annually for 3 years. Find A.", correctAnswer: "$1157.63", hint: "A = 1000(1.05)^3 = 1000 * 1.157625.", difficulty: "medium" },
    { id: 8, question: "A sample of 80g decays by half every 5 years. How much after 20 years?", correctAnswer: "5 g", hint: "4 half-lives: 80 * (1/2)^4 = 80/16.", difficulty: "medium" },
    { id: 9, question: "Find the y-intercept of f(x) = 2 * 3^(x+1).", correctAnswer: "6", hint: "f(0) = 2 * 3^1 = 6.", difficulty: "easy" },
    { id: 10, question: "Solve: 4^(x+1) = 8^x.", correctAnswer: "4", hint: "4=2^2, 8=2^3. 2^(2x+2) = 2^(3x). 2x+2=3x.", difficulty: "challenge" },
  ],
};
