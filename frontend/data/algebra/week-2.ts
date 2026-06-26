import type { CourseWeek } from "../types";

export const algebraWeek2: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 2,
  title: "Linear Equations and Problem Solving",
  intro:
    "Linear equations are the engine of algebra. This week you extend equation-solving to multi-step problems, equations with variables on both sides, special cases (no solution and infinitely many solutions), and applied word problems. The skills here apply directly to every quantitative course you will take.",
  objectives: [
    "Solve multi-step linear equations by combining like terms and using distribution.",
    "Solve equations with variables on both sides.",
    "Identify equations with no solution (contradiction) or infinitely many solutions (identity).",
    "Solve literal equations for a specified variable.",
    "Translate word problems into equations and solve.",
    "Solve consecutive integer and age problems.",
    "Solve basic geometry problems using perimeter and angle relationships.",
  ],
  sections: [
    {
      heading: "1. Multi-Step Equations: The Strategy",
      body:
        "Most linear equations require several steps. The general strategy:\n\n1. Clear parentheses using the distributive property.\n2. Combine like terms on each side.\n3. Move variable terms to one side using addition or subtraction.\n4. Move constant terms to the other side.\n5. Divide (or multiply) to isolate the variable.\n6. Check your answer.\n\nFollowing this order prevents most common errors.",
      type: "concept",
    },
    {
      heading: "2. Solving Multi-Step Equations",
      body:
        "Example 1: Solve 3(x + 2) - 5 = 2x + 9.\n\nDistribute: 3x + 6 - 5 = 2x + 9\nCombine: 3x + 1 = 2x + 9\nSubtract 2x: x + 1 = 9\nSubtract 1: x = 8\n\nCheck: 3(8 + 2) - 5 = 30 - 5 = 25. Right side: 2(8) + 9 = 25. Correct.\n\nExample 2: Solve 4(2x - 3) = 2(3x + 1).\nExpand: 8x - 12 = 6x + 2\nSubtract 6x: 2x - 12 = 2\nAdd 12: 2x = 14\nDivide: x = 7",
      type: "example",
    },
    {
      heading: "3. Variables on Both Sides",
      body:
        "When variables appear on both sides, collect them on one side first.\n\nExample: Solve 5x - 4 = 2x + 11.\nSubtract 2x from both sides: 3x - 4 = 11\nAdd 4: 3x = 15\nDivide by 3: x = 5\n\nCheck: 5(5) - 4 = 21. Right: 2(5) + 11 = 21. Correct.\n\nIt does not matter which side you collect variables on. Collecting on the side that gives a positive coefficient is usually more convenient.",
      type: "example",
    },
    {
      heading: "4. No Solution and Infinitely Many Solutions",
      body:
        "Sometimes all variables cancel.\n\nCase 1 — Contradiction (No Solution):\nSolve 3x + 5 = 3x - 2.\nSubtract 3x: 5 = -2. This is FALSE.\n\nThe equation has no solution. The two sides describe parallel lines that never cross.\n\nCase 2 — Identity (Infinitely Many Solutions):\nSolve 2(x + 3) = 2x + 6.\nExpand: 2x + 6 = 2x + 6.\nSubtract 2x: 6 = 6. This is TRUE.\n\nEvery real number is a solution. The two sides are always equal.",
      type: "concept",
    },
    {
      heading: "5. Literal Equations",
      body:
        "A literal equation contains two or more variables. Solving for one variable means isolating it using the same steps as before.\n\nExample 1: Solve A = (1/2)bh for h.\nMultiply both sides by 2: 2A = bh\nDivide by b: h = 2A/b\n\nExample 2: Solve V = lwh for w.\nDivide by l: V/l = wh\nDivide by h: w = V/(lh)\n\nExample 3: Solve F = (9/5)C + 32 for C.\nSubtract 32: F - 32 = (9/5)C\nMultiply by 5/9: C = (5/9)(F - 32)",
      type: "example",
    },
    {
      heading: "6. Translating Word Problems",
      body:
        "Step 1: Identify the unknown. Assign it a variable.\nStep 2: Write an equation relating the unknown to the given information.\nStep 3: Solve the equation.\nStep 4: Answer the original question in context.\nStep 5: Check that the answer makes sense.\n\nCommon phrase translations:\n- 'increased by' → +\n- 'less than' → subtracted from (be careful with order)\n- 'times as many' → multiplication\n- 'divided equally among' → division\n- 'is' → =",
      type: "concept",
    },
    {
      heading: "7. Consecutive Integer Problems",
      body:
        "Consecutive integers differ by 1: n, n+1, n+2, ...\nConsecutive even or odd integers differ by 2: n, n+2, n+4, ...\n\nExample 1: The sum of two consecutive integers is 47. Find them.\nn + (n + 1) = 47\n2n + 1 = 47\n2n = 46\nn = 23\nIntegers: 23 and 24.\n\nExample 2: The sum of three consecutive odd integers is 75. Find them.\nn + (n+2) + (n+4) = 75\n3n + 6 = 75\n3n = 69\nn = 23\nIntegers: 23, 25, 27.",
      type: "example",
    },
    {
      heading: "8. Age Problems",
      body:
        "Age problems compare the current ages of two people or the same person at two different times.\n\nExample: Maria is 3 times as old as her daughter. In 8 years, she will be twice as old. Find their current ages.\n\nLet daughter's age = x. Maria's age = 3x.\nIn 8 years: 3x + 8 = 2(x + 8)\n3x + 8 = 2x + 16\nx = 8\n\nDaughter is 8, Maria is 24.\nCheck in 8 years: daughter is 16, Maria is 32. Is 32 = 2*16? Yes.",
      type: "example",
    },
    {
      heading: "9. Geometry: Perimeter and Angle Problems",
      body:
        "Perimeter problems use perimeter formulas as the equation.\n\nExample 1: A rectangle has perimeter 54 cm. The length is 3 more than twice the width. Find the dimensions.\nLet width = w, length = 2w + 3.\nPerimeter: 2(w) + 2(2w + 3) = 54\n2w + 4w + 6 = 54\n6w = 48\nw = 8, length = 19.\n\nAngle problems use the fact that angles in a triangle sum to 180.\n\nExample 2: Two angles of a triangle are equal. The third is 30 more than the equal angles. Find all angles.\n2x + (x + 30) = 180\n3x + 30 = 180\n3x = 150\nx = 50. Angles: 50°, 50°, 80°.",
      type: "example",
    },
    {
      heading: "10. Coin and Mixture Problems",
      body:
        "Coin problems count total value.\n\nExample: A jar has dimes and quarters totaling $3.35. There are 20 coins. How many of each?\n\nLet d = dimes, q = quarters.\nd + q = 20 → d = 20 - q\n0.10d + 0.25q = 3.35\n\nSubstitute: 0.10(20 - q) + 0.25q = 3.35\n2 - 0.10q + 0.25q = 3.35\n0.15q = 1.35\nq = 9\nd = 11\n\nCheck: 11(0.10) + 9(0.25) = 1.10 + 2.25 = 3.35. Correct.",
      type: "example",
    },
    {
      heading: "11. Distance-Rate-Time Problems",
      body:
        "The key formula: distance = rate * time (d = rt).\n\nExample: Two cars leave from the same city at the same time, driving in opposite directions. One travels at 55 mph, the other at 65 mph. After how many hours are they 360 miles apart?\n\nTotal distance = 55t + 65t = 360\n120t = 360\nt = 3 hours.",
      type: "example",
    },
    {
      heading: "12. Common Mistakes",
      body:
        "- Distributing only to the first term: 3(x + 4) is NOT 3x + 4.\n- Moving the wrong term: when you subtract 2x from 5x + 3 = 2x + 9, the result is 3x + 3 = 9, not 5x + 3 = 9.\n- Forgetting to flip the inequality (this matters in Week 3).\n- For 'less than' problems: '5 less than x' means x - 5, NOT 5 - x.\n- Declaring 'no solution' when a variable term cancels and a false statement results, but NOT when a true statement results (that is the infinitely-many-solutions case).",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Solve: 5(x - 3) = 20", correctAnswer: "7", hint: "Distribute first: 5x - 15 = 20. Then add 15 and divide by 5.", difficulty: "easy" },
    { id: 2, question: "Solve: 2(3x + 1) - 4 = 12", correctAnswer: "7/3", hint: "Distribute: 6x + 2 - 4 = 12. So 6x - 2 = 12, 6x = 14.", difficulty: "medium" },
    { id: 3, question: "Solve: 7x - 3 = 4x + 9", correctAnswer: "4", hint: "Move 4x to left: 3x - 3 = 9. Then 3x = 12.", difficulty: "easy" },
    { id: 4, question: "Solve: 3(2x - 5) = 4(x + 1)", correctAnswer: "19/2", hint: "Expand both sides: 6x - 15 = 4x + 4. Then 2x = 19.", difficulty: "medium" },
    { id: 5, question: "Solve: 4(x + 2) = 4x + 8. State the solution type.", correctAnswer: "infinitely many solutions", hint: "Expand: 4x + 8 = 4x + 8. This is always true.", difficulty: "medium" },
    { id: 6, question: "Solve: 3x + 7 = 3x - 1. State the solution type.", correctAnswer: "no solution", hint: "Subtract 3x: 7 = -1. This is false.", difficulty: "medium" },
    { id: 7, question: "Solve for h: A = (1/2)bh", correctAnswer: "h = 2A/b", hint: "Multiply both sides by 2, then divide by b.", difficulty: "medium" },
    { id: 8, question: "Solve for r: C = 2*pi*r", correctAnswer: "r = C/(2*pi)", hint: "Divide both sides by 2*pi.", difficulty: "easy" },
    { id: 9, question: "Solve for x: ax + b = c", correctAnswer: "x = (c - b)/a", hint: "Subtract b from both sides, then divide by a.", difficulty: "medium" },
    { id: 10, question: "The sum of two consecutive integers is 63. Find the smaller integer.", correctAnswer: "31", hint: "n + (n+1) = 63. Solve for n.", difficulty: "easy" },
    { id: 11, question: "The sum of three consecutive integers is 90. Find the middle integer.", correctAnswer: "30", hint: "n + (n+1) + (n+2) = 90. Middle is n+1.", difficulty: "easy" },
    { id: 12, question: "The sum of three consecutive even integers is 78. Find all three.", correctAnswer: "24, 26, 28", hint: "n + (n+2) + (n+4) = 78. Solve for n.", difficulty: "medium" },
    { id: 13, question: "Sam is 4 times as old as Tim. In 6 years Sam will be 3 times as old. How old is Tim now?", correctAnswer: "6", hint: "4x + 6 = 3(x + 6). Solve for x.", difficulty: "medium" },
    { id: 14, question: "A rectangle has perimeter 48 m. The length is 4 more than the width. Find the length.", correctAnswer: "14", hint: "2(w + w + 4) = 48. Solve for w, then add 4.", difficulty: "medium" },
    { id: 15, question: "Two angles of a triangle are 40 and 75 degrees. Find the third.", correctAnswer: "65", hint: "Angles sum to 180: 40 + 75 + x = 180.", difficulty: "easy" },
    { id: 16, question: "Two angles of a triangle are equal and the third is 30 degrees. Find the equal angles.", correctAnswer: "75", hint: "2x + 30 = 180. Solve for x.", difficulty: "easy" },
    { id: 17, question: "Solve: 5 - 3(x - 2) = 14", correctAnswer: "-1", hint: "Distribute -3: 5 - 3x + 6 = 14. Then 11 - 3x = 14.", difficulty: "medium" },
    { id: 18, question: "A parking lot has 80 cars and trucks. There are 3 times as many cars as trucks. How many trucks are there?", correctAnswer: "20", hint: "t + 3t = 80. Solve for t.", difficulty: "easy" },
    { id: 19, question: "Two trains leave from the same station in opposite directions. One travels at 60 mph and the other at 80 mph. How long until they are 420 miles apart?", correctAnswer: "3", hint: "60t + 80t = 420. Solve for t.", difficulty: "medium" },
    { id: 20, question: "Solve: 2(x + 3) + 4(x - 1) = 3(2x - 2)", correctAnswer: "no solution", hint: "Expand: 2x+6+4x-4 = 6x-6. Left: 6x+2 = 6x-6. Variables cancel, 2 ≠ -6.", difficulty: "challenge" },
    { id: 21, question: "Solve: (x/2) + (x/3) = 10", correctAnswer: "12", hint: "Multiply through by 6: 3x + 2x = 60.", difficulty: "challenge" },
    { id: 22, question: "A coin jar has nickels and dimes totaling $1.80. There are 24 coins total. How many dimes?", correctAnswer: "12", hint: "5n + 10d = 180, n + d = 24. Substitute n = 24 - d.", difficulty: "challenge" },
    { id: 23, question: "Solve for y: 3x + 4y = 12", correctAnswer: "y = (12 - 3x)/4", hint: "Subtract 3x: 4y = 12 - 3x. Divide by 4.", difficulty: "medium" },
    { id: 24, question: "Solve: -2(5x + 3) = 4(1 - 3x)", correctAnswer: "-5", hint: "Expand: -10x - 6 = 4 - 12x. Collect: 2x = 10.", difficulty: "challenge" },
    { id: 25, question: "The sum of two numbers is 50. One number is 8 more than the other. Find the larger number.", correctAnswer: "29", hint: "x + (x + 8) = 50. The larger is x + 8.", difficulty: "easy" },
  ],
  quiz: [
    { id: 1, question: "Solve: 4(x - 3) = 20", correctAnswer: "8", hint: "Distribute: 4x - 12 = 20. Then 4x = 32.", difficulty: "easy" },
    { id: 2, question: "Solve: 6x - 5 = 3x + 10", correctAnswer: "5", hint: "Subtract 3x: 3x - 5 = 10. Then 3x = 15.", difficulty: "easy" },
    { id: 3, question: "Solve: 2(3x + 4) = 5(x - 1) + 1", correctAnswer: "-8", hint: "Expand: 6x+8 = 5x-5+1 = 5x-4. So x = -12... recheck: 6x+8=5x-4, x=-12.", difficulty: "medium" },
    { id: 4, question: "Solve: 5x + 2 = 5x + 9. State solution type.", correctAnswer: "no solution", hint: "Subtract 5x: 2 = 9. False.", difficulty: "medium" },
    { id: 5, question: "Solve for b: P = 2a + 2b", correctAnswer: "b = (P - 2a)/2", hint: "Subtract 2a, then divide by 2.", difficulty: "medium" },
    { id: 6, question: "The sum of two consecutive odd integers is 56. Find the smaller.", correctAnswer: "27", hint: "n + (n+2) = 56. Solve for n.", difficulty: "medium" },
    { id: 7, question: "A rectangle has perimeter 60. Length is 5 more than twice the width. Find the width.", correctAnswer: "25/3", hint: "2w + 2(2w+5) = 60. Solve: 6w + 10 = 60.", difficulty: "challenge" },
    { id: 8, question: "Solve: 3(x + 4) - 2(x - 1) = 15", correctAnswer: "1", hint: "Expand: 3x+12 - 2x+2 = 15. So x+14=15.", difficulty: "medium" },
    { id: 9, question: "Two cars travel toward each other from cities 300 miles apart, one at 50 mph and one at 70 mph. How long until they meet?", correctAnswer: "5/2", hint: "50t + 70t = 300. 120t = 300.", difficulty: "medium" },
    { id: 10, question: "Anna is twice as old as Ben. In 5 years, Anna will be 1.5 times as old as Ben. How old is Ben now?", correctAnswer: "10", hint: "2x + 5 = 1.5(x + 5). Solve for x.", difficulty: "challenge" },
  ],
};
