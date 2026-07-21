import type { CourseWeek } from "../types";

export const precalculusWeek10: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 10,
  title: "The Unit Circle and Trigonometric Functions",
  intro:
    "The unit circle extends trigonometry beyond right triangles to all real numbers. Every angle — including negatives and those larger than 360° — has a sine and cosine given by the coordinates of a point on the unit circle. This definition is what calculus uses when it differentiates sin(x) and cos(x), and it opens the door to modeling waves, oscillations, and periodic motion.",
  objectives: [
    "Convert between degrees and radians.",
    "Define sine and cosine using the unit circle coordinates.",
    "Evaluate trig functions at all standard unit circle angles.",
    "State the period, amplitude, domain, and range of y = sin(x) and y = cos(x).",
    "Graph y = A*sin(Bx + C) + D and y = A*cos(Bx + C) + D with all transformations.",
    "Graph y = tan(x) and identify its period and asymptotes.",
    "Define even and odd trig functions and apply symmetry.",
  ],
  sections: [
    {
      heading: "1. Radians",
      body:
        "Radian measure: the angle subtended by an arc equal in length to the radius.\n\nConversion:\nDegrees to radians: multiply by π/180.\nRadians to degrees: multiply by 180/π.\n\nKey conversions:\n0° = 0, 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2\n120° = 2π/3, 135° = 3π/4, 150° = 5π/6, 180° = π\n210° = 7π/6, 225° = 5π/4, 270° = 3π/2, 360° = 2π\n\nExample: Convert 120° to radians.\n120 * π/180 = 2π/3.\nConvert 5π/4 to degrees: 5π/4 * 180/π = 225°.",
      type: "concept",
    },
    {
      heading: "2. The Unit Circle Definition",
      body:
        "The unit circle is the circle x^2 + y^2 = 1 (center at origin, radius 1).\n\nFor an angle θ in standard position (vertex at origin, initial side on positive x-axis), the terminal side intersects the unit circle at point (x, y).\n\nDefinitions:\ncos(θ) = x-coordinate of the terminal point.\nsin(θ) = y-coordinate of the terminal point.\ntan(θ) = y/x = sin(θ)/cos(θ).\n\nThis works for ANY angle — not just angles in right triangles.",
      type: "concept",
    },
    {
      heading: "3. Standard Unit Circle Values",
      body:
        "Memorize these (x, y) = (cos θ, sin θ) pairs:\n\nθ=0: (1,0)\nθ=π/6: (sqrt(3)/2, 1/2)\nθ=π/4: (sqrt(2)/2, sqrt(2)/2)\nθ=π/3: (1/2, sqrt(3)/2)\nθ=π/2: (0,1)\nθ=2π/3: (-1/2, sqrt(3)/2)\nθ=3π/4: (-sqrt(2)/2, sqrt(2)/2)\nθ=5π/6: (-sqrt(3)/2, 1/2)\nθ=π: (-1,0)\nθ=3π/2: (0,-1)\nθ=2π: (1,0)\n\nThe pattern: x-values (cosines) go from 1 down to 0 to -1 to 0 and back.\nThe y-values (sines) trace the reverse pattern shifted by π/2.",
      type: "concept",
    },
    {
      heading: "4. Properties of Sine and Cosine",
      body:
        "Period: both sin and cos repeat every 2π.\nsin(θ + 2π) = sin(θ) and cos(θ + 2π) = cos(θ).\n\nSymmetry:\nsin is ODD: sin(-θ) = -sin(θ). Symmetric about origin.\ncos is EVEN: cos(-θ) = cos(θ). Symmetric about y-axis.\n\nDomain: all real numbers.\nRange: [-1, 1].\n\nMaximum of sin and cos: 1. Minimum: -1.\nZeros of sin(θ): θ = nπ (n any integer).\nZeros of cos(θ): θ = π/2 + nπ.",
      type: "concept",
    },
    {
      heading: "5. Graphing y = sin(x)",
      body:
        "Key points for one period [0, 2π]:\n(0, 0), (π/2, 1), (π, 0), (3π/2, -1), (2π, 0).\n\nThe sine wave starts at 0, rises to 1, returns to 0, drops to -1, returns to 0.\n\nAmplitude = 1 (max distance from midline).\nPeriod = 2π.\nMidline: y = 0.\n\nThe shape repeats to the left and right forever.",
      type: "example",
    },
    {
      heading: "6. Graphing y = A*sin(Bx + C) + D",
      body:
        "A: amplitude = |A|. If A < 0, the graph is reflected over the midline.\nB: period = 2π/|B|.\nC: phase shift = -C/B (positive shifts left, negative shifts right).\nD: vertical shift (midline moves to y = D).\n\nExample: y = 3*sin(2x - π) + 1.\nAmplitude = 3. Period = 2π/2 = π.\nPhase shift = π/2 (right).\nMidline: y = 1.\n\nKey points: start at x = π/2 (phase shift), each quarter period is π/4.",
      type: "example",
    },
    {
      heading: "7. Graphing y = cos(x) and Transformations",
      body:
        "Key points for y = cos(x) on [0, 2π]:\n(0, 1), (π/2, 0), (π, -1), (3π/2, 0), (2π, 1).\n\nCosine starts at its maximum, unlike sine which starts at 0.\n\nExample: Graph y = -2*cos(x/2).\nAmplitude = 2 (reflected). Period = 2π/(1/2) = 4π.\nKey points: (0, -2), (π, 0), (2π, 2), (3π, 0), (4π, -2).\n\nRelationship: cos(x) = sin(x + π/2). Cosine is just sine shifted left by π/2.",
      type: "example",
    },
    {
      heading: "8. Graphing y = tan(x)",
      body:
        "tan(x) = sin(x)/cos(x). Undefined when cos(x) = 0.\n\nVertical asymptotes at x = π/2 + nπ.\nPeriod = π (half that of sin and cos).\nDomain: all reals except x = π/2 + nπ.\nRange: all real numbers.\n\nKey points on [-π/2, π/2] (one period):\n(-π/3, -sqrt(3)), (-π/4, -1), (0, 0), (π/4, 1), (π/3, sqrt(3)).\n\nThe graph rises from -infinity near the left asymptote to +infinity near the right asymptote, passing through the origin.",
      type: "example",
    },
    {
      heading: "9. Negative Angles and Coterminal Angles",
      body:
        "Coterminal angles share the same terminal side. Add or subtract 360° (or 2π) to find them.\n\nExample: 390° and 30° are coterminal (390 - 360 = 30).\nExample: -45° and 315° are coterminal (-45 + 360 = 315).\n\nFor evaluating trig:\nsin(-30°) = -sin(30°) = -1/2 (sine is odd).\ncos(-60°) = cos(60°) = 1/2 (cosine is even).\nsin(390°) = sin(30°) = 1/2 (coterminal with 30°).",
      type: "example",
    },
    {
      heading: "10. Arc Length and Sector Area",
      body:
        "For a circle of radius r and central angle θ (in radians):\nArc length: s = rθ.\nSector area: A = (1/2)r^2*θ.\n\nExample: A circle of radius 5 has a central angle of π/3.\nArc length: s = 5*(π/3) = 5π/3 ≈ 5.24.\nSector area: A = (1/2)(25)(π/3) = 25π/6 ≈ 13.09.\n\nNote: θ must be in radians for these formulas. If given degrees, convert first.",
      type: "example",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Using degree formulas with radian arguments or vice versa.\n- Misreading the period: period = 2π/B, not 2π*B.\n- Forgetting the phase shift is -C/B (not just C).\n- Thinking the unit circle only covers 0° to 360°: it works for all real numbers.\n- Confusing the amplitude (always positive) with the leading coefficient A (which can be negative).",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Convert 150° to radians.", correctAnswer: "5π/6", hint: "150 * π/180 = 5π/6.", difficulty: "easy" },
    { id: 2, question: "Convert 7π/4 to degrees.", correctAnswer: "315°", hint: "7π/4 * 180/π.", difficulty: "easy" },
    { id: 3, question: "Convert 240° to radians.", correctAnswer: "4π/3", hint: "240/180 * π = 4π/3.", difficulty: "easy" },
    { id: 4, question: "Find sin(π/3) and cos(π/3) from the unit circle.", correctAnswer: "sin(π/3)=sqrt(3)/2, cos(π/3)=1/2", hint: "π/3 = 60°.", difficulty: "easy" },
    { id: 5, question: "Find sin(3π/4) using the unit circle.", correctAnswer: "sqrt(2)/2", hint: "3π/4 = 135°. Reference angle 45°, QII, sin positive.", difficulty: "medium" },
    { id: 6, question: "Find cos(5π/6).", correctAnswer: "-sqrt(3)/2", hint: "5π/6 = 150°. Reference angle 30°. QII, cos negative.", difficulty: "medium" },
    { id: 7, question: "Find tan(π/4).", correctAnswer: "1", hint: "tan(45°)=sin/cos = (sqrt(2)/2)/(sqrt(2)/2).", difficulty: "easy" },
    { id: 8, question: "Find sin(-π/6).", correctAnswer: "-1/2", hint: "Sine is odd: sin(-π/6) = -sin(π/6).", difficulty: "easy" },
    { id: 9, question: "Find cos(-π/3).", correctAnswer: "1/2", hint: "Cosine is even: cos(-π/3)=cos(π/3).", difficulty: "easy" },
    { id: 10, question: "For y = 4*sin(x), state amplitude and period.", correctAnswer: "amplitude=4, period=2π", hint: "A=4, B=1.", difficulty: "easy" },
    { id: 11, question: "For y = sin(3x), state amplitude and period.", correctAnswer: "amplitude=1, period=2π/3", hint: "B=3. Period=2π/3.", difficulty: "easy" },
    { id: 12, question: "For y = -2*sin(πx), state amplitude and period.", correctAnswer: "amplitude=2, period=2", hint: "|A|=2, B=π. Period=2π/π=2.", difficulty: "medium" },
    { id: 13, question: "For y = cos(x - π/2), describe the transformation.", correctAnswer: "shift right π/2", hint: "Phase shift = -C/B = π/2 to the right.", difficulty: "medium" },
    { id: 14, question: "For y = 3*sin(2x) - 1, state: amplitude, period, midline, and range.", correctAnswer: "amplitude=3, period=π, midline y=-1, range [-4,2]", hint: "Range: midline ± amplitude = -1±3.", difficulty: "medium" },
    { id: 15, question: "Find the phase shift of y = sin(x + π/4).", correctAnswer: "π/4 to the left", hint: "Phase shift = -C/B = -π/4... negative means left.", difficulty: "medium" },
    { id: 16, question: "Sketch the key points for y = cos(x) on [0, 2π].", correctAnswer: "(0,1), (π/2,0), (π,-1), (3π/2,0), (2π,1)", hint: "Cosine starts at its maximum.", difficulty: "easy" },
    { id: 17, question: "For y = tan(x), identify all vertical asymptotes on [-2π, 2π].", correctAnswer: "x = -3π/2, -π/2, π/2, 3π/2", hint: "VAs at π/2 + nπ.", difficulty: "medium" },
    { id: 18, question: "Find sin(7π/6).", correctAnswer: "-1/2", hint: "7π/6=210°. Reference angle 30°. QIII, sin negative.", difficulty: "medium" },
    { id: 19, question: "Find a coterminal angle for 15π/4 that is between 0 and 2π.", correctAnswer: "7π/4", hint: "15π/4 - 2π = 7π/4.", difficulty: "medium" },
    { id: 20, question: "An arc on a circle of radius 8 has central angle π/3. Find the arc length.", correctAnswer: "8π/3", hint: "s = r*θ = 8*(π/3).", difficulty: "easy" },
    { id: 21, question: "Find the sector area for radius 6 and central angle 2π/3.", correctAnswer: "12π", hint: "A = (1/2)(36)(2π/3).", difficulty: "medium" },
    { id: 22, question: "For y = 2*sin(4x + π), find the phase shift.", correctAnswer: "-π/4 (shift left π/4)", hint: "Phase shift = -C/B = -π/4.", difficulty: "medium" },
    { id: 23, question: "What is the period of y = tan(2x)?", correctAnswer: "π/2", hint: "Period of tan is π/B.", difficulty: "medium" },
    { id: 24, question: "Write an equation of a sine curve with amplitude 5, period 4π, and midline y=2.", correctAnswer: "y = 5*sin(x/2) + 2", hint: "Period=2π/B=4π means B=1/2.", difficulty: "challenge" },
    { id: 25, question: "A wheel of radius 2 ft rotates at π/3 radians per second. Find the speed of a point on the rim.", correctAnswer: "2π/3 ft/s", hint: "Speed = r*ω = 2*(π/3).", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Convert 5π/3 to degrees.", correctAnswer: "300°", hint: "5π/3 * 180/π.", difficulty: "easy" },
    { id: 2, question: "Find cos(7π/6).", correctAnswer: "-sqrt(3)/2", hint: "7π/6=210°. QIII. Ref angle 30°. cos negative.", difficulty: "medium" },
    { id: 3, question: "For y = sin(x/2), what is the period?", correctAnswer: "4π", hint: "Period = 2π/(1/2).", difficulty: "easy" },
    { id: 4, question: "State the range of y = -3*cos(x) + 1.", correctAnswer: "[-2, 4]", hint: "Amplitude 3, midline y=1. Range: 1-3 to 1+3.", difficulty: "medium" },
    { id: 5, question: "Find sin(3π/2).", correctAnswer: "-1", hint: "3π/2 = 270°. Unit circle point is (0,-1).", difficulty: "easy" },
    { id: 6, question: "What is the period of y = tan(πx)?", correctAnswer: "1", hint: "Period of tan(Bx) = π/B = π/π.", difficulty: "medium" },
    { id: 7, question: "Find the phase shift of y = cos(2x - π).", correctAnswer: "π/2 to the right", hint: "Phase shift = -C/B = π/2.", difficulty: "medium" },
    { id: 8, question: "For y = 5*sin(x) + 3, state the midline, amplitude, and range.", correctAnswer: "midline y=3, amplitude=5, range [-2,8]", hint: "Range: 3-5 to 3+5.", difficulty: "medium" },
    { id: 9, question: "Find all zeros of y = cos(x) on [0, 2π].", correctAnswer: "x = π/2 and x = 3π/2", hint: "cos = 0 when x = π/2 + nπ.", difficulty: "easy" },
    { id: 10, question: "A circle has radius 3. A central angle of 2 radians subtends an arc. Find the arc length.", correctAnswer: "6", hint: "s = r*θ = 3*2.", difficulty: "easy" },
  ],
};
