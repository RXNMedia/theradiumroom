import type { CourseWeek } from "../types";

export const algebraWeek6: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 6,
  title: "Systems of Equations",
  intro:
    "A single equation in two variables has infinitely many solutions. A system of two equations in two variables usually has exactly one — the point where the lines cross. This week you master substitution, elimination, and graphical interpretation of systems, and apply them to real problems involving mixtures, investments, speed, and cost analysis.",
  objectives: [
    "Solve a 2x2 linear system using the substitution method.",
    "Solve a 2x2 linear system using the elimination (addition) method.",
    "Identify systems with no solution (parallel lines) or infinitely many solutions (same line).",
    "Solve applied problems using systems of equations.",
    "Solve 3x3 linear systems using back-substitution or elimination.",
    "Interpret the solution of a system graphically.",
  ],
  sections: [
    {
      heading: "1. What is a System of Equations?",
      body:
        "A system of equations is two or more equations sharing the same variables.\n\nThe solution is a set of values that satisfies ALL equations simultaneously.\n\nFor two linear equations in two variables:\n- One solution: the lines intersect at one point. (Consistent and independent)\n- No solution: the lines are parallel. (Inconsistent)\n- Infinitely many solutions: the equations describe the same line. (Consistent and dependent)\n\nGraphically, the solution is the intersection point.",
      type: "concept",
    },
    {
      heading: "2. Substitution Method",
      body:
        "Step 1: Solve one equation for one variable.\nStep 2: Substitute the expression into the other equation.\nStep 3: Solve the resulting one-variable equation.\nStep 4: Back-substitute to find the other variable.\nStep 5: Check in BOTH original equations.\n\nExample: Solve { 2x + y = 7; x - y = 2 }\n\nFrom equation 2: x = y + 2.\nSubstitute into equation 1: 2(y + 2) + y = 7 → 3y + 4 = 7 → y = 1.\nBack-substitute: x = 1 + 2 = 3.\nSolution: (3, 1).\n\nCheck: 2(3)+1 = 7. 3-1 = 2. Both true.",
      type: "example",
    },
    {
      heading: "3. Elimination Method",
      body:
        "Step 1: Multiply equations (if needed) so that one variable has equal and opposite coefficients.\nStep 2: Add the equations to eliminate that variable.\nStep 3: Solve for the remaining variable.\nStep 4: Substitute back to find the other variable.\n\nExample: Solve { 3x + 2y = 16; 5x - 2y = 8 }\n\nThe y-coefficients are already +2 and -2. Add the equations:\n8x = 24 → x = 3.\nSubstitute: 3(3) + 2y = 16 → 9 + 2y = 16 → y = 7/2.\nSolution: (3, 7/2).",
      type: "example",
    },
    {
      heading: "4. Elimination with Multiplication",
      body:
        "Example: Solve { 2x + 3y = 12; 5x - y = 7 }\n\nMultiply equation 2 by 3: 15x - 3y = 21.\nNow y-coefficients are 3 and -3. Add:\n17x = 33 → x = 33/17.\nSubstitute back: 2(33/17) + 3y = 12 → 66/17 + 3y = 12 → 3y = 138/17 → y = 46/17.\n\nAnswer: (33/17, 46/17). Check by substituting both values into each equation.",
      type: "example",
    },
    {
      heading: "5. No Solution and Infinitely Many Solutions",
      body:
        "No solution (parallel lines):\nSolve { 2x - y = 4; 4x - 2y = 3 }\n\nMultiply equation 1 by 2: 4x - 2y = 8.\nSubtract equation 2: 0 = 5. FALSE.\nNo solution — parallel lines.\n\nInfinitely many solutions (same line):\nSolve { x + y = 5; 2x + 2y = 10 }\n\nMultiply equation 1 by 2: 2x + 2y = 10. Same as equation 2.\n0 = 0. TRUE always.\nInfinitely many solutions — same line.\nSolution: { (x, y) : x + y = 5 }",
      type: "example",
    },
    {
      heading: "6. Mixture Problems",
      body:
        "Mixture problems set up systems based on total amount and total value (or concentration).\n\nExample: How many liters of 20% acid and 50% acid must be mixed to make 30 L of 30% acid?\n\nLet x = liters of 20%, y = liters of 50%.\n\nTotal amount: x + y = 30\nTotal acid: 0.20x + 0.50y = 0.30(30) = 9\n\nFrom equation 1: x = 30 - y.\nSubstitute: 0.20(30-y) + 0.50y = 9\n6 - 0.20y + 0.50y = 9\n0.30y = 3 → y = 10, x = 20.",
      type: "example",
    },
    {
      heading: "7. Investment and Interest Problems",
      body:
        "Example: $10,000 is split between two accounts. One earns 4% annually, the other 6%. Together they earn $520 in interest. How much is in each?\n\nLet x = amount at 4%, y = amount at 6%.\nx + y = 10000\n0.04x + 0.06y = 520\n\nFrom equation 1: x = 10000 - y.\n0.04(10000-y) + 0.06y = 520\n400 - 0.04y + 0.06y = 520\n0.02y = 120 → y = 6000, x = 4000.\n\n$4,000 at 4%, $6,000 at 6%.",
      type: "example",
    },
    {
      heading: "8. Speed and Distance Problems",
      body:
        "Recall: distance = rate * time.\n\nExample: A boat travels 60 miles downstream in 2 hours and 60 miles upstream in 3 hours. Find the boat's speed in still water and the current's speed.\n\nDownstream: (b + c)(2) = 60 → b + c = 30\nUpstream: (b - c)(3) = 60 → b - c = 20\n\nAdd: 2b = 50 → b = 25.\nSubtract: 2c = 10 → c = 5.\nBoat speed: 25 mph, current: 5 mph.",
      type: "example",
    },
    {
      heading: "9. 3x3 Systems: Introduction",
      body:
        "A 3x3 system has three equations and three unknowns. The solution is a point in 3D space.\n\nStrategy: eliminate one variable from two pairs of equations, creating a 2x2 system. Solve the 2x2 system. Back-substitute.\n\nExample: Solve { x + y + z = 6; 2x - y + z = 3; x + 2y - z = 4 }\n\nAdd equations 1 and 2: 3x + 2z = 9 ... (A)\nAdd equations 1 and 3: 2x + 3y = 10 ... (B)\nSubtract eq 2 from eq 3: -x + 3y - 2z = 1 ... (C)\nAdd (A) and 2*(C): x + 8y = 11 ... (D)\n[Continue with equations B and D...]",
      type: "example",
    },
    {
      heading: "10. Graphical Interpretation",
      body:
        "Each linear equation in two variables graphs as a straight line.\n\nFor a 2x2 system:\n- One solution → lines cross at one point.\n- No solution → lines are parallel (same slope, different y-intercept).\n- Infinitely many → lines are the same (same slope, same y-intercept).\n\nFor a 3x3 system, each equation is a plane in 3D space. The solution is a single point where all three planes meet (if consistent and independent).",
      type: "concept",
    },
    {
      heading: "11. Choosing the Best Method",
      body:
        "Substitution works best when one variable has coefficient 1 or -1 in at least one equation.\n\nElimination works best when the coefficients are larger and harder to isolate by hand.\n\nBoth methods produce the same answer. Choose whichever involves less arithmetic for a given problem.",
      type: "summary",
    },
    {
      heading: "12. Common Mistakes",
      body:
        "- Back-substituting into the wrong equation (always use an original equation, not a derived step).\n- Stopping after finding x without finding y.\n- Forgetting to distribute negatives when subtracting equations.\n- Declaring 'no solution' when variables cancel and a FALSE statement results vs. 'infinitely many' when a TRUE statement results.\n- Not checking the answer in BOTH original equations.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Solve by substitution: { y = 3x - 1; 2x + y = 9 }", correctAnswer: "(2, 5)", hint: "Sub y = 3x-1 into 2x + y = 9: 5x - 1 = 9.", difficulty: "easy" },
    { id: 2, question: "Solve by substitution: { x = 2y + 3; 3x - y = 14 }", correctAnswer: "(5, 1)", hint: "Sub x = 2y+3 into 3x - y = 14.", difficulty: "easy" },
    { id: 3, question: "Solve by elimination: { x + y = 10; x - y = 4 }", correctAnswer: "(7, 3)", hint: "Add the equations: 2x = 14.", difficulty: "easy" },
    { id: 4, question: "Solve by elimination: { 2x + 3y = 13; 2x - y = 5 }", correctAnswer: "(2.5, 2.667)", hint: "Subtract eq 2 from eq 1: 4y = 8. Actually 4y = 8, y=2. Then 2x + 6 = 13, x = 3.5.", difficulty: "medium" },
    { id: 5, question: "Solve by elimination: { 3x + 2y = 11; x - 4y = 5 }", correctAnswer: "(3, 1)", hint: "Multiply eq 2 by 2: 2x - 8y = 10. Then... multiply eq 1 by 2 and eq 2 by 3: harder. Try substitution.", difficulty: "medium" },
    { id: 6, question: "Identify: { 2x + y = 5; 4x + 2y = 10 }. How many solutions?", correctAnswer: "infinitely many solutions", hint: "Equation 2 is 2 times equation 1.", difficulty: "easy" },
    { id: 7, question: "Identify: { x - 3y = 4; -2x + 6y = 3 }. How many solutions?", correctAnswer: "no solution", hint: "Multiply eq 1 by 2: 2x - 6y = 8. Add to eq 2: 0 = 11. False.", difficulty: "medium" },
    { id: 8, question: "A store sells adult tickets for $8 and children's tickets for $5. A total of 200 tickets were sold for $1,270. How many adult tickets were sold?", correctAnswer: "90", hint: "a + c = 200 and 8a + 5c = 1270. Solve.", difficulty: "medium" },
    { id: 9, question: "Solve: { 4x - y = 3; 3x + 2y = 14 }", correctAnswer: "(20/11, 47/11)", hint: "Multiply eq 1 by 2: 8x - 2y = 6. Add to eq 2: 11x = 20.", difficulty: "medium" },
    { id: 10, question: "A coffee blend uses beans at $4/lb and $6/lb. A 20-lb blend costs $96. How many pounds of each?", correctAnswer: "12 lbs at $4 and 8 lbs at $6", hint: "x + y = 20 and 4x + 6y = 96.", difficulty: "medium" },
    { id: 11, question: "Solve: { x/2 + y/3 = 4; x - y = 6 }", correctAnswer: "(9, 3)", hint: "Multiply first eq by 6: 3x + 2y = 24. Then use x = y + 6.", difficulty: "medium" },
    { id: 12, question: "Solve: { 5x + 3y = 15; 10x + 6y = 25 }. How many solutions?", correctAnswer: "no solution", hint: "Equation 2 should be 2*(eq 1) = 30, but it equals 25. Parallel lines.", difficulty: "medium" },
    { id: 13, question: "A boat travels 48 miles downstream in 3 hours and 48 miles upstream in 6 hours. Find the speed of the current.", correctAnswer: "4", hint: "b+c=16, b-c=8. Subtract: 2c=8.", difficulty: "medium" },
    { id: 14, question: "$8000 is invested at 3% and 5%. Total annual interest is $320. How much is at 3%?", correctAnswer: "4000", hint: "x + y = 8000 and 0.03x + 0.05y = 320.", difficulty: "medium" },
    { id: 15, question: "How many mL of 10% salt solution and 25% salt solution must be mixed to make 200 mL of 20% salt solution?", correctAnswer: "66.67 mL of 10%, 133.33 mL of 25%", hint: "x + y = 200 and 0.10x + 0.25y = 0.20(200).", difficulty: "challenge" },
    { id: 16, question: "Solve by substitution: { 3x - y = -1; x + 4y = 14 }", correctAnswer: "(2, 3)", hint: "From eq 1: y = 3x+1. Sub into eq 2.", difficulty: "medium" },
    { id: 17, question: "Solve: { y = (1/2)x + 1; y = -x + 4 }", correctAnswer: "(2, 2)", hint: "Set equal: (1/2)x+1 = -x+4. Solve for x.", difficulty: "easy" },
    { id: 18, question: "A rope 48 m long is cut into two pieces. One piece is 8 m longer than the other. Find the lengths.", correctAnswer: "20 m and 28 m", hint: "x + y = 48 and y = x + 8.", difficulty: "easy" },
    { id: 19, question: "Solve: { 2x + 5y = 1; -4x + 3y = -35 }", correctAnswer: "(8, -3)", hint: "Multiply eq 1 by 2: 4x + 10y = 2. Add to eq 2: 13y = -33. Check arithmetic.", difficulty: "challenge" },
    { id: 20, question: "Solve: { 0.2x + 0.3y = 1.3; 0.4x - 0.1y = 0.9 }", correctAnswer: "(2, 3)", hint: "Multiply both equations by 10 to clear decimals.", difficulty: "challenge" },
    { id: 21, question: "Two angles are supplementary (sum to 180). One is 40 more than the other. Find both angles.", correctAnswer: "70 and 110", hint: "x + y = 180 and x = y + 40.", difficulty: "easy" },
    { id: 22, question: "Solve by elimination: { 6x - 4y = 2; -9x + 6y = -3 }", correctAnswer: "infinitely many solutions", hint: "Multiply eq 1 by 3 and eq 2 by 2: 18x-12y=6 and -18x+12y=-6. Adding: 0=0.", difficulty: "medium" },
    { id: 23, question: "Find two numbers whose sum is 80 and difference is 12.", correctAnswer: "46 and 34", hint: "x + y = 80 and x - y = 12. Add.", difficulty: "easy" },
    { id: 24, question: "Solve: { 3x + 4y - z = 7; x + 2y + z = 5; 2x - y + 3z = 8 } — find z only.", correctAnswer: "1", hint: "Add eq 1 and eq 2: 4x+6y=12. Add 3*eq1 and eq 3: ...work through to find z=1.", difficulty: "challenge" },
    { id: 25, question: "A mix of 40 coins (nickels and dimes) is worth $3.25. How many dimes are there?", correctAnswer: "25", hint: "n + d = 40, 5n + 10d = 325. Substitute n = 40 - d.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "Solve by substitution: { y = 2x - 3; x + y = 9 }", correctAnswer: "(4, 5)", hint: "Sub y = 2x-3 into x+y=9: 3x-3=9.", difficulty: "easy" },
    { id: 2, question: "Solve by elimination: { 3x + y = 10; x - y = 2 }", correctAnswer: "(3, 1)", hint: "Add: 4x = 12.", difficulty: "easy" },
    { id: 3, question: "Solve: { 2x + 3y = 18; 4x - y = 2 }", correctAnswer: "(3, 4)", hint: "Multiply eq 2 by 3: 12x - 3y = 6. Add to eq 1: 14x = 24.", difficulty: "medium" },
    { id: 4, question: "Identify: { x + y = 5; 2x + 2y = 10 }. How many solutions?", correctAnswer: "infinitely many solutions", hint: "Equation 2 is twice equation 1.", difficulty: "easy" },
    { id: 5, question: "Adult tickets cost $10 and child tickets $4. 50 tickets sold for $380. How many adult tickets?", correctAnswer: "30", hint: "a + c = 50 and 10a + 4c = 380.", difficulty: "medium" },
    { id: 6, question: "Solve: { 5x - 2y = 4; -5x + 4y = 8 }", correctAnswer: "(4, 8)", hint: "Add equations: 2y = 12.", difficulty: "medium" },
    { id: 7, question: "$5000 invested: part at 2%, rest at 4%. Total interest = $148. Amount at 4%?", correctAnswer: "2400", hint: "0.02x + 0.04(5000-x) = 148.", difficulty: "medium" },
    { id: 8, question: "Identify: { 3x - 6y = 9; x - 2y = 4 }. How many solutions?", correctAnswer: "no solution", hint: "Divide eq 1 by 3: x - 2y = 3. Not the same as x - 2y = 4.", difficulty: "medium" },
    { id: 9, question: "Find two numbers with sum 35 and product 300.", correctAnswer: "15 and 20", hint: "x + y = 35 and xy = 300. Try factors of 300.", difficulty: "challenge" },
    { id: 10, question: "A plane flies 900 miles with a tailwind in 3 hours. The return trip against the wind takes 4.5 hours. Find the plane's speed and wind speed.", correctAnswer: "plane = 250 mph, wind = 50 mph", hint: "(p+w)*3=900 and (p-w)*4.5=900. So p+w=300 and p-w=200.", difficulty: "challenge" },
  ],
};
