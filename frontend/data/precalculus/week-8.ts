import type { CourseWeek } from "../types";

export const precalculusWeek8: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 8,
  title: "Conic Sections: Ellipses and Hyperbolas",
  intro:
    "Ellipses and hyperbolas complete the family of conic sections. Ellipses model planetary orbits (Kepler's first law), while hyperbolas appear in navigation systems, sonic booms, and the shapes of mirrors in telescopes. Both curves are defined by their relationship to two foci, a beautiful geometric property with deep physical meaning.",
  objectives: [
    "Write the standard form of an ellipse and identify center, vertices, and foci.",
    "Graph an ellipse given its equation.",
    "Write the standard form of a hyperbola and identify center, vertices, foci, and asymptotes.",
    "Graph a hyperbola including its asymptotes.",
    "Complete the square to convert general conic form to standard form.",
    "Identify which conic section is represented by a general second-degree equation.",
    "Apply the reflective property of ellipses and hyperbolas in context.",
  ],
  sections: [
    {
      heading: "1. The Ellipse: Definition",
      body:
        "An ellipse is the set of all points where the sum of distances from two fixed foci is constant.\n\nIf the foci are F1 and F2, and the constant sum is 2a, then for any point P on the ellipse:\ndist(P, F1) + dist(P, F2) = 2a.\n\nKey terms:\n- a: semi-major axis (half the longer axis)\n- b: semi-minor axis (half the shorter axis)\n- c: distance from center to each focus\n- Relationship: a^2 = b^2 + c^2 (always: a > b > 0, c < a)",
      type: "concept",
    },
    {
      heading: "2. Standard Form of an Ellipse",
      body:
        "Center at (h, k):\nHorizontal major axis: (x-h)^2/a^2 + (y-k)^2/b^2 = 1 (a > b)\nVertical major axis: (x-h)^2/b^2 + (y-k)^2/a^2 = 1 (a > b)\n\nThe major axis has length 2a (longer). The minor axis has length 2b (shorter).\nVertices are at the ends of the major axis.\nCo-vertices are at the ends of the minor axis.\nFoci are inside the ellipse, at distance c from center along the major axis.\n\nExample: x^2/25 + y^2/9 = 1.\na^2=25, b^2=9 (horizontal since 25>9). a=5, b=3. c=sqrt(25-9)=4.\nCenter (0,0). Vertices: (±5,0). Co-vertices: (0,±3). Foci: (±4,0).",
      type: "example",
    },
    {
      heading: "3. Ellipse with Center Not at Origin",
      body:
        "Example: (x-2)^2/16 + (y+1)^2/4 = 1.\na^2=16, b^2=4. a=4, b=2. Horizontal major axis.\nc = sqrt(16-4) = sqrt(12) = 2*sqrt(3).\nCenter: (2, -1).\nVertices: (2±4, -1) = (6, -1) and (-2, -1).\nCo-vertices: (2, -1±2) = (2, 1) and (2, -3).\nFoci: (2 ± 2*sqrt(3), -1).",
      type: "example",
    },
    {
      heading: "4. Writing Ellipse Equations",
      body:
        "Example 1: Write the equation of the ellipse with center (0,0), vertices (±6,0), and co-vertices (0,±4).\na=6, b=4. x^2/36 + y^2/16 = 1.\n\nExample 2: Write the equation with foci (0,±3) and vertices (0,±5).\nVertical major axis. a=5, c=3. b^2=25-9=16.\nx^2/16 + y^2/25 = 1.",
      type: "example",
    },
    {
      heading: "5. The Hyperbola: Definition",
      body:
        "A hyperbola is the set of all points where the DIFFERENCE of distances from two foci is constant.\n\n|dist(P,F1) - dist(P,F2)| = 2a.\n\nA hyperbola has TWO branches.\n\nKey relationship (note the MINUS sign, opposite of ellipse):\nc^2 = a^2 + b^2 (here c > a, unlike the ellipse).\n\nEvery hyperbola has two asymptotes — lines the branches approach but never touch.",
      type: "concept",
    },
    {
      heading: "6. Standard Form of a Hyperbola",
      body:
        "Horizontal (opens left/right): (x-h)^2/a^2 - (y-k)^2/b^2 = 1.\nAsymptotes: y - k = ±(b/a)(x - h).\nVertices: (h±a, k).\n\nVertical (opens up/down): (y-k)^2/a^2 - (x-h)^2/b^2 = 1.\nAsymptotes: y - k = ±(a/b)(x - h).\nVertices: (h, k±a).\n\nExample: x^2/9 - y^2/16 = 1.\nHorizontal. a=3, b=4. Center (0,0). c=sqrt(9+16)=5.\nVertices: (±3,0). Foci: (±5,0). Asymptotes: y=±(4/3)x.",
      type: "example",
    },
    {
      heading: "7. Graphing a Hyperbola",
      body:
        "Steps:\n1. Find center, a, b, c.\n2. Draw the central rectangle: width 2a (horizontal) or 2b (vertical), height 2b or 2a.\n3. Draw the asymptotes as the diagonals of this rectangle.\n4. Plot vertices on the appropriate axis.\n5. Sketch both branches curving away from center through vertices, approaching the asymptotes.\n\nExample: y^2/4 - x^2/9 = 1. Vertical. a=2, b=3.\nCenter (0,0). Vertices (0,±2). Asymptotes y=±(2/3)x.\nc=sqrt(4+9)=sqrt(13). Foci (0,±sqrt(13)).",
      type: "example",
    },
    {
      heading: "8. Identifying Conics from General Form",
      body:
        "The general second-degree equation: Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0.\n\nWhen B = 0 (no xy term):\n- A = C (and same sign): circle.\n- A and C same sign, A ≠ C: ellipse.\n- A and C opposite signs: hyperbola.\n- A = 0 or C = 0 (not both): parabola.\n\nExample 1: 4x^2 + 9y^2 - 36 = 0. Rewrite: x^2/9 + y^2/4 = 1. Ellipse.\nExample 2: x^2 - 4y^2 = 16. Rewrite: x^2/16 - y^2/4 = 1. Hyperbola.\nExample 3: x^2 + y^2 - 6x = 7. Circle.\nExample 4: x^2 - 4x - y = 0. Parabola (only one squared term).",
      type: "example",
    },
    {
      heading: "9. Completing the Square for Conics",
      body:
        "Convert 4x^2 + 9y^2 - 16x + 36y + 16 = 0 to standard form.\n\nGroup: (4x^2 - 16x) + (9y^2 + 36y) = -16.\nFactor: 4(x^2 - 4x) + 9(y^2 + 4y) = -16.\nComplete square: 4(x-2)^2 - 16 + 9(y+2)^2 - 36 = -16.\n4(x-2)^2 + 9(y+2)^2 = 36.\nDivide by 36: (x-2)^2/9 + (y+2)^2/4 = 1.\nEllipse, center (2,-2), a=3, b=2.",
      type: "example",
    },
    {
      heading: "10. Applications",
      body:
        "Planetary orbits (Kepler): planets travel in ellipses with the sun at one focus.\n\nWhispering galleries: elliptical rooms where sound from one focus travels to the other — the dome of the U.S. Capitol uses this effect.\n\nNavigation (LORAN): hyperbolas can locate a ship's position from the time difference in radio signals received from two stations.\n\nTelescopes: Cassegrain telescopes use a parabolic primary mirror and a hyperbolic secondary mirror — the focus of the hyperbola coincides with the focus of the parabola.",
      type: "concept",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Ellipse: forgetting a^2 > b^2 and using the wrong denominator for the major axis.\n- Confusing the foci formula for ellipses (c^2 = a^2 - b^2) with hyperbolas (c^2 = a^2 + b^2).\n- For hyperbolas: the 'a' goes under the POSITIVE term (not necessarily the x term).\n- Asymptotes for x^2/a^2 - y^2/b^2 = 1 are y = ±(b/a)x, not ±(a/b)x.\n- Forgetting that hyperbolas have two branches; only sketching one.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "For x^2/36 + y^2/16 = 1, find: a, b, c, vertices, co-vertices, and foci.", correctAnswer: "a=6, b=4, c=sqrt(20)=2*sqrt(5); vertices (±6,0); co-vertices (0,±4); foci (±2*sqrt(5),0)", hint: "c^2 = a^2 - b^2 = 36-16.", difficulty: "medium" },
    { id: 2, question: "Write the standard form of an ellipse with center (0,0), vertices (0,±7), and co-vertices (±3,0).", correctAnswer: "x^2/9 + y^2/49 = 1", hint: "Vertical major axis. a=7 under y, b=3 under x.", difficulty: "medium" },
    { id: 3, question: "For (x-1)^2/25 + (y+2)^2/9 = 1, find the center, vertices, and foci.", correctAnswer: "center (1,-2); vertices (-4,-2) and (6,-2); foci (1±4,-2)", hint: "a=5, b=3, c=4. Horizontal major axis.", difficulty: "medium" },
    { id: 4, question: "Write the equation of the ellipse with foci (±2,0) and vertices (±5,0).", correctAnswer: "x^2/25 + y^2/21 = 1", hint: "a=5, c=2. b^2=25-4=21.", difficulty: "medium" },
    { id: 5, question: "For x^2/4 - y^2/9 = 1, find: a, b, c, vertices, foci, and asymptotes.", correctAnswer: "a=2, b=3, c=sqrt(13); vertices (±2,0); foci (±sqrt(13),0); asymptotes y=±(3/2)x", hint: "Horizontal hyperbola. c^2=4+9.", difficulty: "medium" },
    { id: 6, question: "For y^2/16 - x^2/9 = 1, find the vertices and asymptotes.", correctAnswer: "vertices (0,±4); asymptotes y=±(4/3)x", hint: "Vertical hyperbola. a=4, b=3. Asymptotes y=±(a/b)x.", difficulty: "medium" },
    { id: 7, question: "Write the equation of a hyperbola with center (0,0), vertices (±3,0), and foci (±5,0).", correctAnswer: "x^2/9 - y^2/16 = 1", hint: "a=3, c=5. b^2=25-9=16.", difficulty: "medium" },
    { id: 8, question: "Identify the conic: x^2 + y^2 - 4x + 2y = 0.", correctAnswer: "circle", hint: "Same coefficients on x^2 and y^2 with same sign.", difficulty: "easy" },
    { id: 9, question: "Identify the conic: x^2 - y^2 = 4.", correctAnswer: "hyperbola", hint: "Opposite signs on x^2 and y^2.", difficulty: "easy" },
    { id: 10, question: "Identify the conic: 3x^2 + 5y^2 = 15.", correctAnswer: "ellipse", hint: "Same sign, different coefficients.", difficulty: "easy" },
    { id: 11, question: "Identify the conic: y = 2x^2 - 3.", correctAnswer: "parabola", hint: "Only one squared term.", difficulty: "easy" },
    { id: 12, question: "Convert to standard form and identify: x^2 + 4y^2 - 2x - 16y + 13 = 0.", correctAnswer: "(x-1)^2/4 + (y-2)^2/1 = 1; ellipse, center (1,2), a=2, b=1", hint: "Complete square: (x-1)^2-1 + 4(y^2-4y+4)-16+13=0.", difficulty: "challenge" },
    { id: 13, question: "For the hyperbola (x+1)^2/9 - (y-2)^2/16 = 1, state center, vertices, and asymptotes.", correctAnswer: "center (-1,2); vertices (-1±3,2)=(-4,2) and (2,2); asymptotes y-2=±(4/3)(x+1)", hint: "a=3, b=4. Horizontal hyperbola.", difficulty: "challenge" },
    { id: 14, question: "What is the value of c for the ellipse x^2/100 + y^2/36 = 1?", correctAnswer: "8", hint: "c^2=100-36=64.", difficulty: "easy" },
    { id: 15, question: "A planet orbits in an ellipse with the sun at one focus. If a=10 AU and c=6 AU, find b.", correctAnswer: "8 AU", hint: "b^2=a^2-c^2=100-36=64.", difficulty: "medium" },
    { id: 16, question: "Find the length of the major axis for x^2/49 + y^2/25 = 1.", correctAnswer: "14", hint: "Major axis length = 2a = 2*7.", difficulty: "easy" },
    { id: 17, question: "Find the foci of y^2/25 - x^2/11 = 1.", correctAnswer: "(0, ±6)", hint: "c^2=25+11=36. Vertical hyperbola, foci at (0,±6).", difficulty: "medium" },
    { id: 18, question: "Write the equation of a hyperbola with center (0,0), foci (0,±5), and vertices (0,±3).", correctAnswer: "y^2/9 - x^2/16 = 1", hint: "Vertical hyperbola. a=3, c=5. b^2=25-9=16.", difficulty: "medium" },
    { id: 19, question: "For what values of k does x^2/k + y^2/4 = 1 represent an ellipse with horizontal major axis?", correctAnswer: "k > 4", hint: "For horizontal major axis, k > 4 (larger denominator under x^2).", difficulty: "challenge" },
    { id: 20, question: "An elliptical room is 40 feet long (major axis) and 20 feet wide (minor axis). Where are the foci?", correctAnswer: "c = sqrt(400-100) = sqrt(300) = 10*sqrt(3) feet from center along major axis", hint: "a=20, b=10. c^2=400-100=300.", difficulty: "medium" },
    { id: 21, question: "State the domain and range of the ellipse x^2/16 + y^2/9 = 1.", correctAnswer: "domain [-4,4]; range [-3,3]", hint: "x ranges from -a to a, y from -b to b.", difficulty: "medium" },
    { id: 22, question: "For the hyperbola x^2 - y^2 = 1, what are the asymptotes?", correctAnswer: "y = x and y = -x", hint: "a=1, b=1. y = ±(1/1)x.", difficulty: "easy" },
    { id: 23, question: "Complete the square and identify: 9x^2 - 4y^2 - 18x + 16y - 43 = 0.", correctAnswer: "(x-1)^2/4 - (y-2)^2/9 = 1; horizontal hyperbola, center (1,2)", hint: "9(x-1)^2 - 4(y-2)^2 = 36. Divide by 36.", difficulty: "challenge" },
    { id: 24, question: "Find b if an ellipse has a=6 (vertical) and passes through (2, 3*sqrt(3)).", correctAnswer: "b = 4; equation: x^2/16 + y^2/36 = 1", hint: "Sub (2,3√3) into x^2/b^2 + y^2/36=1: 4/b^2 + 27/36=1. 4/b^2=1/4. b^2=16, b=4.", difficulty: "challenge" },
    { id: 25, question: "A hyperbola has the equation x^2/25 - y^2/25 = 1. What angle do the asymptotes make with the x-axis?", correctAnswer: "45 degrees", hint: "Asymptotes y = ±x. Slope ±1 means 45 degrees.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "For x^2/49 + y^2/25 = 1, what are a, b, and the foci?", correctAnswer: "a=7, b=5, c=sqrt(24)=2*sqrt(6); foci (±2*sqrt(6),0)", hint: "c^2=49-25=24.", difficulty: "medium" },
    { id: 2, question: "Write the equation of the ellipse with vertices (±4,0) and co-vertices (0,±2).", correctAnswer: "x^2/16 + y^2/4 = 1", hint: "a=4, b=2. Horizontal major axis.", difficulty: "easy" },
    { id: 3, question: "For x^2/9 - y^2/4 = 1, find the asymptotes.", correctAnswer: "y = ±(2/3)x", hint: "Asymptotes: y = ±(b/a)x = ±(2/3)x.", difficulty: "easy" },
    { id: 4, question: "Identify: 5x^2 + 5y^2 - 20 = 0.", correctAnswer: "circle", hint: "Same coefficient, same sign. 5x^2+5y^2=20, x^2+y^2=4.", difficulty: "easy" },
    { id: 5, question: "Identify: x^2 - 3y^2 + 6 = 0.", correctAnswer: "hyperbola", hint: "Opposite signs (after rearranging: y^2/2 - x^2/6 = 1).", difficulty: "medium" },
    { id: 6, question: "What is c for the hyperbola x^2/16 - y^2/9 = 1?", correctAnswer: "5", hint: "c^2=16+9=25.", difficulty: "easy" },
    { id: 7, question: "For y^2/9 - x^2/27 = 1, what type of hyperbola, and what are the vertices?", correctAnswer: "vertical hyperbola; vertices (0,±3)", hint: "y^2 term is positive. a=3.", difficulty: "medium" },
    { id: 8, question: "Write the equation of the hyperbola with vertices (±5,0) and asymptotes y = ±(4/5)x.", correctAnswer: "x^2/25 - y^2/16 = 1", hint: "a=5. Asymptotes y=±(b/a)x=±(b/5)x. So b=4.", difficulty: "medium" },
    { id: 9, question: "Convert to standard form and identify: 4x^2 + 9y^2 - 32x + 36y + 64 = 0.", correctAnswer: "(x-4)^2/9 + (y+2)^2/4 = 1; ellipse, center (4,-2)", hint: "4(x-4)^2 + 9(y+2)^2 = 36.", difficulty: "challenge" },
    { id: 10, question: "A hyperbola has foci (±13,0) and vertices (±5,0). Write its equation.", correctAnswer: "x^2/25 - y^2/144 = 1", hint: "a=5, c=13. b^2=169-25=144.", difficulty: "medium" },
  ],
};
