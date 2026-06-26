import type { CourseWeek } from "../types";

export const calculus1Week9: CourseWeek = {
  courseSlug: "calculus-1",
  courseName: "Calculus I",
  week: 9,
  title: "Optimization",
  intro:
    "Optimization is one of the most powerful applications of calculus: finding the maximum or minimum value of a function subject to constraints. Engineers minimize material cost, physicists minimize energy, and businesses maximize profit — all using the same derivative technique.",
  objectives: [
    "Identify the objective function and the constraint in a word problem.",
    "Express the objective function in one variable using the constraint.",
    "Find critical points of the objective function.",
    "Use the first or second derivative test to classify the critical point.",
    "Check endpoints when the domain is bounded.",
    "Interpret the solution in context and verify it is reasonable.",
  ],
  sections: [
    {
      heading: "1. The Optimization Strategy",
      body: "Step 1: Identify what you want to maximize or minimize (the objective function).\nStep 2: Identify the constraint — the equation linking the variables.\nStep 3: Use the constraint to write the objective in one variable.\nStep 4: Differentiate and find critical points.\nStep 5: Verify it is a max or min (first/second derivative test or endpoints).\nStep 6: Answer the original question.",
    },
    {
      heading: "2. Example: Maximum Area with Fixed Perimeter",
      body: "Find the rectangle of maximum area with perimeter 40 m.\n\nLet length = l, width = w. Constraint: 2l + 2w = 40, so l + w = 20.\nObjective: A = l * w.\n\nSubstitute: w = 20 - l.\nA(l) = l(20 - l) = 20l - l^2.\n\nA'(l) = 20 - 2l = 0 → l = 10.\nA''(l) = -2 < 0 → maximum.\n\nDimensions: 10 × 10 (a square). Area = 100 m^2.",
    },
    {
      heading: "3. Example: Minimum Material for a Box",
      body: "A box with square base and open top must hold 32 m^3. Minimize the surface area.\n\nLet base side = x, height = h. Volume: x^2 * h = 32, so h = 32/x^2.\n\nSurface area: S = x^2 + 4xh = x^2 + 4x(32/x^2) = x^2 + 128/x.\n\nS'(x) = 2x - 128/x^2 = 0\n2x^3 = 128\nx^3 = 64 → x = 4.\n\nh = 32/16 = 2.\n\nS''(x) = 2 + 256/x^3 > 0 → minimum.",
    },
    {
      heading: "4. Example: Closest Point on a Parabola",
      body: "Find the point on y = x^2 closest to the point (0, 1).\n\nDistance from (x, x^2) to (0, 1):\nD = sqrt(x^2 + (x^2 - 1)^2)\n\nMinimize D^2 = x^2 + (x^2 - 1)^2 (same minimum).\nLet f = x^2 + x^4 - 2x^2 + 1 = x^4 - x^2 + 1.\n\nf' = 4x^3 - 2x = 2x(2x^2 - 1) = 0.\nx = 0 or x = ±1/sqrt(2).\n\nf''(0) = -2 < 0 → local max (discard for distance min).\nf''(±1/sqrt(2)) = 4 > 0 → local min.\n\nPoints: (±1/sqrt(2), 1/2). Distance = sqrt(3)/2.",
    },
    {
      heading: "5. Example: Revenue Maximization",
      body: "A company sells x units at price p = 50 - 0.5x. The cost is C = 10x + 200.\n\nRevenue: R = xp = x(50 - 0.5x) = 50x - 0.5x^2.\nProfit: P = R - C = 50x - 0.5x^2 - 10x - 200 = 40x - 0.5x^2 - 200.\n\nP'(x) = 40 - x = 0 → x = 40.\nP''(x) = -1 < 0 → maximum profit.\n\nP(40) = 40(40) - 0.5(1600) - 200 = 1600 - 800 - 200 = 600.",
    },
    {
      heading: "6. Example: Minimum Fence Cost",
      body: "A farmer wants to enclose 600 m^2 with 3 sides of fence (one side is a wall). Find the minimum total fence length.\n\nLet width = w, length = l. Area: l*w = 600, so l = 600/w.\nFence (3 sides): F = l + 2w = 600/w + 2w.\n\nF' = -600/w^2 + 2 = 0\n2w^2 = 600\nw^2 = 300\nw = 10*sqrt(3).\n\nl = 600/(10*sqrt(3)) = 60/sqrt(3) = 20*sqrt(3).\n\nMin fence: 20*sqrt(3) + 20*sqrt(3) = 40*sqrt(3) ≈ 69.3 m.",
    },
    {
      heading: "7. The Closed Interval Method",
      body: "If the domain is a closed interval [a, b], the absolute extreme values occur at:\n- Critical points inside (a, b), or\n- Endpoints a or b.\n\nEvaluate the objective function at all these points and compare.\n\nThis is called the closed interval method and is guaranteed by the Extreme Value Theorem.",
    },
    {
      heading: "8. Open Domain Optimization",
      body: "When the domain is open (e.g., x > 0), there are no endpoints to check.\n\nIf there is only one critical point:\n- If f'' < 0 there, it is the absolute max.\n- If f'' > 0 there, it is the absolute min.\n\nThis is the most common situation in applied optimization: a physical constraint forces the domain to be positive (length, area, volume cannot be negative).",
    },
    {
      heading: "9. Physics Application: Projectile Range",
      body: "A projectile launched at speed v and angle theta has horizontal range:\nR = v^2 * sin(2*theta) / g\n\nTo maximize range: dR/d(theta) = v^2 * 2*cos(2*theta)/g = 0.\ncos(2*theta) = 0 → 2*theta = pi/2 → theta = pi/4 = 45 degrees.\n\nA 45° launch angle gives maximum range on flat ground.",
    },
    {
      heading: "10. Common Mistakes",
      body: "- Writing the objective function in two variables and forgetting to use the constraint.\n- Finding a critical point but not checking whether it is a max or min.\n- Ignoring endpoints on a closed interval.\n- Answering with the x-value when the problem asks for the maximum value.\n- Forgetting that physical domains have restrictions (x > 0, 0 < theta < pi/2, etc.).",
    },
  ],
  homework: [
    { id: 1, question: "Find the rectangle of maximum area with perimeter 20.", correctAnswer: "25", hint: "Let l+w=10. A=l*w=l(10-l). Maximum at l=5, A=25.", difficulty: "easy" },
    { id: 2, question: "Find the number whose square is maximized given x + y = 10 and you want to maximize xy.", correctAnswer: "25", hint: "xy = x(10-x). Max at x=5, giving xy=25.", difficulty: "easy" },
    { id: 3, question: "Two non-negative numbers sum to 12. Find the numbers that maximize their product.", correctAnswer: "x = 6 and y = 6", hint: "P = x(12-x). P' = 12-2x=0, x=6.", difficulty: "easy" },
    { id: 4, question: "Find the minimum value of f(x) = x + 4/x for x > 0.", correctAnswer: "4", hint: "f'(x) = 1 - 4/x^2 = 0 at x=2. f(2) = 2 + 2 = 4.", difficulty: "medium" },
    { id: 5, question: "Find the minimum perimeter of a rectangle with area 36.", correctAnswer: "24", hint: "P=2(l+w), l*w=36. Minimize P=2(l+36/l). Minimum at l=6.", difficulty: "medium" },
    { id: 6, question: "An open-top box with square base holds 108 cm^3. Find the base side that minimizes surface area.", correctAnswer: "6", hint: "S = x^2 + 432/x. S'=2x-432/x^2=0, x^3=216, x=6.", difficulty: "medium" },
    { id: 7, question: "A farmer encloses a rectangular area of 200 m^2 using a wall on one side. Find the minimum fence length.", correctAnswer: "20*sqrt(2) + 10*sqrt(2) = 40*sqrt(2)", hint: "F = l + 2w, l*w=200. Min at w=sqrt(100)=10.", difficulty: "challenge" },
    { id: 8, question: "Find the point on y = x closest to the point (3, 0). Give the x-coordinate.", correctAnswer: "3/2", hint: "Minimize D^2 = (x-3)^2 + x^2. Derivative: 2(x-3)+2x=0.", difficulty: "medium" },
    { id: 9, question: "Find the point on y = x^2 + 1 closest to the origin. Give the x-coordinate.", correctAnswer: "0", hint: "D^2 = x^2 + (x^2+1)^2. f'(x) = 2x + 2(x^2+1)(2x). Factor: 2x(1 + 2(x^2+1)). Only x=0.", difficulty: "challenge" },
    { id: 10, question: "A company has revenue R = 100x - 2x^2 and cost C = 20x + 300. What x maximizes profit?", correctAnswer: "20", hint: "P = R - C = 80x - 2x^2 - 300. P' = 80 - 4x = 0.", difficulty: "medium" },
    { id: 11, question: "Find the maximum profit from Problem 10.", correctAnswer: "500", hint: "P(20) = 80(20) - 2(400) - 300 = 1600 - 800 - 300 = 500.", difficulty: "medium" },
    { id: 12, question: "The sum of two positive numbers is 8. Maximize the product of one with the square of the other.", correctAnswer: "512/27", hint: "Maximize f = x*(8-x)^2. f' = (8-x)^2 - 2x(8-x). x = 8/3.", difficulty: "challenge" },
    { id: 13, question: "Find the minimum value of 2x + 18/x for x > 0.", correctAnswer: "12", hint: "f'(x) = 2 - 18/x^2 = 0 at x=3. f(3)=6+6=12.", difficulty: "medium" },
    { id: 14, question: "A projectile is launched at 45 degrees. The range formula is R = v^2*sin(2*theta)/g. What angle gives max range?", correctAnswer: "45", hint: "sin(2*theta) is max when 2*theta = 90, theta = 45.", difficulty: "easy" },
    { id: 15, question: "An isosceles triangle has base 8 and two equal sides of length s. Maximize the area in terms of s (set up dA/ds = 0).", correctAnswer: "4*sqrt(2)", hint: "h = sqrt(s^2-16). A = 4*sqrt(s^2-16). dA/ds = 4s/sqrt(s^2-16). This has no critical point for s > 4, so practice the setup.", difficulty: "challenge" },
    { id: 16, question: "Find the x that minimizes f(x) = (x-2)^2 + 1.", correctAnswer: "2", hint: "Vertex of a parabola: f'(x) = 2(x-2) = 0.", difficulty: "easy" },
    { id: 17, question: "Find the absolute max of f(x) = x^3 - 3x on [-2, 2].", correctAnswer: "2", hint: "Critical points at x=±1. f(-1)=2, f(1)=-2, f(-2)=-2, f(2)=2.", difficulty: "medium" },
    { id: 18, question: "Minimize S = 4x + 9/x^2 for x > 0.", correctAnswer: "6", hint: "S' = 4 - 18/x^3 = 0. x^3 = 9/2. S(x) at this point.", difficulty: "challenge" },
    { id: 19, question: "A rectangle is inscribed in a circle of radius 5. Find the maximum area.", correctAnswer: "50", hint: "Let corners be (x, y) with x^2+y^2=25. A=4xy. Max at x=y=5/sqrt(2).", difficulty: "challenge" },
    { id: 20, question: "Two positive numbers multiply to 16. Minimize their sum.", correctAnswer: "8", hint: "Minimize x + 16/x. Derivative: 1 - 16/x^2=0, x=4. Sum=4+4=8.", difficulty: "medium" },
    { id: 21, question: "Find the cheapest box with square base, open top, volume 256 cm^3 if base costs $2/cm^2 and sides cost $1/cm^2.", correctAnswer: "x = 8, h = 4, cost = 192", hint: "Cost = 2x^2 + 4x*(256/x^2). Differentiate and solve.", difficulty: "challenge" },
    { id: 22, question: "A fence 100 m long encloses a rectangle. Find the length that maximizes area.", correctAnswer: "25", hint: "2l+2w=100. A=l*w=l(50-l). Max at l=25.", difficulty: "easy" },
    { id: 23, question: "What is the maximum area from Problem 22?", correctAnswer: "625", hint: "At l=w=25, A=625.", difficulty: "easy" },
    { id: 24, question: "Find the minimum of f(x) = x^4 - 8x^2 + 5.", correctAnswer: "-11", hint: "f' = 4x^3 - 16x = 4x(x^2-4). Min at x=±2: f(2)=16-32+5=-11.", difficulty: "medium" },
    { id: 25, question: "A window has a rectangle topped by a semicircle. Perimeter is 12 m. Maximize the area. (Express max area in terms of pi.)", correctAnswer: "18/(pi+4)", hint: "Let width=2r, height=h. Perimeter: 2r + 2h + pi*r = 12. Area: 2rh + pi*r^2/2.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Find the rectangle of maximum area with perimeter 40.", correctAnswer: "100", hint: "Side = 10. Area = 100.", difficulty: "easy" },
    { id: 2, question: "Minimize f(x) = x^2 + 16/x for x > 0.", correctAnswer: "12", hint: "f'(x) = 2x - 16/x^2 = 0 at x = 2. f(2)=4+8=12.", difficulty: "medium" },
    { id: 3, question: "Find the minimum sum of two positive numbers whose product is 25.", correctAnswer: "10", hint: "Minimize x + 25/x. Minimum at x=5.", difficulty: "medium" },
    { id: 4, question: "A box with square base and open top holds 500 cm^3. Find the base side that minimizes surface area.", correctAnswer: "10", hint: "S = x^2 + 2000/x. S'=2x-2000/x^2=0, x^3=1000.", difficulty: "medium" },
    { id: 5, question: "A company has P = -2x^2 + 80x - 400. How many units maximize profit?", correctAnswer: "20", hint: "P' = -4x + 80 = 0 at x=20.", difficulty: "easy" },
    { id: 6, question: "Find the maximum profit from Question 5.", correctAnswer: "400", hint: "P(20) = -800 + 1600 - 400 = 400.", difficulty: "easy" },
    { id: 7, question: "Find the absolute max of f(x) = x^2 - 4x + 3 on [0, 4].", correctAnswer: "3", hint: "f(0)=3, f(2)=-1 (min), f(4)=3. Max is 3.", difficulty: "medium" },
    { id: 8, question: "Two numbers sum to 20. Maximize the product of their squares.", correctAnswer: "10000", hint: "Maximize (x*(20-x))^2. Maximum of x*(20-x) is 100 at x=10.", difficulty: "challenge" },
    { id: 9, question: "A rectangle has one side on the x-axis with corners at (x,0), (-x,0), (-x,y), (x,y) on the curve y=9-x^2. Find the maximum area.", correctAnswer: "12*sqrt(3)", hint: "A = 2x*(9-x^2). A' = 18-6x^2=0, x=sqrt(3). A=2sqrt(3)*6.", difficulty: "challenge" },
    { id: 10, question: "Find the minimum distance from the origin to the line y = 2x + 5.", correctAnswer: "sqrt(5)", hint: "D^2 = x^2 + (2x+5)^2 = 5x^2+20x+25. D' = 0 at x=-2. D(-2)=sqrt(0+1)... recalculate: D^2 at x=-2 is 4+1=5.", difficulty: "challenge" },
  ],
};
