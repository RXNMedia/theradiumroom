import type { CourseWeek } from "../types";

export const precalculusWeek9: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 9,
  title: "Right Triangle Trigonometry",
  intro:
    "Trigonometry begins with triangles. The six trig functions — sine, cosine, tangent, and their reciprocals — are defined as ratios of sides in a right triangle. These ratios are the same for any similar triangle with the same angle, making them a universal tool for measuring inaccessible distances, engineering structures, analyzing waves, and solving physics problems. Calculus depends on them at every turn.",
  objectives: [
    "Define the six trigonometric ratios using SOH-CAH-TOA.",
    "Evaluate trig functions for 30°, 45°, and 60° from memory.",
    "Use a calculator to evaluate trig functions for any angle.",
    "Apply the Pythagorean identities.",
    "Solve right triangles given two pieces of information.",
    "Apply trig to angle of elevation and depression problems.",
    "Define reference angles for angles in any quadrant.",
  ],
  sections: [
    {
      heading: "1. The Six Trigonometric Ratios",
      body:
        "For a right triangle with angle θ (not the right angle), let:\n- Opposite = side opposite θ\n- Adjacent = side next to θ (not the hypotenuse)\n- Hypotenuse = side opposite the right angle (always longest)\n\nSOH-CAH-TOA:\nsin(θ) = Opposite / Hypotenuse\ncos(θ) = Adjacent / Hypotenuse\ntan(θ) = Opposite / Adjacent\n\nReciprocals:\ncsc(θ) = 1/sin(θ) = Hyp/Opp\nsec(θ) = 1/cos(θ) = Hyp/Adj\ncot(θ) = 1/tan(θ) = Adj/Opp",
      type: "concept",
    },
    {
      heading: "2. Example: Finding All Six Ratios",
      body:
        "A right triangle has legs 3 and 4 and hypotenuse 5 (a 3-4-5 triangle). Angle θ is opposite the leg of length 4.\n\nsin(θ) = 4/5\ncos(θ) = 3/5\ntan(θ) = 4/3\ncsc(θ) = 5/4\nsec(θ) = 5/3\ncot(θ) = 3/4\n\nCheck: sin^2(θ) + cos^2(θ) = 16/25 + 9/25 = 25/25 = 1. ✓",
      type: "example",
    },
    {
      heading: "3. Special Angles: 30°, 45°, 60°",
      body:
        "These angles appear constantly. Know them cold:\n\n45°-45°-90° triangle: legs = 1, 1; hypotenuse = sqrt(2).\nsin(45°) = 1/sqrt(2) = sqrt(2)/2\ncos(45°) = sqrt(2)/2\ntan(45°) = 1\n\n30°-60°-90° triangle: short leg = 1, long leg = sqrt(3), hypotenuse = 2.\nsin(30°) = 1/2, cos(30°) = sqrt(3)/2, tan(30°) = 1/sqrt(3) = sqrt(3)/3\nsin(60°) = sqrt(3)/2, cos(60°) = 1/2, tan(60°) = sqrt(3)\n\nMemory tip: sin increases from 30° to 60°: sin(30°) = sqrt(1)/2, sin(45°) = sqrt(2)/2, sin(60°) = sqrt(3)/2.",
      type: "concept",
    },
    {
      heading: "4. The Pythagorean Identities",
      body:
        "These come directly from sin^2 + cos^2 = 1 (Pythagorean theorem on a unit circle).\n\nIdentity 1: sin^2(θ) + cos^2(θ) = 1\nIdentity 2: 1 + tan^2(θ) = sec^2(θ)\nIdentity 3: 1 + cot^2(θ) = csc^2(θ)\n\nIdentities 2 and 3 are derived by dividing Identity 1 by cos^2(θ) or sin^2(θ).\n\nExample: If sin(θ) = 3/5, find cos(θ) (assuming θ in first quadrant).\ncos^2(θ) = 1 - sin^2(θ) = 1 - 9/25 = 16/25.\ncos(θ) = 4/5.",
      type: "example",
    },
    {
      heading: "5. Co-function Identities",
      body:
        "For complementary angles (sum = 90°):\nsin(θ) = cos(90° - θ)\ncos(θ) = sin(90° - θ)\ntan(θ) = cot(90° - θ)\n\nExample: sin(30°) = cos(60°) = 1/2. ✓\nExample: tan(20°) = cot(70°).\n\nThis is why the prefix 'co' exists in cosine, cotangent, cosecant — each is the function of the complementary angle.",
      type: "concept",
    },
    {
      heading: "6. Solving a Right Triangle",
      body:
        "To solve a right triangle means finding all unknown sides and angles.\n\nGiven: angle A = 35°, hypotenuse c = 20.\nFind sides a and b.\n\nsin(35°) = a/20 → a = 20*sin(35°) ≈ 20 * 0.5736 ≈ 11.47.\ncos(35°) = b/20 → b = 20*cos(35°) ≈ 20 * 0.8192 ≈ 16.38.\nAngle B = 90° - 35° = 55°.\n\nGiven: legs a = 5 and b = 12.\nc = sqrt(25 + 144) = sqrt(169) = 13.\ntan(A) = 5/12. A = arctan(5/12) ≈ 22.6°. B = 90° - 22.6° = 67.4°.",
      type: "example",
    },
    {
      heading: "7. Angle of Elevation and Depression",
      body:
        "Angle of elevation: measured upward from horizontal to a line of sight above.\nAngle of depression: measured downward from horizontal to a line of sight below.\n\nThese angles are equal (alternate interior angles with parallel horizontal lines).\n\nExample 1: From 50 m away, you look up at the top of a tower at 72° elevation. Find the tower height.\ntan(72°) = h/50. h = 50*tan(72°) ≈ 50 * 3.0777 ≈ 153.9 m.\n\nExample 2: A pilot at 3000 ft sees a runway at a 15° angle of depression. Find horizontal distance.\ntan(15°) = 3000/d. d = 3000/tan(15°) ≈ 3000/0.2679 ≈ 11,197 ft.",
      type: "example",
    },
    {
      heading: "8. Reference Angles",
      body:
        "For an angle θ in standard position, the reference angle is the acute angle between the terminal side and the x-axis.\n\nQuadrant I: reference angle = θ.\nQuadrant II: reference angle = 180° - θ.\nQuadrant III: reference angle = θ - 180°.\nQuadrant IV: reference angle = 360° - θ.\n\nExample 1: θ = 150°. Reference angle = 180° - 150° = 30°.\nExample 2: θ = 225°. Reference angle = 225° - 180° = 45°.\nExample 3: θ = 310°. Reference angle = 360° - 310° = 50°.",
      type: "concept",
    },
    {
      heading: "9. CAST (Signs by Quadrant)",
      body:
        "All: all trig functions are positive in Quadrant I.\nSine: only sin (and csc) are positive in Quadrant II.\nTangent: only tan (and cot) are positive in Quadrant III.\nCosine: only cos (and sec) are positive in Quadrant IV.\n\nMnemonic: All Students Take Calculus.\n\nExample: sin(120°). Reference angle = 60°. Quadrant II (sine positive).\nsin(120°) = sin(60°) = sqrt(3)/2.\n\nExample: cos(210°). Reference angle = 30°. Quadrant III (cosine negative).\ncos(210°) = -cos(30°) = -sqrt(3)/2.",
      type: "concept",
    },
    {
      heading: "10. Using a Calculator for Trig",
      body:
        "Make sure your calculator is in DEGREE mode for degree problems (not radians).\n\nExample 1: Find sin(52°). In degree mode: sin(52°) ≈ 0.7880.\nExample 2: Find the angle θ if cos(θ) = 0.6. Use inverse: θ = arccos(0.6) ≈ 53.13°.\nExample 3: Find θ if tan(θ) = 2.5. θ = arctan(2.5) ≈ 68.2°.\n\nInverse trig functions: arcsin, arccos, arctan (written sin^(-1), cos^(-1), tan^(-1) on calculators).\nNote: arcsin and arccos return angles in [0°, 90°]; arctan returns angles in (-90°, 90°).",
      type: "example",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Using your calculator in radian mode when the problem is in degrees (or vice versa).\n- Mixing up opposite and adjacent when labeling the triangle.\n- Forgetting that tan(45°) = 1, not sqrt(2)/2.\n- Taking the inverse trig of a number outside [-1, 1] for sin or cos (impossible).\n- Not labeling which angle is θ before writing the trig ratios.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "A right triangle has legs 5 and 12. Find all six trig ratios for the angle opposite the side of length 5.", correctAnswer: "sin=5/13, cos=12/13, tan=5/12, csc=13/5, sec=13/12, cot=12/5", hint: "Hypotenuse = 13 (5-12-13 triple).", difficulty: "easy" },
    { id: 2, question: "Find sin(45°) without a calculator.", correctAnswer: "sqrt(2)/2", hint: "45-45-90 triangle: legs 1, hypotenuse sqrt(2).", difficulty: "easy" },
    { id: 3, question: "Find tan(60°) without a calculator.", correctAnswer: "sqrt(3)", hint: "30-60-90: opposite=sqrt(3), adjacent=1.", difficulty: "easy" },
    { id: 4, question: "Find cos(30°) without a calculator.", correctAnswer: "sqrt(3)/2", hint: "30-60-90: adjacent=sqrt(3), hyp=2.", difficulty: "easy" },
    { id: 5, question: "If sin(θ) = 5/13 and θ is in Quadrant I, find cos(θ).", correctAnswer: "12/13", hint: "cos^2=1-25/169=144/169.", difficulty: "easy" },
    { id: 6, question: "If cos(θ) = -3/5 and θ is in Quadrant II, find sin(θ).", correctAnswer: "4/5", hint: "sin^2=1-9/25=16/25. Positive in QII.", difficulty: "medium" },
    { id: 7, question: "Find tan(θ) if sin(θ) = 2/sqrt(5) and θ is in Quadrant I.", correctAnswer: "2", hint: "cos=1/sqrt(5). tan=sin/cos=(2/sqrt(5))/(1/sqrt(5)).", difficulty: "medium" },
    { id: 8, question: "Find the reference angle for θ = 135°.", correctAnswer: "45°", hint: "QII: 180°-135°.", difficulty: "easy" },
    { id: 9, question: "Find the reference angle for θ = 240°.", correctAnswer: "60°", hint: "QIII: 240°-180°.", difficulty: "easy" },
    { id: 10, question: "Find sin(150°) using reference angles.", correctAnswer: "1/2", hint: "Ref angle=30°. QII, sin positive. sin(30°)=1/2.", difficulty: "medium" },
    { id: 11, question: "Find cos(210°) using reference angles.", correctAnswer: "-sqrt(3)/2", hint: "Ref angle=30°. QIII, cos negative.", difficulty: "medium" },
    { id: 12, question: "Find tan(315°) using reference angles.", correctAnswer: "-1", hint: "Ref angle=45°. QIV, tan negative.", difficulty: "medium" },
    { id: 13, question: "Solve the right triangle: angle A=50°, hypotenuse=10. Find side a (opposite A) and side b.", correctAnswer: "a = 10*sin(50°) ≈ 7.66; b = 10*cos(50°) ≈ 6.43", hint: "Use sin and cos with the hypotenuse.", difficulty: "medium" },
    { id: 14, question: "Solve the right triangle: legs a=7 and b=24. Find the hypotenuse and angle A.", correctAnswer: "c=25; A=arctan(7/24)≈16.26°", hint: "7-24-25 right triple. tan(A)=7/24.", difficulty: "medium" },
    { id: 15, question: "A building casts a 40 ft shadow when the sun is at 35° elevation. Find the building's height.", correctAnswer: "≈28.0 ft", hint: "tan(35°)=h/40. h=40*tan(35°).", difficulty: "medium" },
    { id: 16, question: "From the top of a 100 ft cliff, you see a boat at a 25° angle of depression. How far is the boat from the base of the cliff?", correctAnswer: "≈214.5 ft", hint: "tan(25°)=100/d. d=100/tan(25°).", difficulty: "medium" },
    { id: 17, question: "Find csc(30°) without a calculator.", correctAnswer: "2", hint: "csc=1/sin. sin(30°)=1/2.", difficulty: "easy" },
    { id: 18, question: "Find sec(45°) without a calculator.", correctAnswer: "sqrt(2)", hint: "sec=1/cos. cos(45°)=sqrt(2)/2.", difficulty: "easy" },
    { id: 19, question: "If tan(θ) = -4/3 and θ is in Quadrant IV, find sin(θ) and cos(θ).", correctAnswer: "sin=-4/5, cos=3/5", hint: "Hypotenuse=5. In QIV: x positive, y negative.", difficulty: "challenge" },
    { id: 20, question: "Find all six trig functions for 30° from memory.", correctAnswer: "sin=1/2, cos=sqrt(3)/2, tan=sqrt(3)/3, csc=2, sec=2*sqrt(3)/3, cot=sqrt(3)", hint: "Use 30-60-90 triangle.", difficulty: "medium" },
    { id: 21, question: "A ladder 15 ft long leans against a wall at 65°. How high up the wall does it reach?", correctAnswer: "≈13.6 ft", hint: "sin(65°)=h/15.", difficulty: "medium" },
    { id: 22, question: "Find sin(270°).", correctAnswer: "-1", hint: "270° is at (0,-1) on the unit circle. sin=y-coordinate.", difficulty: "medium" },
    { id: 23, question: "Use a Pythagorean identity to find sec(θ) if tan(θ) = 2 and θ is in Quadrant III.", correctAnswer: "-sqrt(5)", hint: "sec^2=1+tan^2=1+4=5. QIII: sec negative.", difficulty: "challenge" },
    { id: 24, question: "Two observers on opposite ends of a valley, 1 km apart, both sight the top of a mountain. Observer A sees it at 42° elevation, B at 57°. Set up (do not solve) the system to find the mountain's height.", correctAnswer: "h = d*tan(42°) and h = (1-d)*tan(57°) where d is the horizontal distance from A to the base", hint: "Let d = distance from A to base. Two equations in h and d.", difficulty: "challenge" },
    { id: 25, question: "A 30-60-90 triangle has hypotenuse 10. Find both legs.", correctAnswer: "short leg = 5, long leg = 5*sqrt(3)", hint: "Short leg = hyp/2, long leg = hyp*sqrt(3)/2.", difficulty: "easy" },
  ],
  quiz: [
    { id: 1, question: "A right triangle has legs 8 and 15. Find sin of the angle opposite the leg of length 8.", correctAnswer: "8/17", hint: "Hypotenuse = sqrt(64+225) = 17.", difficulty: "easy" },
    { id: 2, question: "Find tan(30°) without a calculator.", correctAnswer: "sqrt(3)/3 or 1/sqrt(3)", hint: "Opposite=1, adjacent=sqrt(3).", difficulty: "easy" },
    { id: 3, question: "Find the reference angle for 295°.", correctAnswer: "65°", hint: "QIV: 360°-295°.", difficulty: "easy" },
    { id: 4, question: "Find cos(120°) using reference angles.", correctAnswer: "-1/2", hint: "Ref angle=60°. QII, cos negative.", difficulty: "medium" },
    { id: 5, question: "If sin(θ) = 0.6 and θ is in Quadrant II, find cos(θ).", correctAnswer: "-0.8", hint: "cos^2=1-0.36=0.64. QII: cos negative.", difficulty: "medium" },
    { id: 6, question: "Solve: angle B=62°, leg b (opposite B) = 20. Find the hypotenuse.", correctAnswer: "≈22.67", hint: "sin(62°)=20/c. c=20/sin(62°).", difficulty: "medium" },
    { id: 7, question: "A ramp rises 3 feet over a horizontal distance of 20 feet. Find the angle of inclination.", correctAnswer: "≈8.53°", hint: "tan(θ)=3/20. θ=arctan(3/20).", difficulty: "medium" },
    { id: 8, question: "In which quadrant is cos negative and sin positive?", correctAnswer: "Quadrant II", hint: "CAST: Sine is positive in QII.", difficulty: "easy" },
    { id: 9, question: "Find sin^2(65°) + cos^2(65°).", correctAnswer: "1", hint: "Pythagorean identity.", difficulty: "easy" },
    { id: 10, question: "A tree is observed at 40° elevation from 30 m away. Find its height.", correctAnswer: "≈25.17 m", hint: "tan(40°)=h/30.", difficulty: "medium" },
  ],
};
