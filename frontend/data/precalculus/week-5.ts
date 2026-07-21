import type { CourseWeek } from "../types";

export const precalculusWeek5: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 5,
  title: "Logarithmic Functions",
  intro:
    "Logarithms are the inverses of exponential functions. Every equation you could not solve last week by matching bases can be solved this week with logarithms. Beyond equation-solving, logarithms compress enormous scales into manageable numbers — earthquakes, sound intensity, pH — and they are the key to differentiating exponential functions in calculus.",
  objectives: [
    "Convert between exponential and logarithmic form.",
    "Evaluate common logarithms (base 10) and natural logarithms (base e).",
    "Apply the three logarithm properties: product, quotient, and power rules.",
    "Expand and condense logarithmic expressions.",
    "Graph logarithmic functions and identify key features.",
    "Solve logarithmic equations and check for extraneous solutions.",
    "Apply the change-of-base formula.",
    "Use logarithms to solve real-world exponential models.",
  ],
  sections: [
    {
      heading: "1. Logarithm Definition",
      body:
        "log_a(x) = y means a^y = x (read: log base a of x equals y).\n\nIn other words: the logarithm is the exponent you put on the base a to get x.\n\nExample 1: log_2(8) = 3 because 2^3 = 8.\nExample 2: log_3(81) = 4 because 3^4 = 81.\nExample 3: log_5(1/25) = -2 because 5^(-2) = 1/25.\n\nTwo special values:\nlog_a(1) = 0 for any base (because a^0 = 1).\nlog_a(a) = 1 for any base (because a^1 = a).",
      type: "concept",
    },
    {
      heading: "2. Common Log and Natural Log",
      body:
        "Common logarithm: log(x) means log_10(x). Base 10 is the default when no base is written.\n\nNatural logarithm: ln(x) means log_e(x). Used everywhere in calculus.\n\nKey values:\nlog(1) = 0, log(10) = 1, log(100) = 2, log(1000) = 3.\nln(1) = 0, ln(e) = 1, ln(e^2) = 2, ln(e^(-1)) = -1.\n\nInverse relationships:\n10^(log(x)) = x and log(10^x) = x.\ne^(ln(x)) = x and ln(e^x) = x.\n\nThese inverse cancellations are among the most used identities in calculus.",
      type: "concept",
    },
    {
      heading: "3. Converting Between Forms",
      body:
        "Exponential form: a^y = x.\nLogarithmic form: log_a(x) = y.\n\nExample 1: Write 3^4 = 81 in log form.\nlog_3(81) = 4.\n\nExample 2: Write log_2(32) = 5 in exponential form.\n2^5 = 32.\n\nExample 3: Write e^2 = x in log form.\nln(x) = 2.\n\nPractice converting freely in both directions — this is the core skill for solving equations.",
      type: "example",
    },
    {
      heading: "4. Properties of Logarithms",
      body:
        "Let a > 0, a is not 1, and x, y > 0.\n\nProduct rule: log_a(xy) = log_a(x) + log_a(y).\nQuotient rule: log_a(x/y) = log_a(x) - log_a(y).\nPower rule: log_a(x^n) = n * log_a(x).\n\nMnemonic: multiplication becomes addition, division becomes subtraction, exponents come out front.\n\nWarning: log_a(x + y) is NOT log_a(x) + log_a(y). There is no property for sums inside a log.",
      type: "concept",
    },
    {
      heading: "5. Expanding Logarithmic Expressions",
      body:
        "Use the properties to write a single log as a sum/difference.\n\nExample 1: Expand log(x^3 * y / z^2).\n= log(x^3) + log(y) - log(z^2)\n= 3*log(x) + log(y) - 2*log(z)\n\nExample 2: Expand ln(sqrt(x) / (y^2 * z)).\nsqrt(x) = x^(1/2).\n= ln(x^(1/2)) - ln(y^2) - ln(z)\n= (1/2)*ln(x) - 2*ln(y) - ln(z)\n\nExpanding is useful for calculus: it lets you differentiate complex log expressions term by term.",
      type: "example",
    },
    {
      heading: "6. Condensing Logarithmic Expressions",
      body:
        "Reverse the properties to write a sum/difference as a single log.\n\nExample 1: Condense 3*log(x) - 2*log(y) + log(5).\n= log(x^3) - log(y^2) + log(5)\n= log(5x^3 / y^2)\n\nExample 2: Condense (1/2)*ln(x+1) - ln(3).\n= ln((x+1)^(1/2)) - ln(3)\n= ln(sqrt(x+1) / 3)\n\nCondensing is necessary before solving logarithmic equations.",
      type: "example",
    },
    {
      heading: "7. Change-of-Base Formula",
      body:
        "Calculators only have log (base 10) and ln (base e). To compute log_a(x):\nlog_a(x) = log(x)/log(a) = ln(x)/ln(a)\n\nExample 1: Compute log_5(17).\nlog_5(17) = log(17)/log(5) ≈ 1.2304/0.6990 ≈ 1.760.\n\nExample 2: Compute log_3(50).\nlog_3(50) = ln(50)/ln(3) ≈ 3.912/1.099 ≈ 3.561.\n\nVerify: 3^3.561 ≈ 50. Check.",
      type: "example",
    },
    {
      heading: "8. Graphing Logarithmic Functions",
      body:
        "f(x) = log_a(x) for a > 1:\n- Domain: (0, inf). Logarithms are not defined for x <= 0.\n- Range: all reals.\n- x-intercept: (1, 0) since log_a(1) = 0.\n- Vertical asymptote: x = 0 (the y-axis).\n- Passes through (a, 1) and (1/a, -1).\n- Increasing if a > 1, decreasing if 0 < a < 1.\n\nf(x) = ln(x) passes through (1, 0), (e, 1), and approaches x = 0 as a vertical asymptote on the left.",
      type: "concept",
    },
    {
      heading: "9. Solving Logarithmic Equations",
      body:
        "Method 1: One log on each side with the same base — set arguments equal.\nlog_3(2x+1) = log_3(5). So 2x+1=5. x=2.\n\nMethod 2: Isolate the log, then convert to exponential form.\nlog_2(x - 1) = 4. Convert: 2^4 = x - 1. 16 = x - 1. x = 17.\n\nMethod 3: Condense first, then convert.\nlog(x) + log(x-3) = 1.\nlog(x(x-3)) = 1. x(x-3) = 10^1 = 10.\nx^2 - 3x - 10 = 0. (x-5)(x+2)=0. x=5 or x=-2.\nCheck: x=-2 gives log(-2) — undefined! Extraneous. Answer: x=5.",
      type: "example",
    },
    {
      heading: "10. Applying Logs to Solve Exponential Equations",
      body:
        "When bases cannot be matched, take ln of both sides.\n\nExample 1: Solve 3^x = 20.\nln(3^x) = ln(20).\nx*ln(3) = ln(20).\nx = ln(20)/ln(3) ≈ 2.727.\n\nExample 2: Solve 5 * e^(2x) = 100.\nDivide by 5: e^(2x) = 20.\nln both sides: 2x = ln(20).\nx = ln(20)/2 ≈ 1.498.\n\nExample 3: Solve 100 = 50 * e^(-0.1t) (half-life model).\nDivide by 50: e^(-0.1t) = 2. Take ln: -0.1t = ln(2). t = -ln(2)/0.1 = -6.931... Hmm, t negative means we want to know when 50g decays to 100g — that's impossible. Instead solve: 50 * e^(-0.1t) = 25. e^(-0.1t)=0.5. -0.1t = ln(0.5) = -0.693. t = 6.93 years.",
      type: "example",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- log(x + y) is NOT log(x) + log(y). There is no log property for addition inside.\n- log(x * y) is NOT log(x) * log(y).\n- Forgetting to check for extraneous solutions: x must be positive in log(x).\n- Confusing ln(x^2) = 2*ln(x) [valid for x>0] with ln(x^2) = 2*ln|x| when x could be negative.\n- Not applying log to the entire right side when solving: taking log of one side and not the other.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Evaluate log_4(64).", correctAnswer: "3", hint: "4^3 = 64.", difficulty: "easy" },
    { id: 2, question: "Evaluate log(0.001).", correctAnswer: "-3", hint: "10^(-3) = 0.001.", difficulty: "easy" },
    { id: 3, question: "Evaluate ln(e^5).", correctAnswer: "5", hint: "ln and e^ are inverses.", difficulty: "easy" },
    { id: 4, question: "Evaluate e^(ln(7)).", correctAnswer: "7", hint: "e^(ln(x)) = x.", difficulty: "easy" },
    { id: 5, question: "Write log_5(125) = 3 in exponential form.", correctAnswer: "5^3 = 125", hint: "log_a(x) = y becomes a^y = x.", difficulty: "easy" },
    { id: 6, question: "Write 2^(-4) = 1/16 in logarithmic form.", correctAnswer: "log_2(1/16) = -4", hint: "a^y = x becomes log_a(x) = y.", difficulty: "easy" },
    { id: 7, question: "Expand: ln(x^2 * y^3 / z).", correctAnswer: "2*ln(x) + 3*ln(y) - ln(z)", hint: "Product rule adds, quotient rule subtracts, power rule pulls exponents out.", difficulty: "medium" },
    { id: 8, question: "Expand: log(sqrt(x) / (y * z^2)).", correctAnswer: "(1/2)*log(x) - log(y) - 2*log(z)", hint: "sqrt(x) = x^(1/2).", difficulty: "medium" },
    { id: 9, question: "Condense: 2*log(x) + log(y) - 3*log(z).", correctAnswer: "log(x^2 * y / z^3)", hint: "Power rule first, then product/quotient rules.", difficulty: "medium" },
    { id: 10, question: "Condense: (1/3)*ln(x) - 2*ln(y).", correctAnswer: "ln(x^(1/3) / y^2) or ln(cbrt(x)/y^2)", hint: "x^(1/3) = cube root of x.", difficulty: "medium" },
    { id: 11, question: "Use the change-of-base formula to compute log_7(100) (round to 3 decimal places).", correctAnswer: "2.366", hint: "log(100)/log(7) = 2/0.845.", difficulty: "medium" },
    { id: 12, question: "Solve: log_3(x) = 4.", correctAnswer: "81", hint: "Convert: 3^4 = x.", difficulty: "easy" },
    { id: 13, question: "Solve: log_2(x + 3) = 5.", correctAnswer: "29", hint: "2^5 = x+3. 32 = x+3.", difficulty: "easy" },
    { id: 14, question: "Solve: log(x) + log(x - 1) = log(6).", correctAnswer: "3", hint: "log(x(x-1)) = log(6). x^2-x=6. (x-3)(x+2)=0. Check x must be positive.", difficulty: "medium" },
    { id: 15, question: "Solve: ln(x) = -1.", correctAnswer: "1/e or e^(-1)", hint: "e^(-1) = x.", difficulty: "medium" },
    { id: 16, question: "Solve: 2*log(x) = log(16).", correctAnswer: "4", hint: "log(x^2) = log(16). x^2=16. x=4 (positive only).", difficulty: "medium" },
    { id: 17, question: "Solve: 5^x = 30 (leave answer as ln expression).", correctAnswer: "ln(30)/ln(5)", hint: "x*ln(5) = ln(30).", difficulty: "medium" },
    { id: 18, question: "Solve: e^(3x) = 10.", correctAnswer: "ln(10)/3", hint: "3x = ln(10).", difficulty: "medium" },
    { id: 19, question: "Solve: 100 * e^(-0.05t) = 40 for t.", correctAnswer: "ln(2.5)/0.05 or about 18.33", hint: "e^(-0.05t) = 0.4. -0.05t = ln(0.4).", difficulty: "challenge" },
    { id: 20, question: "State the domain of f(x) = log(x - 3).", correctAnswer: "(3, inf)", hint: "x - 3 > 0, so x > 3.", difficulty: "easy" },
    { id: 21, question: "State the domain of f(x) = ln(4 - x^2).", correctAnswer: "(-2, 2)", hint: "4 - x^2 > 0. x^2 < 4. -2 < x < 2.", difficulty: "medium" },
    { id: 22, question: "Solve: log_2(x) + log_2(x - 2) = 3.", correctAnswer: "4", hint: "log_2(x(x-2)) = 3. x^2-2x = 8. x^2-2x-8=0. (x-4)(x+2)=0. x=4 (x=−2 extraneous).", difficulty: "medium" },
    { id: 23, question: "What is the vertical asymptote and x-intercept of f(x) = log(x + 5)?", correctAnswer: "VA: x = -5; x-intercept: x = -4", hint: "VA when x+5=0. x-intercept when x+5=1, so x=-4.", difficulty: "medium" },
    { id: 24, question: "The pH of a solution is pH = -log[H+]. Find pH when [H+] = 10^(-4).", correctAnswer: "4", hint: "pH = -log(10^(-4)) = -(-4) = 4.", difficulty: "easy" },
    { id: 25, question: "The Richter scale: M = log(I/I_0). An earthquake measures M=6. Another measures M=8. How many times more intense is the M=8 quake?", correctAnswer: "100 times", hint: "Difference is 2 on log scale: 10^2 = 100.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Evaluate log_9(81).", correctAnswer: "2", hint: "9^2 = 81.", difficulty: "easy" },
    { id: 2, question: "Evaluate ln(1).", correctAnswer: "0", hint: "e^0 = 1.", difficulty: "easy" },
    { id: 3, question: "Write log_4(1/16) = -2 in exponential form.", correctAnswer: "4^(-2) = 1/16", hint: "log_a(x) = y means a^y = x.", difficulty: "easy" },
    { id: 4, question: "Expand: log(x^3 / y^2).", correctAnswer: "3*log(x) - 2*log(y)", hint: "Quotient and power rules.", difficulty: "medium" },
    { id: 5, question: "Condense: ln(x) - 3*ln(y) + 2*ln(z).", correctAnswer: "ln(x*z^2 / y^3)", hint: "Power rule first, then product/quotient.", difficulty: "medium" },
    { id: 6, question: "Solve: log_4(x) = 3.", correctAnswer: "64", hint: "4^3 = x.", difficulty: "easy" },
    { id: 7, question: "Solve: log(x) + log(x+3) = 1.", correctAnswer: "2", hint: "log(x(x+3)) = 1. x^2+3x = 10. x^2+3x-10=0. (x+5)(x-2)=0. x=2 (x=-5 extraneous).", difficulty: "medium" },
    { id: 8, question: "Solve: 7^x = 50 (express using ln).", correctAnswer: "ln(50)/ln(7)", hint: "x = ln(50)/ln(7).", difficulty: "medium" },
    { id: 9, question: "State the domain of f(x) = ln(2x - 6).", correctAnswer: "(3, inf)", hint: "2x - 6 > 0, x > 3.", difficulty: "easy" },
    { id: 10, question: "Solve: e^(x+2) = 15.", correctAnswer: "ln(15) - 2", hint: "x+2 = ln(15).", difficulty: "medium" },
  ],
};
