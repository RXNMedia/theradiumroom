import type { CourseWeek } from "../types";

export const precalculusWeek6: CourseWeek = {
  courseSlug: "precalculus",
  courseName: "Pre-Calculus",
  week: 6,
  title: "Systems of Equations and Matrices",
  intro:
    "Systems of equations appear whenever two or more constraints must be satisfied simultaneously — pricing models, mixture problems, network flows, and equilibrium in physics all reduce to systems. This week you solve 2x2 and 3x3 systems by substitution, elimination, and matrix row reduction, building the algebraic fluency that calculus and linear algebra will extend.",
  objectives: [
    "Solve 2x2 linear systems by substitution.",
    "Solve 2x2 linear systems by elimination (addition method).",
    "Identify inconsistent systems (no solution) and dependent systems (infinite solutions).",
    "Set up and solve applied problems using linear systems.",
    "Represent a linear system as an augmented matrix.",
    "Use elementary row operations to put a matrix in row echelon form.",
    "Solve 3x3 linear systems using Gaussian elimination.",
    "Solve 2x2 nonlinear systems algebraically.",
  ],
  sections: [
    {
      heading: "1. What Is a System of Equations?",
      body:
        "A system of equations is a set of two or more equations that share the same variables. A solution is a set of values that satisfies ALL equations simultaneously.\n\nFor two linear equations in x and y, the solution is the intersection point of their lines:\n- One intersection: one solution (consistent independent).\n- Parallel lines: no solution (inconsistent).\n- Same line: infinite solutions (consistent dependent).",
      type: "concept",
    },
    {
      heading: "2. Solving by Substitution",
      body:
        "Solve one equation for one variable, then substitute into the other.\n\nExample: Solve the system: 2x + y = 7 and x - y = 2.\nFrom equation 2: x = y + 2.\nSubstitute into equation 1: 2(y + 2) + y = 7. 2y + 4 + y = 7. 3y = 3. y = 1.\nBack-substitute: x = 1 + 2 = 3.\nSolution: (3, 1). Check: 2(3)+1=7 ✓ and 3-1=2 ✓.",
      type: "example",
    },
    {
      heading: "3. Solving by Elimination",
      body:
        "Add (or subtract) equations to eliminate one variable.\n\nExample 1: Solve 3x + 2y = 8 and x - 2y = 0.\nAdd the equations: 4x = 8. x = 2.\nSubstitute: 2 - 2y = 0. y = 1. Solution: (2, 1).\n\nExample 2: Solve 2x + 3y = 5 and 4x - y = 3.\nMultiply first eq by 2: 4x + 6y = 10.\nSubtract second: (4x+6y) - (4x-y) = 10-3. 7y = 7. y = 1.\nThen: 2x + 3 = 5. x = 1. Solution: (1, 1).",
      type: "example",
    },
    {
      heading: "4. Inconsistent and Dependent Systems",
      body:
        "Inconsistent (no solution): you arrive at a FALSE statement like 0 = 5.\n\nExample: Solve x + y = 3 and x + y = 7.\nSubtract: 0 = -4. No solution. The lines are parallel.\n\nDependent (infinite solutions): you arrive at a TRUE statement like 0 = 0.\n\nExample: Solve 2x - y = 4 and 6x - 3y = 12.\nDivide second by 3: 2x - y = 4 (identical). 0 = 0. Infinite solutions.\nGeneral solution: y = 2x - 4, for any x.",
      type: "example",
    },
    {
      heading: "5. Applied Systems: Mixture and Rate Problems",
      body:
        "Example 1 (Mixture): A chemist mixes a 20% acid solution with a 50% acid solution to get 90 mL of 30% acid. How many mL of each?\nLet x = mL of 20%, y = mL of 50%.\nx + y = 90 and 0.20x + 0.50y = 0.30(90) = 27.\nFrom eq 1: y = 90 - x. Substitute: 0.20x + 0.50(90-x) = 27.\n0.20x + 45 - 0.50x = 27. -0.30x = -18. x = 60. y = 30.\n60 mL of 20% and 30 mL of 50%.\n\nExample 2 (Rate): A boat travels 24 miles upstream in 4 hours and 24 miles downstream in 2 hours. Find the boat speed and current speed.\nUpstream: b - c = 6. Downstream: b + c = 12.\nAdd: 2b = 18. b = 9. c = 3.",
      type: "example",
    },
    {
      heading: "6. Augmented Matrices",
      body:
        "A system of equations can be written as an augmented matrix [A|b].\n\nFor the system: 2x + y = 5 and x - 3y = 7:\n[ 2   1 | 5 ]\n[ 1  -3 | 7 ]\n\nEach row represents one equation. Each column (before the bar) represents one variable's coefficients. The column after the bar is the right-hand side.\n\nRow operations that preserve solutions:\n1. Swap two rows.\n2. Multiply a row by a nonzero constant.\n3. Add a multiple of one row to another.",
      type: "concept",
    },
    {
      heading: "7. Gaussian Elimination",
      body:
        "Use row operations to get the matrix to row echelon form (upper triangular with leading 1s), then back-substitute.\n\nExample: Solve x + y + z = 6, 2x - y + z = 3, x + 2y - z = 2.\n\nAugmented matrix:\n[ 1  1  1 | 6 ]\n[ 2 -1  1 | 3 ]\n[ 1  2 -1 | 2 ]\n\nR2 = R2 - 2*R1: [0, -3, -1 | -9]\nR3 = R3 - R1:   [0,  1, -2 | -4]\n\nSwap R2 and R3:\n[0,  1, -2 | -4]\n[0, -3, -1 | -9]\n\nR3 = R3 + 3*R2: [0, 0, -7 | -21]. So z = 3.\nBack-sub: y - 6 = -4, y = 2. x + 2 + 3 = 6, x = 1.\nSolution: (1, 2, 3).",
      type: "example",
    },
    {
      heading: "8. Nonlinear Systems",
      body:
        "A system where at least one equation is nonlinear. Solve by substitution.\n\nExample 1: Solve x^2 + y^2 = 25 and y = x + 1.\nSubstitute: x^2 + (x+1)^2 = 25. x^2 + x^2 + 2x + 1 = 25.\n2x^2 + 2x - 24 = 0. x^2 + x - 12 = 0. (x+4)(x-3) = 0.\nx = -4, y = -3 and x = 3, y = 4.\n\nExample 2: Solve y = x^2 and y = x + 2.\nx^2 = x + 2. x^2 - x - 2 = 0. (x-2)(x+1) = 0.\nx = 2, y = 4 and x = -1, y = 1.",
      type: "example",
    },
    {
      heading: "9. Interpreting Solutions Graphically",
      body:
        "Each solution to a nonlinear system corresponds to an intersection point of the graphs.\n\nFor y = x^2 and y = x + 2:\n- One solution at (2, 4): the parabola and line intersect at (2, 4).\n- Another at (-1, 1).\n\nFor a circle and a line, you can have 0, 1, or 2 solutions (no intersection, tangent, or two crossing points).\n\nThis geometric intuition matters in calculus when finding where two curves intersect (computing areas between curves).",
      type: "concept",
    },
    {
      heading: "10. Common Mistakes",
      body:
        "- Substituting incorrectly: if you solved for x, substitute into the other equation (not the same one).\n- Losing negative signs during elimination when subtracting rows.\n- Declaring 'no solution' when you get 0 = 0 (that's infinite solutions, not no solution).\n- In nonlinear systems, discarding a valid negative solution because it 'seems wrong.'\n- Not checking solutions in all original equations.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Solve by substitution: x + y = 10 and y = 2x + 1.", correctAnswer: "x = 3, y = 7", hint: "Substitute y = 2x+1 into x+y=10.", difficulty: "easy" },
    { id: 2, question: "Solve by substitution: 3x - y = 5 and y = x - 1.", correctAnswer: "x = 2, y = 1", hint: "Sub y=x-1 into 3x-y=5.", difficulty: "easy" },
    { id: 3, question: "Solve by elimination: x + y = 8 and x - y = 2.", correctAnswer: "x = 5, y = 3", hint: "Add the equations: 2x=10.", difficulty: "easy" },
    { id: 4, question: "Solve by elimination: 2x + 3y = 12 and x - y = 1.", correctAnswer: "x = 3, y = 2", hint: "Multiply second eq by 3: 3x-3y=3. Add: 5x=15.", difficulty: "medium" },
    { id: 5, question: "Identify: is the system x + y = 4 and 2x + 2y = 9 consistent or inconsistent?", correctAnswer: "inconsistent (no solution)", hint: "Multiply first eq by 2: 2x+2y=8, but second says 9. Contradiction.", difficulty: "easy" },
    { id: 6, question: "Identify: is the system 3x - y = 5 and 6x - 2y = 10 independent or dependent?", correctAnswer: "dependent (infinite solutions)", hint: "Second equation is 2 times the first. Same line.", difficulty: "easy" },
    { id: 7, question: "Write the augmented matrix for: 2x + y = 7 and 3x - 2y = 1.", correctAnswer: "[[2, 1, 7], [3, -2, 1]]", hint: "Coefficients of x, y, and the right-hand side.", difficulty: "easy" },
    { id: 8, question: "Solve using matrices: x + 2y = 5 and 2x - y = 0.", correctAnswer: "x = 1, y = 2", hint: "R2 = R2 - 2*R1 eliminates x in row 2.", difficulty: "medium" },
    { id: 9, question: "A mix of $3 and $5 items totaling 20 items costs $76. How many of each?", correctAnswer: "12 items at $3 and 8 items at $5", hint: "x+y=20 and 3x+5y=76. Substitute.", difficulty: "medium" },
    { id: 10, question: "Two numbers sum to 50 and their difference is 18. Find them.", correctAnswer: "34 and 16", hint: "x+y=50, x-y=18. Add: 2x=68.", difficulty: "easy" },
    { id: 11, question: "A plane travels 600 miles with the wind in 2 hours and 600 miles against it in 3 hours. Find the plane speed and wind speed.", correctAnswer: "plane: 250 mph, wind: 50 mph", hint: "p+w=300, p-w=200. Add: 2p=500.", difficulty: "medium" },
    { id: 12, question: "Solve the nonlinear system: y = x^2 and y = 4.", correctAnswer: "x = 2, y = 4 and x = -2, y = 4", hint: "x^2 = 4. x = ±2.", difficulty: "easy" },
    { id: 13, question: "Solve: y = x^2 - 1 and y = 2x + 2.", correctAnswer: "x = 3, y = 8 and x = -1, y = 0", hint: "x^2-1=2x+2. x^2-2x-3=0. (x-3)(x+1)=0.", difficulty: "medium" },
    { id: 14, question: "Solve: x^2 + y^2 = 10 and x + y = 4.", correctAnswer: "x=3, y=1 and x=1, y=3", hint: "From line: y=4-x. Sub into circle.", difficulty: "medium" },
    { id: 15, question: "Solve the 3x3 system using back-substitution: z=2, y+z=5, x+y+z=9.", correctAnswer: "x=4, y=3, z=2", hint: "Work backwards: y=5-2=3, x=9-3-2.", difficulty: "medium" },
    { id: 16, question: "Set up (do not solve) a 3x3 system for: John is twice as old as Mary, their ages sum to 45, and John is 5 older than twice Sam's age.", correctAnswer: "j = 2m; j + m = 45; j = 2s + 5", hint: "Translate each sentence into an equation.", difficulty: "medium" },
    { id: 17, question: "How many solutions does the system x^2 + y^2 = 4 and x^2 + y^2 = 9 have?", correctAnswer: "no solution", hint: "Two different circles with the same center. They never intersect.", difficulty: "medium" },
    { id: 18, question: "Solve: x - y = 3 and x*y = 4.", correctAnswer: "x = 4, y = 1 and x = -1, y = -4", hint: "x=y+3. Sub: (y+3)y=4. y^2+3y-4=0. (y+4)(y-1)=0.", difficulty: "challenge" },
    { id: 19, question: "A fruit stand mixes apples ($1.20 each) and oranges ($0.80 each). 30 pieces total cost $30. How many of each?", correctAnswer: "15 apples and 15 oranges", hint: "a+o=30 and 1.20a+0.80o=30. Multiply first by 0.80: 0.80a+0.80o=24. Subtract: 0.40a=6.", difficulty: "medium" },
    { id: 20, question: "Perform one row operation on this matrix: R2 = R2 - 2*R1 for [[1,3,5],[2,1,4]].", correctAnswer: "[[1,3,5],[0,-5,-6]]", hint: "Subtract 2 times every entry of R1 from R2.", difficulty: "medium" },
    { id: 21, question: "Solve: y = e^x and y = e^(-x) + 1. How many intersections does this system have?", correctAnswer: "one solution", hint: "Set equal: e^x = e^(-x)+1. Let u=e^x: u = 1/u + 1. u^2-u-1=0. Positive root: u=(1+sqrt(5))/2.", difficulty: "challenge" },
    { id: 22, question: "Solve by elimination: 5x - 3y = 11 and 3x + 2y = 7.", correctAnswer: "x = 43/19, y = 2/19", hint: "Multiply eq1 by 2 and eq2 by 3: 10x-6y=22 and 9x+6y=21. Add: 19x=43, x=43/19. Back-sub to find y=2/19.", difficulty: "challenge" },
    { id: 23, question: "Solve: x + y = 0 and x^2 - y = 2.", correctAnswer: "x=1, y=-1 and x=-2, y=2", hint: "y=-x. Sub: x^2+x-2=0. (x+2)(x-1)=0.", difficulty: "medium" },
    { id: 24, question: "Find where y = x + 1 and y = x^2 - 1 intersect.", correctAnswer: "x = -1, y = 0 and x = 2, y = 3", hint: "x+1=x^2-1. x^2-x-2=0. (x-2)(x+1)=0.", difficulty: "medium" },
    { id: 25, question: "A 3x3 system gives the augmented matrix [[1,0,0,3],[0,1,0,-1],[0,0,1,5]]. Write the solution.", correctAnswer: "x=3, y=-1, z=5", hint: "Reduced row echelon form: each row gives one variable.", difficulty: "easy" },
  ],
  quiz: [
    { id: 1, question: "Solve by substitution: y = 3x - 1 and 2x + y = 9.", correctAnswer: "x=2, y=5", hint: "2x + (3x-1) = 9. 5x=10.", difficulty: "easy" },
    { id: 2, question: "Solve by elimination: 3x + y = 7 and x - y = 1.", correctAnswer: "x=2, y=1", hint: "Add: 4x=8.", difficulty: "easy" },
    { id: 3, question: "Identify: 2x - y = 4 and 4x - 2y = 9. Consistent or inconsistent?", correctAnswer: "inconsistent", hint: "Divide second by 2: 2x-y=4.5. Contradicts first.", difficulty: "easy" },
    { id: 4, question: "Write the augmented matrix for: 3x - y + 2z = 5 and x + 2y - z = 3 and 2x - y + z = 1.", correctAnswer: "[[3,-1,2,5],[1,2,-1,3],[2,-1,1,1]]", hint: "Each row = one equation. Columns = x, y, z coefficients, then RHS.", difficulty: "medium" },
    { id: 5, question: "Solve: y = x^2 - 4 and y = -x + 2.", correctAnswer: "x=2,y=0 and x=-3,y=5", hint: "Set equal: x^2-4=-x+2. x^2+x-6=0. (x-2)(x+3)=0. x=2: y=0. x=-3: y=5.", difficulty: "medium" },
    { id: 6, question: "A system yields the equation 0 = 0 during elimination. What does this mean?", correctAnswer: "infinite solutions (dependent system)", hint: "0=0 is always true — the equations are the same line.", difficulty: "easy" },
    { id: 7, question: "Two numbers sum to 40. One is 4 more than three times the other. Find both numbers.", correctAnswer: "31 and 9", hint: "x+y=40 and x=3y+4. Sub: 4y+4=40. y=9.", difficulty: "medium" },
    { id: 8, question: "Solve: x^2 + y^2 = 5 and y = 2x.", correctAnswer: "x=1, y=2 and x=-1, y=-2", hint: "x^2+(2x)^2=5. 5x^2=5. x=±1.", difficulty: "medium" },
    { id: 9, question: "Solve by Gaussian elimination: x+y=3 and 2x-y=0.", correctAnswer: "x=1, y=2", hint: "R2=R2-2*R1: [0,-3,-6]. y=2, x=1.", difficulty: "medium" },
    { id: 10, question: "A mixture of 40% and 80% alcohol makes 100 mL of 60% alcohol. How many mL of each?", correctAnswer: "50 mL of each", hint: "x+y=100 and 0.4x+0.8y=60. Multiply first by 0.4: 0.4x+0.4y=40. Subtract: 0.4y=20. y=50.", difficulty: "medium" },
  ],
};
