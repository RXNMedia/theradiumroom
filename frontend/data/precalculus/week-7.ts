import type { CourseWeek } from "../types";

export const precalculusWeek7: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 7,
  title: "Conic Sections: Circles and Parabolas",
  intro:
    "Conic sections are the curves you get by slicing a cone with a plane: circles, parabolas, ellipses, and hyperbolas. They appear in planetary orbits (ellipses), satellite dishes (parabolas), and telescope design (hyperbolas). This week focuses on circles and parabolas — both defined geometrically and analyzed algebraically.",
  objectives: [
    "Write and identify the standard form of a circle equation.",
    "Complete the square to convert general form to standard form.",
    "Find the center and radius of a circle.",
    "Write equations of parabolas in standard form with vertex at the origin.",
    "Write equations of parabolas in vertex form with any vertex.",
    "Identify the vertex, focus, directrix, and axis of symmetry of a parabola.",
    "Graph circles and parabolas and label key features.",
  ],
  sections: [
    {
      heading: "1. The Circle: Definition and Standard Form",
      body:
        "A circle is the set of all points equidistant from a fixed center.\n\nStandard form: (x - h)^2 + (y - k)^2 = r^2\nCenter: (h, k). Radius: r.\n\nExample 1: (x - 3)^2 + (y + 1)^2 = 25.\nCenter: (3, -1). Radius: 5.\n\nExample 2: x^2 + y^2 = 16.\nCenter: (0, 0). Radius: 4.\n\nExample 3: Write the equation of the circle with center (-2, 5) and radius 3.\n(x + 2)^2 + (y - 5)^2 = 9.",
      type: "example",
    },
    {
      heading: "2. General Form of a Circle",
      body:
        "General form: x^2 + y^2 + Dx + Ey + F = 0.\n\nTo identify the circle, complete the square to convert to standard form.\n\nExample: Convert x^2 + y^2 - 4x + 6y - 3 = 0.\nGroup: (x^2 - 4x) + (y^2 + 6y) = 3.\nComplete the square: (x^2 - 4x + 4) + (y^2 + 6y + 9) = 3 + 4 + 9.\n(x - 2)^2 + (y + 3)^2 = 16.\nCenter: (2, -3). Radius: 4.",
      type: "example",
    },
    {
      heading: "3. Completing the Square: The Technique",
      body:
        "To complete the square for x^2 + bx:\n1. Take half of b: b/2.\n2. Square it: (b/2)^2.\n3. Add this to both sides of the equation.\n\nThe expression x^2 + bx + (b/2)^2 = (x + b/2)^2.\n\nFor ax^2 + bx first factor out a: a(x^2 + (b/a)x). Then complete the square inside.\n\nExample: Complete the square for x^2 - 10x.\nHalf of -10 is -5. (-5)^2 = 25.\nx^2 - 10x + 25 = (x - 5)^2.",
      type: "concept",
    },
    {
      heading: "4. Parabola: Definition",
      body:
        "A parabola is the set of all points equidistant from a fixed point (the focus) and a fixed line (the directrix).\n\nThe vertex is midway between the focus and directrix.\nThe axis of symmetry passes through the focus and vertex, perpendicular to the directrix.\n\nFor a parabola with vertex at the origin (0, 0) and focus at (0, p):\n- Opens UP if p > 0, DOWN if p < 0.\n- Equation: x^2 = 4py.\n- Directrix: y = -p.\n\nFor a horizontal parabola with focus at (p, 0):\n- Opens RIGHT if p > 0, LEFT if p < 0.\n- Equation: y^2 = 4px.\n- Directrix: x = -p.",
      type: "concept",
    },
    {
      heading: "5. Parabola Examples: Vertex at Origin",
      body:
        "Example 1: x^2 = 8y.\n4p = 8, so p = 2. Vertex: (0,0). Focus: (0, 2). Directrix: y = -2. Opens up.\n\nExample 2: y^2 = -12x.\n4p = -12, so p = -3. Vertex: (0,0). Focus: (-3, 0). Directrix: x = 3. Opens left.\n\nExample 3: Write the equation of a parabola with vertex (0,0) and focus (0, -5).\np = -5. x^2 = 4(-5)y = -20y.",
      type: "example",
    },
    {
      heading: "6. Vertex Form of a Parabola",
      body:
        "When the vertex is at (h, k):\n- Vertical: y = a(x - h)^2 + k (or equivalently (x-h)^2 = 4p(y-k)).\n- Horizontal: x = a(y - k)^2 + h.\n\nFor y = a(x - h)^2 + k:\n- Vertex at (h, k).\n- Opens up if a > 0, down if a < 0.\n- p = 1/(4a). Focus at (h, k + 1/(4a)). Directrix: y = k - 1/(4a).\n\nExample: f(x) = 2(x - 1)^2 - 3.\nVertex (1, -3), a = 2, opens up. p = 1/8. Focus (1, -3 + 1/8) = (1, -23/8).",
      type: "example",
    },
    {
      heading: "7. Converting to Vertex Form",
      body:
        "Complete the square to convert f(x) = ax^2 + bx + c to vertex form.\n\nExample: Convert f(x) = 2x^2 - 8x + 5 to vertex form.\nFactor 2: f(x) = 2(x^2 - 4x) + 5.\nComplete the square: 2(x^2 - 4x + 4 - 4) + 5 = 2(x-2)^2 - 8 + 5 = 2(x-2)^2 - 3.\nVertex: (2, -3). Opens up.",
      type: "example",
    },
    {
      heading: "8. Graphing Circles",
      body:
        "Steps to graph (x - h)^2 + (y - k)^2 = r^2:\n1. Plot the center (h, k).\n2. Plot four points at distance r in each cardinal direction: (h+r, k), (h-r, k), (h, k+r), (h, k-r).\n3. Connect with a smooth circle.\n\nExample: Graph (x-1)^2 + (y+2)^2 = 9.\nCenter: (1, -2). Radius: 3.\nPoints: (4, -2), (-2, -2), (1, 1), (1, -5).",
      type: "example",
    },
    {
      heading: "9. Graphing Parabolas",
      body:
        "Steps to graph y = a(x-h)^2 + k:\n1. Plot the vertex (h, k).\n2. Determine direction (up/down based on sign of a).\n3. Plot additional points symmetrically around the axis x = h.\n4. Draw the axis of symmetry (dashed vertical line through vertex).\n5. Mark the focus and directrix if required.\n\nExample: Graph y = (x-2)^2 - 1.\nVertex: (2, -1). Opens up. At x=3: y=0. At x=4: y=3.\nAxis: x = 2. Symmetric point at (1, 0).",
      type: "example",
    },
    {
      heading: "10. Applications of Parabolas",
      body:
        "Reflective property: any ray parallel to the axis of a parabola reflects through the focus.\n\nSatellite dish: a circular dish shaped like a paraboloid focuses all incoming signals at the focus point where the receiver is placed.\n\nHeadlights: a bulb at the focus of a parabolic reflector sends light in parallel beams.\n\nExample: A parabolic dish has equation x^2 = 4y (in feet). Where should the receiver be placed?\nFocus at (0, 1). Receiver goes 1 foot above the vertex.",
      type: "example",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Forgetting to add the completing-the-square constant to BOTH SIDES.\n- Reading center as (h, k) when the equation has (x + h) instead of (x - h): the center is -h.\n- Confusing x^2 = 4py (vertical, focus on y-axis) with y^2 = 4px (horizontal, focus on x-axis).\n- Missing that the vertex of y = (x-h)^2 + k is (h, k), not (-h, k).\n- Forgetting that the radius in the standard form is r, not r^2.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Write the equation of the circle with center (0,0) and radius 7.", correctAnswer: "x^2 + y^2 = 49", hint: "(x-0)^2 + (y-0)^2 = 7^2.", difficulty: "easy" },
    { id: 2, question: "Write the equation of the circle with center (3,-2) and radius 5.", correctAnswer: "(x-3)^2 + (y+2)^2 = 25", hint: "(x-3)^2 + (y-(-2))^2 = 25.", difficulty: "easy" },
    { id: 3, question: "Find the center and radius of (x+4)^2 + (y-1)^2 = 36.", correctAnswer: "center (-4, 1), radius 6", hint: "h = -4, k = 1, r^2 = 36.", difficulty: "easy" },
    { id: 4, question: "Convert to standard form and find center/radius: x^2 + y^2 - 6x + 2y - 6 = 0.", correctAnswer: "(x-3)^2 + (y+1)^2 = 16; center (3,-1), radius 4", hint: "Complete the square for x and y separately. Add 9 and 1 to both sides.", difficulty: "medium" },
    { id: 5, question: "Convert: x^2 + y^2 + 8x - 4y - 5 = 0.", correctAnswer: "(x+4)^2 + (y-2)^2 = 25; center (-4,2), radius 5", hint: "Add 16 and 4 to both sides.", difficulty: "medium" },
    { id: 6, question: "Complete the square for x^2 + 10x.", correctAnswer: "(x+5)^2 - 25", hint: "Half of 10 is 5. Add and subtract 25.", difficulty: "easy" },
    { id: 7, question: "For x^2 = 12y, find the focus and directrix.", correctAnswer: "focus (0,3), directrix y=-3", hint: "4p = 12, p = 3.", difficulty: "medium" },
    { id: 8, question: "For y^2 = -8x, find the focus, directrix, and opening direction.", correctAnswer: "focus (-2,0), directrix x=2, opens left", hint: "4p = -8, p = -2. Horizontal parabola.", difficulty: "medium" },
    { id: 9, question: "Write the equation of the parabola with vertex (0,0) and focus (0,4).", correctAnswer: "x^2 = 16y", hint: "p = 4. x^2 = 4(4)y.", difficulty: "medium" },
    { id: 10, question: "Write the equation of the parabola with vertex (0,0) and focus (3,0).", correctAnswer: "y^2 = 12x", hint: "Horizontal: y^2 = 4px, p=3.", difficulty: "medium" },
    { id: 11, question: "Find the vertex of f(x) = -(x-2)^2 + 7.", correctAnswer: "(2, 7)", hint: "Vertex form: vertex is (h,k).", difficulty: "easy" },
    { id: 12, question: "Convert to vertex form: f(x) = x^2 + 4x - 1.", correctAnswer: "(x+2)^2 - 5", hint: "Half of 4 is 2. Add and subtract 4.", difficulty: "medium" },
    { id: 13, question: "For f(x) = 3(x-1)^2 + 2, state vertex, axis of symmetry, and direction.", correctAnswer: "vertex (1,2), axis x=1, opens up", hint: "a=3>0 so opens up.", difficulty: "easy" },
    { id: 14, question: "Write the equation of the parabola with vertex (2,-3) and passing through (4,1).", correctAnswer: "y = (x-2)^2 - 3", hint: "f(x) = a(x-2)^2-3. Plug in (4,1): 1=4a-3. a=1.", difficulty: "medium" },
    { id: 15, question: "A parabola has vertex (-1,4) and opens downward with a=2. Write its equation.", correctAnswer: "y = -2(x+1)^2 + 4", hint: "Negative a for downward.", difficulty: "medium" },
    { id: 16, question: "Find the focus of y = x^2 (vertex at origin, a=1).", correctAnswer: "(0, 1/4)", hint: "a=1, p=1/(4a)=1/4. Focus at (0, 1/4).", difficulty: "medium" },
    { id: 17, question: "Does x^2 + y^2 + 2x + 2y + 3 = 0 represent a circle? Why or why not?", correctAnswer: "no; completing the square gives (x+1)^2+(y+1)^2=-1, which is impossible", hint: "r^2 = -1 < 0 means no real circle.", difficulty: "challenge" },
    { id: 18, question: "Find the equation of the circle that passes through (0,0), center at (3,4).", correctAnswer: "(x-3)^2 + (y-4)^2 = 25", hint: "Radius = distance from (3,4) to (0,0) = 5.", difficulty: "medium" },
    { id: 19, question: "A satellite dish has parabolic cross-section modeled by x^2 = 8y. How deep is the dish at x=4?", correctAnswer: "2 feet", hint: "At x=4: 16=8y. y=2.", difficulty: "medium" },
    { id: 20, question: "Find the y-intercepts of the circle x^2 + y^2 = 25.", correctAnswer: "y = 5 and y = -5", hint: "Set x=0: y^2=25.", difficulty: "easy" },
    { id: 21, question: "Find the x-intercepts of (x-3)^2 + y^2 = 16.", correctAnswer: "x = 3+4 = 7 and x = 3-4 = -1", hint: "Set y=0: (x-3)^2=16. x-3=±4.", difficulty: "medium" },
    { id: 22, question: "Convert to vertex form: f(x) = 2x^2 + 12x + 11.", correctAnswer: "2(x+3)^2 - 7", hint: "Factor 2: 2(x^2+6x)+11. Complete square: 2(x+3)^2-18+11.", difficulty: "challenge" },
    { id: 23, question: "Write the equation of the circle with diameter from (-1,2) to (5,2).", correctAnswer: "(x-2)^2 + (y-2)^2 = 9", hint: "Center is midpoint: (2,2). Radius = half of diameter = 3.", difficulty: "medium" },
    { id: 24, question: "For y^2 = 20x, find the focus and directrix.", correctAnswer: "focus (5,0), directrix x=-5", hint: "4p=20, p=5. Horizontal parabola.", difficulty: "medium" },
    { id: 25, question: "A parabola has focus (0,2) and directrix y=-2. Write its equation.", correctAnswer: "x^2 = 8y", hint: "Vertex at (0,0), p=2. x^2=4(2)y.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Find center and radius: (x+1)^2 + (y-3)^2 = 64.", correctAnswer: "center (-1,3), radius 8", hint: "h=-1, k=3, r=sqrt(64).", difficulty: "easy" },
    { id: 2, question: "Convert to standard form: x^2 + y^2 - 10x + 4y + 20 = 0.", correctAnswer: "(x-5)^2 + (y+2)^2 = 9; center (5,-2), radius 3", hint: "Complete square: add 25 and 4 to both sides.", difficulty: "medium" },
    { id: 3, question: "For x^2 = -4y, what is the focus and directrix?", correctAnswer: "focus (0,-1), directrix y=1", hint: "4p=-4, p=-1. Opens down.", difficulty: "medium" },
    { id: 4, question: "Write the equation of the parabola with vertex (0,0) and focus (0,-3).", correctAnswer: "x^2 = -12y", hint: "p=-3. x^2=4(-3)y.", difficulty: "medium" },
    { id: 5, question: "Find the vertex of f(x) = x^2 - 6x + 5.", correctAnswer: "(3, -4)", hint: "Complete square: (x-3)^2-9+5=(x-3)^2-4.", difficulty: "medium" },
    { id: 6, question: "Does the graph of x^2 + y^2 = -4 exist? Explain.", correctAnswer: "no; sum of squares cannot equal a negative number", hint: "x^2 >= 0 and y^2 >= 0, so their sum >= 0.", difficulty: "easy" },
    { id: 7, question: "Write the equation of a circle with center (0,0) passing through (3,4).", correctAnswer: "x^2 + y^2 = 25", hint: "Radius = sqrt(9+16) = 5.", difficulty: "easy" },
    { id: 8, question: "For f(x) = -3(x-4)^2 + 1, state: vertex, direction, and maximum/minimum value.", correctAnswer: "vertex (4,1), opens down, maximum value 1", hint: "a=-3<0 means opens down, vertex is the max.", difficulty: "medium" },
    { id: 9, question: "A parabola opens rightward with vertex (0,0) and passes through (3,6). Find its equation.", correctAnswer: "y^2 = 12x", hint: "y^2=4px. Plug in (3,6): 36=12p. p=3.", difficulty: "challenge" },
    { id: 10, question: "What is the distance from the focus to the directrix for the parabola x^2 = 16y?", correctAnswer: "8", hint: "4p=16, p=4. Focus at y=4, directrix at y=-4. Distance = 2p = 8.", difficulty: "medium" },
  ],
};
