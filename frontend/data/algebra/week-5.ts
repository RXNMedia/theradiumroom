import type { CourseWeek } from "../types";

export const algebraWeek5: CourseWeek = {
  courseSlug: "algebra",
  courseName: "College Algebra",
  week: 5,
  title: "Graphing Lines",
  intro:
    "A linear function is the simplest function that changes at a constant rate. This week you master the slope concept, the three forms of a line's equation, and the mechanics of graphing. You also study parallel and perpendicular lines, which are prerequisites for geometry, calculus, and physics. Every graph you draw reinforces the connection between equations and visual structure.",
  objectives: [
    "Calculate slope from two points and interpret slope as rate of change.",
    "Graph a line given its equation in any form (slope-intercept, point-slope, standard).",
    "Write the equation of a line given two points, or a point and the slope.",
    "Convert between slope-intercept form, point-slope form, and standard form.",
    "Identify and write equations of horizontal and vertical lines.",
    "Determine whether two lines are parallel, perpendicular, or neither.",
    "Find the x-intercept and y-intercept of a line and use them to graph.",
  ],
  sections: [
    {
      heading: "1. Slope: The Rate of Change",
      body:
        "Slope measures how steeply a line rises or falls. Given two points (x1, y1) and (x2, y2):\n\nm = (y2 - y1)/(x2 - x1)\n\nThis is the rise over the run.\n\nExample: Find the slope of the line through (2, 3) and (6, 11).\nm = (11 - 3)/(6 - 2) = 8/4 = 2\n\nInterpretation: for every 1 unit increase in x, y increases by 2.\n\nPositive slope → line rises left to right.\nNegative slope → line falls left to right.\nZero slope → horizontal line.\nUndefined slope → vertical line.",
      type: "concept",
    },
    {
      heading: "2. Slope-Intercept Form",
      body:
        "y = mx + b where m is slope and b is the y-intercept.\n\nThe y-intercept is where the line crosses the y-axis (where x = 0).\n\nTo graph using slope-intercept form:\n1. Plot the y-intercept (0, b).\n2. Use the slope: rise/run from that point.\n3. Draw the line through both points.\n\nExample: Graph y = 2x - 3.\nY-intercept: (0, -3). Slope: 2 = 2/1. From (0,-3), go up 2, right 1 to (1,-1). Draw the line.",
      type: "example",
    },
    {
      heading: "3. Point-Slope Form",
      body:
        "y - y1 = m(x - x1) where (x1, y1) is a known point and m is the slope.\n\nThis form is best when you know the slope and one point, but NOT the y-intercept.\n\nExample: Write the equation of the line with slope 3 passing through (2, -1).\ny - (-1) = 3(x - 2)\ny + 1 = 3x - 6\ny = 3x - 7 (slope-intercept form)\n\nYou can leave the answer in point-slope form or convert to slope-intercept form as needed.",
      type: "example",
    },
    {
      heading: "4. Writing the Equation Through Two Points",
      body:
        "Step 1: Find the slope using m = (y2 - y1)/(x2 - x1).\nStep 2: Plug the slope and ONE point into point-slope form.\nStep 3: Simplify.\n\nExample: Find the equation of the line through (-1, 4) and (3, -8).\nSlope: m = (-8 - 4)/(3 - (-1)) = -12/4 = -3\nPoint-slope (using (-1,4)): y - 4 = -3(x - (-1))\ny - 4 = -3(x + 1)\ny - 4 = -3x - 3\ny = -3x + 1",
      type: "example",
    },
    {
      heading: "5. Standard Form",
      body:
        "Standard form: Ax + By = C where A, B, C are integers and A >= 0.\n\nTo convert y = 3x - 5 to standard form:\nSubtract 3x from both sides: -3x + y = -5.\nMultiply by -1: 3x - y = 5.\n\nTo find intercepts from standard form:\n- x-intercept: set y = 0 and solve.\n- y-intercept: set x = 0 and solve.\n\nExample: 4x - 2y = 8.\nX-intercept: 4x = 8 → x = 2. Point (2, 0).\nY-intercept: -2y = 8 → y = -4. Point (0, -4).",
      type: "example",
    },
    {
      heading: "6. Horizontal and Vertical Lines",
      body:
        "Horizontal lines have slope 0. Equation: y = k (a constant).\nAll points on the line have the same y-coordinate.\n\nExample: y = -4 is a horizontal line passing through all points where y = -4.\n\nVertical lines have undefined slope. Equation: x = k.\nAll points have the same x-coordinate.\n\nExample: x = 3 is a vertical line passing through all points where x = 3.\n\nVertical lines are NOT functions (fail the vertical line test).\nHorizontal lines ARE functions (constant functions).",
      type: "concept",
    },
    {
      heading: "7. Parallel Lines",
      body:
        "Parallel lines never intersect. They have the SAME slope but DIFFERENT y-intercepts.\n\nExamples of parallel lines:\ny = 3x + 1 and y = 3x - 5 (both have slope 3).\n\nExample: Find the equation of a line parallel to y = 2x - 4 passing through (1, 7).\nSame slope: m = 2.\nPoint-slope: y - 7 = 2(x - 1)\ny = 2x + 5",
      type: "example",
    },
    {
      heading: "8. Perpendicular Lines",
      body:
        "Perpendicular lines meet at a 90° angle. Their slopes are negative reciprocals.\n\nIf m1 and m2 are slopes of perpendicular lines: m1 * m2 = -1.\n\nExamples:\nSlope 2 → perpendicular slope is -1/2.\nSlope -3/4 → perpendicular slope is 4/3.\nSlope 0 (horizontal) → perpendicular is a vertical line (undefined slope).\n\nExample: Find the line perpendicular to y = (3/4)x + 2 through (-3, 5).\nPerpendicular slope: -4/3.\ny - 5 = (-4/3)(x + 3)\ny = (-4/3)x + 1",
      type: "example",
    },
    {
      heading: "9. Graphing Using Intercepts",
      body:
        "Two intercepts give two points — enough to graph a line.\n\nExample: Graph 3x + 2y = 12.\n\nX-intercept (y = 0): 3x = 12 → x = 4. Point (4, 0).\nY-intercept (x = 0): 2y = 12 → y = 6. Point (0, 6).\n\nPlot both points, draw the line.\n\nThis method is fastest when a line is in standard form.",
      type: "example",
    },
    {
      heading: "10. Slope as Rate of Change in Applications",
      body:
        "Slope has a real meaning outside of geometry.\n\nExample: A phone plan charges $0.05 per text plus a $20/month base fee.\nCost = 0.05t + 20 where t = number of texts.\nSlope = 0.05 = the rate at which cost increases per text.\nY-intercept = 20 = the fixed monthly cost.\n\nExample: Temperature in Celsius can be modeled as a linear function of altitude.\nAs altitude increases by 1000 m, temperature drops by about 6.5°C.\nSlope = -6.5°C per 1000 m (rate of change).",
      type: "example",
    },
    {
      heading: "11. Summary of Line Forms",
      body:
        "Slope-intercept: y = mx + b — best for graphing and identifying slope/y-intercept.\nPoint-slope: y - y1 = m(x - x1) — best for writing equations.\nStandard: Ax + By = C — required for some contexts, best for finding intercepts.\n\nConvert between forms using algebra. All three describe the same line — just written differently.",
      type: "summary",
    },
    {
      heading: "12. Common Mistakes",
      body:
        "- Computing slope as (x2 - x1)/(y2 - y1) instead of rise over run.\n- Mistaking the slope for the y-intercept in y = mx + b.\n- Forgetting that parallel lines have equal slopes and perpendicular lines have negative reciprocal slopes.\n- Writing the equation of a vertical line as y = k instead of x = k.\n- Sign errors when converting from point-slope to slope-intercept form.",
      type: "warning",
    },
  ],
  homework: [
    { id: 1, question: "Find the slope of the line through (1, 4) and (5, 12).", correctAnswer: "2", hint: "m = (12-4)/(5-1) = 8/4.", difficulty: "easy" },
    { id: 2, question: "Find the slope of the line through (-3, 7) and (2, -3).", correctAnswer: "-2", hint: "m = (-3-7)/(2-(-3)) = -10/5.", difficulty: "easy" },
    { id: 3, question: "What is the slope of a horizontal line?", correctAnswer: "0", hint: "Horizontal lines have no rise.", difficulty: "easy" },
    { id: 4, question: "What is the slope of a vertical line?", correctAnswer: "undefined", hint: "The run is 0, so division is undefined.", difficulty: "easy" },
    { id: 5, question: "Identify the slope and y-intercept of y = -5x + 3.", correctAnswer: "slope = -5, y-intercept = 3", hint: "In y = mx + b, m is slope and b is y-intercept.", difficulty: "easy" },
    { id: 6, question: "Write in slope-intercept form: y - 4 = 2(x - 1)", correctAnswer: "y = 2x + 2", hint: "Expand right side: y - 4 = 2x - 2. Add 4 to both sides.", difficulty: "easy" },
    { id: 7, question: "Find the equation of the line with slope -3 and y-intercept 5.", correctAnswer: "y = -3x + 5", hint: "Use y = mx + b with m = -3 and b = 5.", difficulty: "easy" },
    { id: 8, question: "Write the equation of the line through (2, 5) with slope 4.", correctAnswer: "y = 4x - 3", hint: "Point-slope: y - 5 = 4(x - 2). Simplify.", difficulty: "medium" },
    { id: 9, question: "Write the equation of the line through (0, -2) and (4, 6).", correctAnswer: "y = 2x - 2", hint: "Slope = (6-(-2))/4 = 2. Y-intercept is -2.", difficulty: "medium" },
    { id: 10, question: "Write the equation of the line through (-1, 3) and (4, -7).", correctAnswer: "y = -2x + 1", hint: "Slope = (-7-3)/5 = -2. Then use point-slope with one point.", difficulty: "medium" },
    { id: 11, question: "Find the x-intercept of 2x + 3y = 12.", correctAnswer: "6", hint: "Set y = 0: 2x = 12.", difficulty: "easy" },
    { id: 12, question: "Find the y-intercept of 5x - 2y = 10.", correctAnswer: "-5", hint: "Set x = 0: -2y = 10.", difficulty: "easy" },
    { id: 13, question: "Convert to standard form: y = 3x - 4.", correctAnswer: "3x - y = 4", hint: "Move 3x to the left: -3x + y = -4, then multiply by -1.", difficulty: "medium" },
    { id: 14, question: "Are y = 4x - 1 and y = 4x + 7 parallel, perpendicular, or neither?", correctAnswer: "parallel", hint: "Same slope (4), different y-intercepts.", difficulty: "easy" },
    { id: 15, question: "Are y = (1/3)x + 2 and y = -3x + 5 parallel, perpendicular, or neither?", correctAnswer: "perpendicular", hint: "(1/3)*(-3) = -1. Slopes are negative reciprocals.", difficulty: "medium" },
    { id: 16, question: "Are y = 2x + 1 and y = 3x - 1 parallel, perpendicular, or neither?", correctAnswer: "neither", hint: "Slopes are 2 and 3. Not equal (not parallel) and 2*3 ≠ -1 (not perpendicular).", difficulty: "easy" },
    { id: 17, question: "Find the equation of the line parallel to y = -2x + 5 through (3, 1).", correctAnswer: "y = -2x + 7", hint: "Same slope: m = -2. Point-slope: y - 1 = -2(x - 3).", difficulty: "medium" },
    { id: 18, question: "Find the equation of the line perpendicular to y = (2/3)x - 1 through (4, -2).", correctAnswer: "y = (-3/2)x + 4", hint: "Perp slope: -3/2. y + 2 = (-3/2)(x - 4).", difficulty: "challenge" },
    { id: 19, question: "What is the equation of the horizontal line through (5, -3)?", correctAnswer: "y = -3", hint: "Horizontal lines are y = constant.", difficulty: "easy" },
    { id: 20, question: "What is the equation of the vertical line through (-2, 7)?", correctAnswer: "x = -2", hint: "Vertical lines are x = constant.", difficulty: "easy" },
    { id: 21, question: "A cell phone plan has a $25/month fee plus $0.10 per text. Write as a linear function and state the slope.", correctAnswer: "y = 0.10x + 25, slope = 0.10", hint: "C = 0.10t + 25. Slope is the per-text rate.", difficulty: "medium" },
    { id: 22, question: "Find the slope of a line perpendicular to the line through (0, 0) and (4, 2).", correctAnswer: "-2", hint: "Slope of given line: 2/4 = 1/2. Perpendicular slope: -2.", difficulty: "medium" },
    { id: 23, question: "Convert to slope-intercept form: 6x - 3y = 15.", correctAnswer: "y = 2x - 5", hint: "Subtract 6x: -3y = -6x + 15. Divide by -3.", difficulty: "medium" },
    { id: 24, question: "Find the equation of the line with undefined slope through (7, 4).", correctAnswer: "x = 7", hint: "Undefined slope means vertical line.", difficulty: "easy" },
    { id: 25, question: "A line passes through (0, 3) and (2, 0). Write in standard form.", correctAnswer: "3x + 2y = 6", hint: "Slope = -3/2. Equation y = (-3/2)x + 3. Multiply by 2: 2y = -3x + 6. Rearrange.", difficulty: "challenge" },
  ],
  quiz: [
    { id: 1, question: "Find the slope of the line through (-2, 5) and (3, -5).", correctAnswer: "-2", hint: "m = (-5-5)/(3-(-2)) = -10/5.", difficulty: "easy" },
    { id: 2, question: "Identify the slope and y-intercept of y = (3/4)x - 2.", correctAnswer: "slope = 3/4, y-intercept = -2", hint: "Read directly from y = mx + b.", difficulty: "easy" },
    { id: 3, question: "Write the equation of the line through (1, -3) with slope -5 in slope-intercept form.", correctAnswer: "y = -5x + 2", hint: "y - (-3) = -5(x - 1). Simplify.", difficulty: "medium" },
    { id: 4, question: "Find the equation of the line through (2, 1) and (4, 7).", correctAnswer: "y = 3x - 5", hint: "Slope = (7-1)/(4-2) = 3. Then point-slope.", difficulty: "medium" },
    { id: 5, question: "Find the x-intercept of 3x - y = 9.", correctAnswer: "3", hint: "Set y = 0: 3x = 9.", difficulty: "easy" },
    { id: 6, question: "Are y = -4x + 1 and y = (1/4)x + 3 perpendicular?", correctAnswer: "yes", hint: "-4 * (1/4) = -1. Yes, perpendicular.", difficulty: "medium" },
    { id: 7, question: "Find the equation of the line parallel to 2x + y = 5 through (3, -1).", correctAnswer: "y = -2x + 5", hint: "Slope of given line: y = -2x + 5, so m = -2. Then point-slope.", difficulty: "medium" },
    { id: 8, question: "What is the equation of the horizontal line through (-3, 6)?", correctAnswer: "y = 6", hint: "y stays constant on horizontal lines.", difficulty: "easy" },
    { id: 9, question: "Convert 4x - 2y = 8 to slope-intercept form.", correctAnswer: "y = 2x - 4", hint: "Solve for y: -2y = -4x + 8, divide by -2.", difficulty: "medium" },
    { id: 10, question: "A water tank loses 15 gallons per hour. At time t = 0 it has 300 gallons. Write the linear function for gallons remaining and find when the tank is empty.", correctAnswer: "y = -15t + 300; t = 20 hours", hint: "Set y = 0: -15t + 300 = 0.", difficulty: "challenge" },
  ],
};
