import type { CourseWeek } from "../types";

export const algebraWeek11: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 11,
  title: "Exponentials and Logarithms",
  intro:
    "Exponential and logarithmic functions describe growth, decay, and scaling across every field of science, finance, and information theory. This week you explore the graphs and properties of exponential functions, derive logarithms as their inverses, master the three core logarithm laws, and solve exponential and logarithmic equations. These functions appear directly in calculus through derivatives and integrals.",
  objectives: [
    "Evaluate and graph exponential functions f(x) = a^x and understand base requirements.",
    "Identify exponential growth (base > 1) and exponential decay (0 < base < 1).",
    "Define logarithm as the inverse of exponentiation and convert between forms.",
    "Evaluate common logarithms (base 10) and natural logarithms (base e).",
    "Apply the product, quotient, and power rules of logarithms.",
    "Solve exponential equations by taking logarithms of both sides.",
    "Solve logarithmic equations and check for extraneous solutions.",
  ],
  sections: [
    {
      heading: "1. Exponential Functions: f(x) = a^x",
      body:
        "An exponential function has the form f(x) = a^x where a > 0 and a ≠ 1.\n\nIf a > 1: exponential growth. As x increases, f(x) grows rapidly.\nIf 0 < a < 1: exponential decay. As x increases, f(x) decreases toward 0.\n\nExamples:\nf(x) = 2^x → f(0)=1, f(1)=2, f(2)=4, f(-1)=1/2\nf(x) = (1/2)^x → f(0)=1, f(1)=1/2, f(2)=1/4\n\nKey features:\n- Domain: all real numbers.\n- Range: (0, infinity).\n- Always passes through (0, 1).\n- Horizontal asymptote at y = 0.",
      type: "concept",
    },
    {
      heading: "2. The Natural Base e",
      body:
        "The number e ≈ 2.71828... is the most important base in mathematics.\n\nThe function f(x) = e^x appears in every natural growth/decay process:\n- Compound interest: A = Pe^(rt)\n- Radioactive decay: N = N_0 * e^(-kt)\n- Population growth: P = P_0 * e^(kt)\n\nThe natural exponential f(x) = e^x has the special property that its derivative is itself — a fact that makes it essential in calculus.\n\nf(-1) ≈ 0.368, f(0) = 1, f(1) ≈ 2.718, f(2) ≈ 7.389",
      type: "concept",
    },
    {
      heading: "3. Logarithms: The Inverse of Exponents",
      body:
        "The logarithm base a answers: 'What exponent do I need to raise a to in order to get x?'\n\nDefinition: log_a(x) = y   ⟺   a^y = x\n\nThis is called the logarithmic form ↔ exponential form conversion.\n\nExamples:\nlog_2(8) = 3 because 2^3 = 8.\nlog_3(81) = 4 because 3^4 = 81.\nlog_5(1) = 0 because 5^0 = 1.\nlog_4(1/16) = -2 because 4^(-2) = 1/16.\n\nThe common log (base 10): log(x) = log_10(x).\nThe natural log (base e): ln(x) = log_e(x).",
      type: "example",
    },
    {
      heading: "4. Converting Between Forms",
      body:
        "Exponential form: a^y = x\nLogarithmic form: log_a(x) = y\n\nThese say exactly the same thing in two different languages.\n\nConvert to log form:\n5^3 = 125 → log_5(125) = 3\n10^4 = 10000 → log(10000) = 4\ne^2 = x → ln(x) = 2\n\nConvert to exponential form:\nlog_2(32) = 5 → 2^5 = 32\nln(y) = 3 → e^3 = y\nlog(1000) = 3 → 10^3 = 1000",
      type: "example",
    },
    {
      heading: "5. Properties of Logarithms",
      body:
        "Three core laws (for a > 0, a ≠ 1, M > 0, N > 0):\n\nProduct rule: log_a(MN) = log_a(M) + log_a(N)\nQuotient rule: log_a(M/N) = log_a(M) - log_a(N)\nPower rule: log_a(M^r) = r * log_a(M)\n\nSpecial values:\nlog_a(1) = 0 (because a^0 = 1)\nlog_a(a) = 1 (because a^1 = a)\na^(log_a(x)) = x (inverse property)\nlog_a(a^x) = x (inverse property)",
      type: "concept",
    },
    {
      heading: "6. Expanding and Condensing Logarithms",
      body:
        "Expanding: break a single log into a sum/difference.\n\nExample: Expand log(x^2 * y^3 / z).\n= log(x^2) + log(y^3) - log(z)\n= 2*log(x) + 3*log(y) - log(z)\n\nCondensing: combine multiple logs into one.\n\nExample: Condense 3*ln(x) - 2*ln(y) + ln(4).\n= ln(x^3) - ln(y^2) + ln(4)\n= ln(4x^3/y^2)",
      type: "example",
    },
    {
      heading: "7. The Change of Base Formula",
      body:
        "To compute log_a(x) on a calculator (which usually has only log and ln):\n\nlog_a(x) = log(x)/log(a) = ln(x)/ln(a)\n\nExample: Compute log_5(47).\nlog_5(47) = log(47)/log(5) = 1.672/0.699 ≈ 2.391\n\nOr: ln(47)/ln(5) ≈ 3.850/1.609 ≈ 2.391\n\nBoth give the same answer. Use whichever you prefer.",
      type: "example",
    },
    {
      heading: "8. Solving Exponential Equations",
      body:
        "Strategy 1: If both sides can be written as the same base, set exponents equal.\n2^(x+3) = 16 → 2^(x+3) = 2^4 → x+3 = 4 → x = 1.\n\nStrategy 2: Take a logarithm of both sides when bases cannot be matched.\n\nExample: Solve 5^x = 30.\nln(5^x) = ln(30)\nx*ln(5) = ln(30)\nx = ln(30)/ln(5) ≈ 2.113\n\nExample: Solve 3^(2x-1) = 20.\n(2x-1)*ln(3) = ln(20)\n2x - 1 = ln(20)/ln(3) ≈ 2.727\n2x ≈ 3.727\nx ≈ 1.863",
      type: "example",
    },
    {
      heading: "9. Solving Logarithmic Equations",
      body:
        "Strategy 1: Isolate the logarithm and convert to exponential form.\n\nExample: Solve log_2(x - 3) = 4.\nConvert: x - 3 = 2^4 = 16. So x = 19.\nCheck: log_2(16) = 4. True.\n\nStrategy 2: When logs are on both sides with the same base, equate arguments.\nlog(3x - 1) = log(x + 7) → 3x - 1 = x + 7 → x = 4.\n\nAlways check: the argument of a log must be positive.",
      type: "example",
    },
    {
      heading: "10. Extraneous Solutions in Logarithmic Equations",
      body:
        "Example: Solve log(x) + log(x - 3) = 1.\nCondense: log(x(x-3)) = 1\nConvert: x(x-3) = 10\nx^2 - 3x - 10 = 0\n(x - 5)(x + 2) = 0\nx = 5 or x = -2.\n\nCheck x = -2: log(-2) is undefined. EXTRANEOUS.\nCheck x = 5: log(5) + log(2) = log(10) = 1. True.\n\nSolution: x = 5.",
      type: "example",
    },
    {
      heading: "11. Compound Interest and Growth Models",
      body:
        "Compound interest: A = P(1 + r/n)^(nt)\nContinuous compounding: A = Pe^(rt)\n\nExample: $5000 invested at 6% compounded continuously. How long to double?\n10000 = 5000e^(0.06t)\n2 = e^(0.06t)\nln(2) = 0.06t\nt = ln(2)/0.06 ≈ 11.55 years.\n\nHalf-life model: A = A_0 * e^(-kt). Given half-life, find k:\n(A_0/2) = A_0 * e^(-kT) → 1/2 = e^(-kT) → k = ln(2)/T.",
      type: "example",
    },
    {
      heading: "12. Common Mistakes",
      body:
        "- log(M + N) ≠ log(M) + log(N). The product rule adds INSIDE the log.\n- log(M/N) ≠ log(M)/log(N). Division outside the log is NOT the quotient rule.\n- ln(e^5) = 5, not e^5. The ln and e^x cancel.\n- Forgetting to check that logarithm arguments are positive after solving.\n- Confusing log base 10 (log) with natural log (ln).\n- Applying the power rule: log(x^2) = 2*log(x) only holds when x > 0.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Evaluate: 2^5", correctAnswer: "32", hint: "2*2*2*2*2 = 32.", difficulty: "easy" },
    { id: 2, question: "Evaluate: (1/3)^3", correctAnswer: "1/27", hint: "(1/3)^3 = 1^3/3^3.", difficulty: "easy" },
    { id: 3, question: "Evaluate: log_2(64)", correctAnswer: "6", hint: "2^6 = 64.", difficulty: "easy" },
    { id: 4, question: "Evaluate: log_3(1/27)", correctAnswer: "-3", hint: "3^(-3) = 1/27.", difficulty: "easy" },
    { id: 5, question: "Evaluate: log(100)", correctAnswer: "2", hint: "10^2 = 100.", difficulty: "easy" },
    { id: 6, question: "Evaluate: ln(e^4)", correctAnswer: "4", hint: "ln and e^x are inverse functions.", difficulty: "easy" },
    { id: 7, question: "Convert to log form: 4^3 = 64", correctAnswer: "log_4(64) = 3", hint: "a^y = x becomes log_a(x) = y.", difficulty: "easy" },
    { id: 8, question: "Convert to exponential form: log_6(36) = 2", correctAnswer: "6^2 = 36", hint: "log_a(x) = y becomes a^y = x.", difficulty: "easy" },
    { id: 9, question: "Expand: log(x^3 * y^2)", correctAnswer: "3*log(x) + 2*log(y)", hint: "Product rule then power rule.", difficulty: "medium" },
    { id: 10, question: "Expand: ln(sqrt(x)/y^2)", correctAnswer: "(1/2)*ln(x) - 2*ln(y)", hint: "sqrt(x) = x^(1/2). Quotient rule, then power rule.", difficulty: "medium" },
    { id: 11, question: "Condense: 2*log(x) + log(y) - 3*log(z)", correctAnswer: "log(x^2 * y / z^3)", hint: "Power rule first, then product and quotient rules.", difficulty: "medium" },
    { id: 12, question: "Condense: ln(3) + 2*ln(x) - ln(5)", correctAnswer: "ln(3x^2/5)", hint: "Power rule: 2ln(x)=ln(x^2). Then combine.", difficulty: "medium" },
    { id: 13, question: "Solve: 3^x = 81", correctAnswer: "4", hint: "81 = 3^4.", difficulty: "easy" },
    { id: 14, question: "Solve: 2^(x+1) = 32", correctAnswer: "4", hint: "32 = 2^5. So x+1 = 5.", difficulty: "easy" },
    { id: 15, question: "Solve: 5^x = 12. Round to 3 decimal places.", correctAnswer: "1.544", hint: "x = ln(12)/ln(5).", difficulty: "medium" },
    { id: 16, question: "Solve: e^(2x) = 7. Round to 3 decimal places.", correctAnswer: "0.973", hint: "2x = ln(7), so x = ln(7)/2.", difficulty: "medium" },
    { id: 17, question: "Solve: log_3(x + 4) = 3", correctAnswer: "23", hint: "Convert: x + 4 = 3^3 = 27.", difficulty: "medium" },
    { id: 18, question: "Solve: log(5x - 1) = 2", correctAnswer: "101/5", hint: "5x - 1 = 10^2 = 100.", difficulty: "medium" },
    { id: 19, question: "Solve: ln(x) + ln(x + 2) = ln(8)", correctAnswer: "x = 2", hint: "ln(x(x+2))=ln(8). So x^2+2x-8=0. (x+4)(x-2)=0. x=2 (x=-4 makes ln undefined).", difficulty: "challenge" },
    { id: 20, question: "$2000 invested at 5% compounded continuously. How long to reach $3000? Round to 2 decimal places.", correctAnswer: "8.11", hint: "3000=2000e^(0.05t). 1.5=e^(0.05t). t=ln(1.5)/0.05.", difficulty: "challenge" },
    { id: 21, question: "Find log_7(49).", correctAnswer: "2", hint: "7^2 = 49.", difficulty: "easy" },
    { id: 22, question: "Use the change of base formula to find log_4(20). Round to 3 decimal places.", correctAnswer: "2.161", hint: "log_4(20) = log(20)/log(4).", difficulty: "medium" },
    { id: 23, question: "Solve: log_2(x) - log_2(x-1) = 1", correctAnswer: "x = 2", hint: "log_2(x/(x-1))=1. So x/(x-1)=2. x=2(x-1)=2x-2. x=2.", difficulty: "challenge" },
    { id: 24, question: "Solve: 4^x = 8", correctAnswer: "3/2", hint: "4^x = 2^(2x) and 8 = 2^3. So 2x = 3.", difficulty: "medium" },
    { id: 25, question: "A radioactive substance has a half-life of 10 years. What fraction remains after 30 years?", correctAnswer: "1/8", hint: "After 30 = 3 half-lives: (1/2)^3 = 1/8.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "Evaluate: log_5(125)", correctAnswer: "3", hint: "5^3 = 125.", difficulty: "easy" },
    { id: 2, question: "Evaluate: ln(e^7)", correctAnswer: "7", hint: "Inverse functions cancel.", difficulty: "easy" },
    { id: 3, question: "Convert to exponential form: log_4(16) = 2", correctAnswer: "4^2 = 16", hint: "log_a(x)=y means a^y=x.", difficulty: "easy" },
    { id: 4, question: "Expand: log(x^4 / y)", correctAnswer: "4*log(x) - log(y)", hint: "Quotient rule then power rule.", difficulty: "medium" },
    { id: 5, question: "Condense: 3*ln(x) - ln(y)", correctAnswer: "ln(x^3/y)", hint: "Power rule: 3ln(x)=ln(x^3). Then quotient rule.", difficulty: "medium" },
    { id: 6, question: "Solve: 2^(x-1) = 64", correctAnswer: "7", hint: "64 = 2^6. So x-1=6.", difficulty: "easy" },
    { id: 7, question: "Solve: 3^x = 50. Round to 3 decimal places.", correctAnswer: "3.561", hint: "x = ln(50)/ln(3).", difficulty: "medium" },
    { id: 8, question: "Solve: log_4(x - 1) = 2", correctAnswer: "17", hint: "x - 1 = 4^2 = 16.", difficulty: "medium" },
    { id: 9, question: "Solve: log(x) + log(x + 9) = 1. Check for extraneous.", correctAnswer: "x = 1", hint: "log(x(x+9))=1. x^2+9x=10. x^2+9x-10=0. (x+10)(x-1)=0. x=-10 is extraneous.", difficulty: "challenge" },
    { id: 10, question: "$1000 invested at 8% compounded continuously. How long to double? Round to 2 decimal places.", correctAnswer: "8.66", hint: "2000=1000e^(0.08t). ln(2)=0.08t.", difficulty: "challenge" },
  ],
};
