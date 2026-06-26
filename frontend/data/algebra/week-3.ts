import type { CourseWeek } from "../types";

export const algebraWeek3: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 3,
  title: "Inequalities",
  intro:
    "An inequality describes a range of values rather than a single answer. This week you learn to solve, graph, and express the solution sets of linear inequalities, compound inequalities, and absolute value inequalities. Interval notation is introduced here and used throughout the rest of the course.",
  objectives: [
    "Solve linear inequalities in one variable and graph solutions on a number line.",
    "Express inequality solutions using interval notation.",
    "Understand why the inequality sign flips when multiplying or dividing by a negative.",
    "Solve compound inequalities joined by 'and' (intersection) and 'or' (union).",
    "Solve absolute value equations.",
    "Solve absolute value inequalities of the form |ax + b| < c and |ax + b| > c.",
    "Translate word problems into inequalities and solve.",
  ],
  sections: [
    {
      heading: "1. Inequalities vs. Equations",
      body:
        "An equation has exactly one solution (usually). An inequality has infinitely many solutions — a whole interval of values.\n\n3x = 12 has one solution: x = 4.\n3x < 12 has infinitely many solutions: all x less than 4.\n\nThe solution to an inequality is a set of numbers, not a single number. We express this set as a graph on a number line or in interval notation.",
      type: "concept",
    },
    {
      heading: "2. Solving Linear Inequalities",
      body:
        "Solve inequalities exactly like equations, with ONE critical rule:\n\nWhen you multiply or divide both sides by a NEGATIVE number, the inequality symbol flips direction.\n\nExample 1: Solve 3x + 4 > 13.\nSubtract 4: 3x > 9.\nDivide by 3 (positive): x > 3.\n\nExample 2: Solve -2x + 5 < 11.\nSubtract 5: -2x < 6.\nDivide by -2 (FLIP the sign): x > -3.\n\nGraph: open circle at -3, arrow pointing right.",
      type: "example",
    },
    {
      heading: "3. Number Line Graphs and Interval Notation",
      body:
        "Number line conventions:\n- Open circle (or parenthesis) at an endpoint means the value is NOT included (strict inequality: < or >).\n- Closed circle (or bracket) means the value IS included (non-strict: <= or >=).\n\nInterval notation:\n- x > 3: (3, infinity)\n- x >= 3: [3, infinity)\n- x < -1: (-infinity, -1)\n- x <= 5: (-infinity, 5]\n- -2 < x <= 4: (-2, 4]\n\nAlways write smaller number on the left. Infinity always uses a parenthesis, never a bracket.",
      type: "concept",
    },
    {
      heading: "4. Compound Inequalities: AND (Intersection)",
      body:
        "An 'and' compound inequality requires BOTH conditions to be satisfied.\n\nThe solution is the INTERSECTION of both solution sets.\n\nExample: Solve -1 < 2x + 3 < 11.\n\nSubtract 3 from all parts: -4 < 2x < 8.\nDivide all parts by 2: -2 < x < 4.\n\nInterval notation: (-2, 4).\n\nYou can also solve each part separately and find what they share.",
      type: "example",
    },
    {
      heading: "5. Compound Inequalities: OR (Union)",
      body:
        "An 'or' compound inequality requires AT LEAST ONE condition to be satisfied.\n\nThe solution is the UNION of both solution sets.\n\nExample: Solve 2x - 1 < 5 OR 3x + 2 > 14.\n\nLeft part: 2x < 6 → x < 3.\nRight part: 3x > 12 → x > 4.\n\nSolution: x < 3 OR x > 4.\nInterval notation: (-infinity, 3) U (4, infinity).\n\nThese are two separate rays. They do not overlap.",
      type: "example",
    },
    {
      heading: "6. Absolute Value Equations",
      body:
        "The absolute value |x| measures the distance from x to 0. Distance is never negative.\n\n|x| = 5 means x = 5 or x = -5.\n\nGeneral rule: |expression| = c (where c > 0) splits into two equations:\nexpression = c   OR   expression = -c\n\nExample: Solve |2x - 3| = 7.\nCase 1: 2x - 3 = 7 → 2x = 10 → x = 5.\nCase 2: 2x - 3 = -7 → 2x = -4 → x = -2.\n\nCheck: |2(5)-3| = |7| = 7. |2(-2)-3| = |-7| = 7. Both correct.",
      type: "example",
    },
    {
      heading: "7. Absolute Value: Less Than",
      body:
        "Think of |x| < 5 as: distance from 0 is less than 5.\nSolution: -5 < x < 5 (an AND compound inequality).\n\nGeneral rule: |expression| < c becomes -c < expression < c.\n\nExample: Solve |3x - 1| < 8.\n-8 < 3x - 1 < 8\nAdd 1: -7 < 3x < 9\nDivide by 3: -7/3 < x < 3\n\nInterval notation: (-7/3, 3).",
      type: "example",
    },
    {
      heading: "8. Absolute Value: Greater Than",
      body:
        "Think of |x| > 5 as: distance from 0 is greater than 5.\nSolution: x < -5 OR x > 5 (an OR compound inequality).\n\nGeneral rule: |expression| > c becomes expression < -c OR expression > c.\n\nExample: Solve |2x + 1| > 5.\nCase 1: 2x + 1 < -5 → 2x < -6 → x < -3.\nCase 2: 2x + 1 > 5 → 2x > 4 → x > 2.\n\nInterval notation: (-infinity, -3) U (2, infinity).",
      type: "example",
    },
    {
      heading: "9. Special Absolute Value Cases",
      body:
        "If |expression| = 0: the expression equals 0. Exactly one solution.\n\nIf |expression| < 0: impossible. No solution (absolute value is never negative).\n\nIf |expression| > 0: all real numbers except where the expression equals 0.\n\nExample: |x - 3| < 0 → No solution.\n|x - 3| >= 0 → All real numbers (always true).\n\nAlways check: if c < 0 on the right side of |...| = c or |...| < c, the answer is no solution without further work.",
      type: "warning",
    },
    {
      heading: "10. Inequality Word Problems",
      body:
        "Example 1: A student needs at least 90 on the final to earn an A. The final is worth 25% of the grade. The student's current average is 87. What score does the student need?\n\n0.75(87) + 0.25x >= 90\n65.25 + 0.25x >= 90\n0.25x >= 24.75\nx >= 99\n\nThe student needs at least 99 on the final.\n\nExample 2: A temperature must stay between 60 and 80 degrees Fahrenheit. Convert to Celsius: C = (5/9)(F - 32).\n60 <= F <= 80\nSubtract 32: 28 <= F - 32 <= 48\nMultiply by 5/9: 155/9 <= C <= 80/3 (approximately 17.2 to 26.7 Celsius).",
      type: "example",
    },
    {
      heading: "11. Common Mistakes",
      body:
        "- Forgetting to flip the inequality when multiplying or dividing by a negative.\n- Using brackets next to infinity symbols: write (-inf, 5], not [-inf, 5].\n- For OR inequalities: writing the solution as one interval when it is actually two separate rays.\n- For |expression| > c: writing one single middle piece instead of two outside rays.\n- Confusing which case applies: |...| < c → between (AND), |...| > c → outside (OR).",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Solve and write in interval notation: x + 3 > 7", correctAnswer: "(4, infinity)", hint: "Subtract 3: x > 4.", difficulty: "easy" },
    { id: 2, question: "Solve and write in interval notation: 2x - 1 <= 9", correctAnswer: "(-infinity, 5]", hint: "Add 1: 2x <= 10. Divide by 2.", difficulty: "easy" },
    { id: 3, question: "Solve: -4x < 20. Write in interval notation.", correctAnswer: "(-5, infinity)", hint: "Divide by -4 and flip the sign: x > -5.", difficulty: "easy" },
    { id: 4, question: "Solve: 3x + 5 >= 14. Write in interval notation.", correctAnswer: "[3, infinity)", hint: "Subtract 5: 3x >= 9. Divide by 3.", difficulty: "easy" },
    { id: 5, question: "Solve: -2x + 7 > 3. Write in interval notation.", correctAnswer: "(-infinity, 2)", hint: "Subtract 7: -2x > -4. Divide by -2 and flip.", difficulty: "medium" },
    { id: 6, question: "Solve: 4(x - 1) < 2x + 8. Write in interval notation.", correctAnswer: "(-infinity, 6)", hint: "Expand: 4x - 4 < 2x + 8. Then 2x < 12.", difficulty: "medium" },
    { id: 7, question: "Solve the compound inequality: -3 < x + 2 < 5. Write in interval notation.", correctAnswer: "(-5, 3)", hint: "Subtract 2 from all parts.", difficulty: "medium" },
    { id: 8, question: "Solve: -2 <= 3x + 1 <= 13. Write in interval notation.", correctAnswer: "[-1, 4]", hint: "Subtract 1 from all parts, then divide by 3.", difficulty: "medium" },
    { id: 9, question: "Solve the OR inequality: x - 4 > 2 OR x + 1 < -3. Write in interval notation.", correctAnswer: "(-infinity, -4) U (6, infinity)", hint: "Solve each part: x > 6 or x < -4.", difficulty: "medium" },
    { id: 10, question: "Solve: |x| = 9", correctAnswer: "x = 9 or x = -9", hint: "Absolute value equals 9 means two cases.", difficulty: "easy" },
    { id: 11, question: "Solve: |x - 4| = 7", correctAnswer: "x = 11 or x = -3", hint: "Two cases: x - 4 = 7 and x - 4 = -7.", difficulty: "easy" },
    { id: 12, question: "Solve: |2x + 3| = 11", correctAnswer: "x = 4 or x = -7", hint: "2x + 3 = 11 or 2x + 3 = -11.", difficulty: "medium" },
    { id: 13, question: "Solve: |3x - 6| = 0", correctAnswer: "x = 2", hint: "Absolute value equals 0 means the expression equals 0.", difficulty: "easy" },
    { id: 14, question: "Solve: |x + 1| < 5. Write in interval notation.", correctAnswer: "(-6, 4)", hint: "-5 < x + 1 < 5. Subtract 1.", difficulty: "medium" },
    { id: 15, question: "Solve: |2x - 4| <= 6. Write in interval notation.", correctAnswer: "[-1, 5]", hint: "-6 <= 2x - 4 <= 6. Add 4, then divide by 2.", difficulty: "medium" },
    { id: 16, question: "Solve: |x - 3| > 4. Write in interval notation.", correctAnswer: "(-infinity, -1) U (7, infinity)", hint: "x - 3 < -4 or x - 3 > 4.", difficulty: "medium" },
    { id: 17, question: "Solve: |3x + 2| >= 8. Write in interval notation.", correctAnswer: "(-infinity, -10/3] U [2, infinity)", hint: "3x + 2 <= -8 or 3x + 2 >= 8.", difficulty: "challenge" },
    { id: 18, question: "Solve: |5x - 1| < 0. State solution.", correctAnswer: "no solution", hint: "Absolute value is never negative.", difficulty: "medium" },
    { id: 19, question: "A salesperson earns $500/week plus 8% commission. They need to earn at least $900 per week. What is the minimum sales amount needed?", correctAnswer: "5000", hint: "500 + 0.08x >= 900. Solve for x.", difficulty: "medium" },
    { id: 20, question: "The length of a rectangle must be less than 3 times its width and the width is 8 cm. What values can the length take? Write in interval notation.", correctAnswer: "(0, 24)", hint: "0 < l < 3(8) = 24.", difficulty: "easy" },
    { id: 21, question: "Solve: 1 < -2x + 5 < 11. Write in interval notation.", correctAnswer: "(-3, 2)", hint: "Subtract 5 from all parts: -4 < -2x < 6. Divide by -2 and flip.", difficulty: "challenge" },
    { id: 22, question: "Solve: |x + 5| = |x - 3|", correctAnswer: "x = -1", hint: "Two cases: x+5 = x-3 (no solution) and x+5 = -(x-3). Second case gives 2x = -2.", difficulty: "challenge" },
    { id: 23, question: "Write the set {x : -3 <= x < 7} in interval notation.", correctAnswer: "[-3, 7)", hint: "Bracket for the closed end, parenthesis for the open end.", difficulty: "easy" },
    { id: 24, question: "Solve: -(x + 3) >= 2x - 6", correctAnswer: "(-infinity, 1]", hint: "Expand: -x - 3 >= 2x - 6. Subtract 2x: -3x - 3 >= -6. Divide by -3 and flip.", difficulty: "challenge" },
    { id: 25, question: "Solve: |4x - 8| < 12. Write in interval notation.", correctAnswer: "(-1, 5)", hint: "-12 < 4x - 8 < 12. Add 8: -4 < 4x < 20. Divide by 4.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "Solve: 2x + 3 > 11. Write in interval notation.", correctAnswer: "(4, infinity)", hint: "Subtract 3, divide by 2.", difficulty: "easy" },
    { id: 2, question: "Solve: -3x <= 15. Write in interval notation.", correctAnswer: "[-5, infinity)", hint: "Divide by -3 and flip: x >= -5.", difficulty: "easy" },
    { id: 3, question: "Solve: 4(x + 1) > 2(x + 5). Write in interval notation.", correctAnswer: "(3, infinity)", hint: "Expand: 4x + 4 > 2x + 10. Then 2x > 6.", difficulty: "medium" },
    { id: 4, question: "Solve: -1 < 2x - 3 < 7. Write in interval notation.", correctAnswer: "(1, 5)", hint: "Add 3 to all parts: 2 < 2x < 10. Divide by 2.", difficulty: "medium" },
    { id: 5, question: "Solve: x + 2 < -1 OR x - 3 > 2. Write in interval notation.", correctAnswer: "(-infinity, -3) U (5, infinity)", hint: "Solve each: x < -3 or x > 5.", difficulty: "medium" },
    { id: 6, question: "Solve: |x - 2| = 9", correctAnswer: "x = 11 or x = -7", hint: "x - 2 = 9 or x - 2 = -9.", difficulty: "easy" },
    { id: 7, question: "Solve: |3x + 1| <= 10. Write in interval notation.", correctAnswer: "[-11/3, 3]", hint: "-10 <= 3x + 1 <= 10. Subtract 1, divide by 3.", difficulty: "medium" },
    { id: 8, question: "Solve: |2x - 6| > 4. Write in interval notation.", correctAnswer: "(-infinity, 1) U (5, infinity)", hint: "2x - 6 < -4 or 2x - 6 > 4. Solve each.", difficulty: "medium" },
    { id: 9, question: "Solve: |x + 7| < 0. State solution.", correctAnswer: "no solution", hint: "Absolute value is never negative.", difficulty: "medium" },
    { id: 10, question: "A student must score between 70 and 90 inclusive to earn a B. Their test score is 5 more than twice a practice score p. What practice scores lead to a B?", correctAnswer: "[65/2, 85/2]", hint: "70 <= 2p + 5 <= 90. Subtract 5, divide by 2.", difficulty: "challenge" },
  ],
};
