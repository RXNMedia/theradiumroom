import type { CourseWeek } from "../types";

export const precalculusWeek11: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 11,
  title: "Trigonometric Identities and Equations",
  intro:
    "A trigonometric identity is an equation that is true for every value in its domain. Learning to prove and use identities builds the algebraic fluency that calculus demands — you will use them to integrate trig functions, simplify derivatives, and analyze Fourier series. This week you master the fundamental identities, sum and difference formulas, and double-angle formulas, then solve trig equations.",
  objectives: [
    "Recognize and apply the Pythagorean, reciprocal, and quotient identities.",
    "Simplify trigonometric expressions using identities.",
    "Prove trigonometric identities by transforming one side into the other.",
    "Apply the sum and difference formulas for sine, cosine, and tangent.",
    "Apply the double-angle formulas for sine and cosine.",
    "Solve basic trigonometric equations on [0, 2π).",
    "Find all solutions to trigonometric equations over all reals.",
  ],
  sections: [
    {
      heading: "1. Fundamental Identities",
      body:
        "Reciprocal identities:\ncsc(x) = 1/sin(x), sec(x) = 1/cos(x), cot(x) = 1/tan(x).\n\nQuotient identities:\ntan(x) = sin(x)/cos(x), cot(x) = cos(x)/sin(x).\n\nPythagorean identities:\nsin^2(x) + cos^2(x) = 1.\n1 + tan^2(x) = sec^2(x).\n1 + cot^2(x) = csc^2(x).\n\nEven/Odd:\ncos(-x) = cos(x), sin(-x) = -sin(x), tan(-x) = -tan(x).\n\nMemorise all of these. They are used in every calculus derivation involving trig.",
      type: "concept",
    },
    {
      heading: "2. Simplifying Trig Expressions",
      body:
        "Example 1: Simplify sin(x)*cot(x).\nsin(x) * cos(x)/sin(x) = cos(x).\n\nExample 2: Simplify (1 - cos^2(x))/sin(x).\n= sin^2(x)/sin(x) = sin(x).\n\nExample 3: Simplify sec^2(x) - tan^2(x).\n= 1 (Pythagorean identity: 1 + tan^2 = sec^2, so sec^2 - tan^2 = 1).\n\nExample 4: Simplify cos(x) + sin(x)*tan(x).\n= cos(x) + sin(x)*(sin(x)/cos(x))\n= cos(x) + sin^2(x)/cos(x)\n= (cos^2(x) + sin^2(x))/cos(x)\n= 1/cos(x) = sec(x).",
      type: "example",
    },
    {
      heading: "3. Proving Identities",
      body:
        "Rules for proving identities:\n1. Work on ONE SIDE only (usually the more complex side).\n2. Convert everything to sines and cosines if stuck.\n3. Try multiplying by a conjugate or factoring.\n4. Never move terms across the equals sign.\n\nExample: Prove tan(x) + cot(x) = sec(x)*csc(x).\nLHS = sin/cos + cos/sin = (sin^2 + cos^2)/(sin*cos) = 1/(sin*cos) = (1/cos)*(1/sin) = sec(x)*csc(x). ✓",
      type: "example",
    },
    {
      heading: "4. Sum and Difference Formulas for Cosine",
      body:
        "cos(A + B) = cos(A)cos(B) - sin(A)sin(B)\ncos(A - B) = cos(A)cos(B) + sin(A)sin(B)\n\nNote: the cosine addition formula has a MINUS sign.\n\nExample 1: Find cos(75°) = cos(45° + 30°).\n= cos(45°)cos(30°) - sin(45°)sin(30°)\n= (sqrt(2)/2)(sqrt(3)/2) - (sqrt(2)/2)(1/2)\n= sqrt(6)/4 - sqrt(2)/4\n= (sqrt(6) - sqrt(2))/4.\n\nExample 2: Find cos(15°) = cos(45° - 30°).\n= cos(45°)cos(30°) + sin(45°)sin(30°)\n= sqrt(6)/4 + sqrt(2)/4 = (sqrt(6) + sqrt(2))/4.",
      type: "example",
    },
    {
      heading: "5. Sum and Difference Formulas for Sine and Tangent",
      body:
        "sin(A + B) = sin(A)cos(B) + cos(A)sin(B)\nsin(A - B) = sin(A)cos(B) - cos(A)sin(B)\n\ntan(A + B) = (tan(A) + tan(B)) / (1 - tan(A)tan(B))\ntan(A - B) = (tan(A) - tan(B)) / (1 + tan(A)tan(B))\n\nExample: Find sin(105°) = sin(60° + 45°).\n= sin(60°)cos(45°) + cos(60°)sin(45°)\n= (sqrt(3)/2)(sqrt(2)/2) + (1/2)(sqrt(2)/2)\n= sqrt(6)/4 + sqrt(2)/4 = (sqrt(6)+sqrt(2))/4.",
      type: "example",
    },
    {
      heading: "6. Double-Angle Formulas",
      body:
        "Derived from sum formulas with A = B:\n\nsin(2A) = 2*sin(A)*cos(A).\n\ncos(2A) = cos^2(A) - sin^2(A)\n        = 2*cos^2(A) - 1\n        = 1 - 2*sin^2(A).\n\ntan(2A) = 2*tan(A) / (1 - tan^2(A)).\n\nExample: If sin(A) = 3/5 and A is in QI, find sin(2A) and cos(2A).\ncos(A) = 4/5.\nsin(2A) = 2(3/5)(4/5) = 24/25.\ncos(2A) = 1 - 2*(9/25) = 1 - 18/25 = 7/25.",
      type: "example",
    },
    {
      heading: "7. Half-Angle Formulas",
      body:
        "From the double-angle formulas:\nsin(A/2) = ±sqrt((1 - cos(A))/2)\ncos(A/2) = ±sqrt((1 + cos(A))/2)\ntan(A/2) = sin(A)/(1 + cos(A)) = (1 - cos(A))/sin(A)\n\nThe sign depends on the quadrant of A/2.\n\nExample: Find sin(π/8) = sin(π/4 / 2).\ncos(π/4) = sqrt(2)/2.\nsin(π/8) = sqrt((1 - sqrt(2)/2)/2) = sqrt((2 - sqrt(2))/4) = sqrt(2-sqrt(2))/2.",
      type: "example",
    },
    {
      heading: "8. Solving Trig Equations on [0, 2π)",
      body:
        "Example 1: Solve 2*sin(x) - 1 = 0 on [0, 2π).\nsin(x) = 1/2.\nReference angle: π/6.\nsin is positive in QI and QII.\nx = π/6 and x = π - π/6 = 5π/6.\n\nExample 2: Solve cos^2(x) = 3/4 on [0, 2π).\ncos(x) = ±sqrt(3)/2.\nFor cos(x)=sqrt(3)/2: x=π/6, 11π/6.\nFor cos(x)=-sqrt(3)/2: x=5π/6, 7π/6.\nAll four solutions.",
      type: "example",
    },
    {
      heading: "9. Solving Trig Equations: All Solutions",
      body:
        "To give all real solutions, add the period:\n\nFor sin(x) = c: general solutions are x = arcsin(c) + 2πk and x = π - arcsin(c) + 2πk, for all integers k.\n\nFor cos(x) = c: x = arccos(c) + 2πk and x = -arccos(c) + 2πk.\n\nFor tan(x) = c: x = arctan(c) + πk (period is π, only one family).\n\nExample: Solve tan(x) = 1 for all x.\nReference: π/4. tan positive in QI and QIII.\nGeneral solution: x = π/4 + nπ for all integers n.",
      type: "example",
    },
    {
      heading: "10. Equations Requiring Identities",
      body:
        "Sometimes you must apply an identity before solving.\n\nExample 1: Solve 2*sin^2(x) - 1 = 0 on [0, 2π).\nsin^2(x) = 1/2. sin(x) = ±sqrt(2)/2.\nx = π/4, 3π/4, 5π/4, 7π/4.\n\nExample 2: Solve sin(2x) = cos(x) on [0, 2π).\nUse double-angle: 2*sin(x)*cos(x) = cos(x).\n2*sin(x)*cos(x) - cos(x) = 0.\ncos(x)(2*sin(x) - 1) = 0.\ncos(x) = 0: x = π/2, 3π/2.\nsin(x) = 1/2: x = π/6, 5π/6.\nAll solutions: π/6, π/2, 5π/6, 3π/2.",
      type: "example",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Dividing both sides of an equation by sin(x) or cos(x) — you LOSE solutions where that function equals 0. Factor instead.\n- Using sin(A+B) = sin(A) + sin(B) (WRONG). Always use the correct formula.\n- Forgetting to find solutions in ALL relevant quadrants.\n- Mixing up the double-angle formula for cosine (three versions — use the one that's most helpful).\n- Forgetting that proving an identity requires working one side only, not moving terms across.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Simplify: cos(x)*tan(x).", correctAnswer: "sin(x)", hint: "tan(x)=sin/cos. The cos(x) cancels.", difficulty: "easy" },
    { id: 2, question: "Simplify: (sec^2(x) - 1)/tan^2(x).", correctAnswer: "1", hint: "sec^2-1 = tan^2. So tan^2/tan^2 = 1.", difficulty: "easy" },
    { id: 3, question: "Simplify: sin^2(x)*cot^2(x).", correctAnswer: "cos^2(x)", hint: "cot=cos/sin. sin^2*(cos^2/sin^2) = cos^2.", difficulty: "medium" },
    { id: 4, question: "Simplify: (sin(x) + cos(x))^2.", correctAnswer: "1 + 2*sin(x)*cos(x) or 1 + sin(2x)", hint: "Expand: sin^2+2sincos+cos^2 = 1+2sincos.", difficulty: "medium" },
    { id: 5, question: "Prove: (1+sin(x))/cos(x) + cos(x)/(1+sin(x)) = 2*sec(x). (Show the steps.)", correctAnswer: "LCD is cos(x)(1+sin(x)). Numerator: (1+sin)^2+cos^2 = 1+2sin+sin^2+cos^2 = 2+2sin = 2(1+sin). Divide: 2/cos(x)=2*sec(x).", hint: "Find a common denominator and add the fractions.", difficulty: "challenge" },
    { id: 6, question: "Find cos(15°) using the difference formula.", correctAnswer: "(sqrt(6)+sqrt(2))/4", hint: "cos(45°-30°) = cos45*cos30+sin45*sin30.", difficulty: "medium" },
    { id: 7, question: "Find sin(75°) using the sum formula.", correctAnswer: "(sqrt(6)+sqrt(2))/4", hint: "sin(45°+30°) = sin45*cos30+cos45*sin30.", difficulty: "medium" },
    { id: 8, question: "Find tan(π/12) using the difference formula. (π/12 = π/3 - π/4)", correctAnswer: "2-sqrt(3)", hint: "tan(A-B) = (tanA-tanB)/(1+tanA*tanB). tan(π/3)=sqrt(3), tan(π/4)=1.", difficulty: "challenge" },
    { id: 9, question: "If sin(A) = 4/5 and A is in QI, find sin(2A).", correctAnswer: "24/25", hint: "cos(A)=3/5. sin(2A)=2*(4/5)*(3/5).", difficulty: "medium" },
    { id: 10, question: "If cos(A) = -1/3 and A is in QII, find cos(2A).", correctAnswer: "-7/9", hint: "cos(2A)=2cos^2(A)-1=2/9-1.", difficulty: "medium" },
    { id: 11, question: "Solve on [0, 2π): 2*cos(x) + sqrt(2) = 0.", correctAnswer: "3π/4 and 5π/4", hint: "cos(x)=-sqrt(2)/2. Reference angle π/4. QII and QIII.", difficulty: "medium" },
    { id: 12, question: "Solve on [0, 2π): tan(x) = sqrt(3).", correctAnswer: "π/3 and 4π/3", hint: "Reference angle π/3. tan positive in QI and QIII.", difficulty: "medium" },
    { id: 13, question: "Solve on [0, 2π): 2*sin^2(x) + sin(x) - 1 = 0.", correctAnswer: "π/6, 5π/6, and 3π/2", hint: "Factor: (2sin-1)(sin+1)=0. sin=1/2 or sin=-1.", difficulty: "medium" },
    { id: 14, question: "Solve on [0, 2π): sin(2x) = 0.", correctAnswer: "0, π/2, π, 3π/2", hint: "sin(2x)=0 when 2x=0,π,2π,3π. Divide by 2.", difficulty: "medium" },
    { id: 15, question: "Find all solutions: sin(x) = -1/2.", correctAnswer: "x = 7π/6 + 2πk and x = 11π/6 + 2πk", hint: "QIII and QIV. Reference angle π/6.", difficulty: "medium" },
    { id: 16, question: "Find all solutions: cos(x) = 0.", correctAnswer: "x = π/2 + nπ (all integers n)", hint: "Period 2π; two solutions per period: π/2 and 3π/2 = π/2 + π.", difficulty: "easy" },
    { id: 17, question: "Solve on [0, 2π): cos(2x) = 1/2.", correctAnswer: "π/6, 5π/6, 7π/6, 11π/6", hint: "2x = π/3, 5π/3, 7π/3, 11π/3. Divide by 2.", difficulty: "challenge" },
    { id: 18, question: "Simplify using double-angle: sin(2x)/cos(x).", correctAnswer: "2*sin(x)", hint: "sin(2x)=2sinxcosx. Divide by cos(x).", difficulty: "medium" },
    { id: 19, question: "Use the formula to find cos(π/12). (π/12 = π/3 - π/4)", correctAnswer: "(sqrt(6)+sqrt(2))/4", hint: "cos(π/3-π/4)=cosπ/3*cosπ/4+sinπ/3*sinπ/4.", difficulty: "challenge" },
    { id: 20, question: "Verify: sin(A+B) - sin(A-B) = 2*cos(A)*sin(B). Show two or three algebraic steps.", correctAnswer: "LHS = (sinAcosB+cosAsinB)-(sinAcosB-cosAsinB) = 2cosAsinB.", hint: "Expand both formulas and subtract.", difficulty: "medium" },
    { id: 21, question: "Solve on [0, 2π): sin(x)*cos(x) = 1/4.", correctAnswer: "π/12, 5π/12, 13π/12, 17π/12", hint: "Use sin(2x)/2=1/4. sin(2x)=1/2. 2x=π/6, 5π/6, 13π/6, 17π/6.", difficulty: "challenge" },
    { id: 22, question: "State cos(2x) in terms of sin(x) only.", correctAnswer: "1 - 2*sin^2(x)", hint: "cos(2x)=1-2sin^2(x).", difficulty: "easy" },
    { id: 23, question: "Solve on [0, 2π): 2*sin^2(x) - 3*sin(x) + 1 = 0.", correctAnswer: "π/6, 5π/6, π/2", hint: "Factor: (2sin-1)(sin-1)=0. sin=1/2 or sin=1.", difficulty: "medium" },
    { id: 24, question: "Prove: sec(x) - cos(x) = sin(x)*tan(x). Work the left side.", correctAnswer: "1/cos-cos=(1-cos^2)/cos=sin^2/cos=sin*(sin/cos)=sin*tan.", hint: "Get a common denominator on the left.", difficulty: "medium" },
    { id: 25, question: "Find sin(π/12) using the half-angle formula for π/6.", correctAnswer: "(sqrt(6)-sqrt(2))/4", hint: "sin(π/12)=sin((π/6)/2)=sqrt((1-cos(π/6))/2). cos(π/6)=sqrt(3)/2.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Simplify: (1/sin^2(x)) - (cos^2(x)/sin^2(x)).", correctAnswer: "1", hint: "(1-cos^2)/sin^2 = sin^2/sin^2.", difficulty: "easy" },
    { id: 2, question: "Find sin(105°) using sum formula.", correctAnswer: "(sqrt(6)+sqrt(2))/4", hint: "sin(60°+45°).", difficulty: "medium" },
    { id: 3, question: "If sin(θ)=5/13 and θ in QI, find cos(2θ).", correctAnswer: "119/169", hint: "cos(2θ)=1-2sin^2=1-50/169.", difficulty: "medium" },
    { id: 4, question: "Solve on [0,2π): cos(x) = -sqrt(3)/2.", correctAnswer: "5π/6 and 7π/6", hint: "Ref angle π/6. QII and QIII.", difficulty: "medium" },
    { id: 5, question: "Solve on [0,2π): 2*sin(x) + 1 = 0.", correctAnswer: "7π/6 and 11π/6", hint: "sin(x)=-1/2. QIII and QIV.", difficulty: "medium" },
    { id: 6, question: "Simplify: sin(x)/(1-cos^2(x)) * sin(x).", correctAnswer: "1", hint: "1-cos^2=sin^2. So sin^2/sin^2=1.", difficulty: "easy" },
    { id: 7, question: "Solve on [0,2π): tan(x) + 1 = 0.", correctAnswer: "3π/4 and 7π/4", hint: "tan(x)=-1. Ref angle π/4. QII and QIV.", difficulty: "medium" },
    { id: 8, question: "Find the general solution to sin(x) = 1.", correctAnswer: "x = π/2 + 2πk", hint: "Only one solution per period.", difficulty: "easy" },
    { id: 9, question: "Solve on [0,2π): sin(2x) = sqrt(3)/2.", correctAnswer: "π/6, π/3, 7π/6, 4π/3", hint: "2x=π/3 or 2π/3 or π/3+2π or 2π/3+2π. Divide by 2.", difficulty: "challenge" },
    { id: 10, question: "Simplify: tan(x)*cos(x) + cos(x)/sin(x).", correctAnswer: "1/sin(x) or csc(x)", hint: "= sin(x) + cos^2(x)/sin(x) = (sin^2+cos^2)/sin = 1/sin.", difficulty: "challenge" },
  ],
};
