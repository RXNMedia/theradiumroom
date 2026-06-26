import type { CourseWeek } from "../types";

export const calculus1Week6: CourseWeek = {
  courseSlug: "calculus-1",
  courseName: "Calculus I",
  week: 6,
  title: "Related Rates",
  intro:
    "Related rates problems use implicit differentiation with respect to time to find how fast one quantity is changing when the rate of change of another is known. These appear constantly in physics and engineering: expanding circles, falling ladders, draining tanks, and more.",
  objectives: [
    "Set up and solve related rates problems step by step.",
    "Identify which quantity is changing and which rate is given.",
    "Draw and label a diagram for each problem type.",
    "Differentiate a geometric formula with respect to time.",
    "Substitute known values only after differentiating.",
    "Solve related rates problems involving circles, triangles, volume, and distance.",
  ],
  sections: [
    {
      heading: "1. What Is a Related Rate?",
      body: "A related rate problem gives you the rate of change of one variable and asks for the rate of change of another — both with respect to time.\n\nFor example: a circular puddle is expanding. If you know how fast the radius is growing, how fast is the area growing?\n\nThe key: radius and area are related by A = pi*r^2. Differentiating both sides with respect to time t gives the relationship between dA/dt and dr/dt.",
    },
    {
      heading: "2. The Step-by-Step Strategy",
      body: "Step 1: Draw a diagram and label all quantities with variables.\nStep 2: Write an equation relating those variables.\nStep 3: Differentiate both sides with respect to t.\nStep 4: Substitute the known values.\nStep 5: Solve for the unknown rate.\n\nDo not substitute values before differentiating. This is the most common mistake.",
    },
    {
      heading: "3. Example: Expanding Circle",
      body: "A stone is dropped in a pond. The radius of the ripple grows at 3 cm/s. How fast is the area growing when r = 5 cm?\n\nRelation: A = pi*r^2.\nDifferentiate: dA/dt = 2*pi*r * (dr/dt).\n\nSubstitute r = 5, dr/dt = 3:\ndA/dt = 2*pi*5*3 = 30*pi cm^2/s.",
    },
    {
      heading: "4. Example: Sliding Ladder",
      body: "A 10-meter ladder leans against a wall. The bottom slides away at 1 m/s. How fast is the top sliding down when the bottom is 6 m from the wall?\n\nPythagorean relation: x^2 + y^2 = 100.\nDifferentiate: 2x(dx/dt) + 2y(dy/dt) = 0.\n\nWhen x = 6: y = sqrt(100 - 36) = 8.\n\nSubstitute x = 6, y = 8, dx/dt = 1:\n2(6)(1) + 2(8)(dy/dt) = 0\n12 + 16(dy/dt) = 0\ndy/dt = -3/4 m/s.\n\nThe top slides down at 3/4 m/s.",
    },
    {
      heading: "5. Example: Draining Tank",
      body: "Water drains from a conical tank (radius 5 m, height 10 m) at 2 m^3/min. How fast is the water level dropping when h = 4 m?\n\nAt height h, the radius r satisfies r/h = 5/10 = 1/2, so r = h/2.\n\nVolume: V = (1/3)*pi*r^2*h = (1/3)*pi*(h/2)^2*h = pi*h^3/12.\n\nDifferentiate: dV/dt = (pi/4)*h^2*(dh/dt).\n\nSubstitute dV/dt = -2, h = 4:\n-2 = (pi/4)*16*(dh/dt)\n-2 = 4*pi*(dh/dt)\ndh/dt = -1/(2*pi) m/min.",
    },
    {
      heading: "6. Example: Two Cars",
      body: "Car A drives north at 40 mph; Car B drives east at 30 mph. Both start from the same intersection. How fast is the distance between them increasing after 1 hour?\n\nAfter 1 hour: car A is 40 miles north, car B is 30 miles east.\nDistance: D = sqrt(x^2 + y^2) = sqrt(900 + 1600) = 50 miles.\n\nRelation: D^2 = x^2 + y^2.\nDifferentiate: 2D(dD/dt) = 2x(dx/dt) + 2y(dy/dt).\n\nSubstitute D=50, x=30, y=40, dx/dt=30, dy/dt=40:\n2(50)(dD/dt) = 2(30)(30) + 2(40)(40)\n100(dD/dt) = 1800 + 3200 = 5000\ndD/dt = 50 mph.",
    },
    {
      heading: "7. Example: Shadow Length",
      body: "A person 2 m tall walks away from a 6 m lamppost at 1.5 m/s. How fast is their shadow lengthening?\n\nLet x = distance from lamppost, s = shadow length.\nBy similar triangles: 6/(x + s) = 2/s.\n6s = 2(x + s)\n4s = 2x\ns = x/2.\n\nDifferentiate: ds/dt = (1/2)(dx/dt) = (1/2)(1.5) = 0.75 m/s.",
    },
    {
      heading: "8. Example: Balloon",
      body: "Air is pumped into a spherical balloon at 100 cm^3/s. How fast is the radius growing when r = 5 cm?\n\nV = (4/3)*pi*r^3.\ndV/dt = 4*pi*r^2*(dr/dt).\n\nSubstitute dV/dt = 100, r = 5:\n100 = 4*pi*25*(dr/dt)\n100 = 100*pi*(dr/dt)\ndr/dt = 1/pi cm/s.",
    },
    {
      heading: "9. Setting Up the Geometry",
      body: "Many related rates problems require geometry:\n- Pythagorean theorem: x^2 + y^2 = c^2 (right triangles)\n- Circle: A = pi*r^2, C = 2*pi*r\n- Sphere: V = (4/3)*pi*r^3\n- Cone: V = (1/3)*pi*r^2*h (use similar triangles to relate r and h)\n- Cylinder: V = pi*r^2*h\n\nAlways simplify before differentiating when possible — for cones, substitute r = h*(R/H) first.",
    },
    {
      heading: "10. Common Mistakes",
      body: "- Substituting values before differentiating with respect to t.\n- Forgetting the chain rule when r, x, or h are functions of t.\n- Missing a negative sign when a quantity is decreasing.\n- Mixing up which rate is given and which is asked for.\n- Not simplifying the geometric relation before differentiating (especially cones).",
    },
  ],
  homework: [
    { id: 1, question: "A circle's radius grows at 2 cm/s. How fast is the area growing when r = 4 cm?", correctAnswer: "16*pi", hint: "dA/dt = 2*pi*r*(dr/dt). Substitute r=4, dr/dt=2.", difficulty: "easy" },
    { id: 2, question: "A circle's radius shrinks at 1 cm/s. How fast is the circumference changing?", correctAnswer: "-2*pi", hint: "C = 2*pi*r; dC/dt = 2*pi*(dr/dt).", difficulty: "easy" },
    { id: 3, question: "A sphere's radius grows at 3 cm/s. How fast is the volume growing when r = 2 cm?", correctAnswer: "48*pi", hint: "V = (4/3)*pi*r^3; dV/dt = 4*pi*r^2*(dr/dt).", difficulty: "easy" },
    { id: 4, question: "A balloon is inflated so V = (4/3)*pi*r^3 grows at 50 cm^3/s. Find dr/dt when r = 5.", correctAnswer: "1/(2*pi)", hint: "dV/dt = 4*pi*r^2*(dr/dt). Solve for dr/dt.", difficulty: "medium" },
    { id: 5, question: "A 13-ft ladder leans on a wall. The base slides at 2 ft/s. How fast does the top slide down when base is 5 ft from wall?", correctAnswer: "-5/6", hint: "x^2+y^2=169. At x=5, y=12. 2x dx/dt + 2y dy/dt = 0.", difficulty: "medium" },
    { id: 6, question: "Both cars leave an intersection, one north at 60 mph, one east at 80 mph. How fast are they separating after 1 hour?", correctAnswer: "100", hint: "D^2 = x^2 + y^2. At t=1: D=100. 2D dD/dt = 2x dx/dt + 2y dy/dt.", difficulty: "medium" },
    { id: 7, question: "A water tank is a cylinder with radius 3 m. Water drains at 9 m^3/min. How fast is the water level dropping?", correctAnswer: "-1/pi", hint: "V = pi*r^2*h. dV/dt = pi*r^2*(dh/dt). r=3 is constant.", difficulty: "medium" },
    { id: 8, question: "A 6-m pole casts a shadow. The sun lowers at a rate that makes the shadow lengthen at 0.5 m/s. At what rate is the angle of elevation of the sun changing when the shadow is 6 m long? (Leave in terms of trigonometry if needed, or use the relation tan(theta)=6/s.)", correctAnswer: "-1/24", hint: "tan(theta)=6/s; sec^2(theta)*d(theta)/dt = -6/s^2 * ds/dt. At s=6: sec^2 = 1 + tan^2 = 2.", difficulty: "challenge" },
    { id: 9, question: "A conical tank (radius 4 m, height 8 m) drains at 4 m^3/min. How fast does the water level drop when h = 4 m?", correctAnswer: "-1/pi", hint: "r = h/2. V = pi*h^3/12. dV/dt = pi*h^2/4 * dh/dt.", difficulty: "challenge" },
    { id: 10, question: "A person 1.8 m tall walks at 1 m/s toward a 9 m light. How fast is their shadow shrinking (getting shorter)?", correctAnswer: "-1/4", hint: "s/1.8 = (s + x)/9, so s = (1.8/7.2)x = x/4. ds/dt = (1/4) dx/dt = -1/4.", difficulty: "challenge" },
    { id: 11, question: "A circle's area grows at 6*pi cm^2/s. How fast is the radius growing when r = 3?", correctAnswer: "1", hint: "dA/dt = 2*pi*r*(dr/dt). Solve for dr/dt.", difficulty: "medium" },
    { id: 12, question: "A sphere's surface area is A = 4*pi*r^2. If the radius grows at 0.5 cm/s, how fast is A growing when r = 10?", correctAnswer: "40*pi", hint: "dA/dt = 8*pi*r*(dr/dt).", difficulty: "medium" },
    { id: 13, question: "x and y satisfy x^2 + y^2 = 25. If dx/dt = 3 when x = 4, y = 3, find dy/dt.", correctAnswer: "-4", hint: "2x dx/dt + 2y dy/dt = 0.", difficulty: "easy" },
    { id: 14, question: "x and y satisfy x^2 + y^2 = 169. If x = 5, y = 12, and dx/dt = -2, find dy/dt.", correctAnswer: "5/6", hint: "2(5)(-2) + 2(12)(dy/dt) = 0.", difficulty: "medium" },
    { id: 15, question: "A box's length is fixed at 4, width is fixed at 3. Height grows at 2 in/min. How fast is the volume growing?", correctAnswer: "24", hint: "V = 4*3*h; dV/dt = 12*(dh/dt).", difficulty: "easy" },
    { id: 16, question: "A cylinder (radius 5, variable height) is filled at 25*pi cm^3/s. How fast does the height rise?", correctAnswer: "1", hint: "V = pi*r^2*h; dV/dt = pi*25*(dh/dt).", difficulty: "easy" },
    { id: 17, question: "A right triangle has legs x and y with x + y = 20 (constant perimeter base). dx/dt = 3. Find dy/dt.", correctAnswer: "-3", hint: "Differentiate x + y = 20: dx/dt + dy/dt = 0.", difficulty: "easy" },
    { id: 18, question: "The area of a right triangle is A = (1/2)*x*y. If x = 5, y = 4, dx/dt = 2, dy/dt = -1, find dA/dt.", correctAnswer: "3/2", hint: "dA/dt = (1/2)(x*dy/dt + y*dx/dt).", difficulty: "medium" },
    { id: 19, question: "A 10 m ladder leans on a wall. If the top slides down at 0.5 m/s and the top is at y = 6, find dx/dt (speed of base sliding out).", correctAnswer: "2/3", hint: "2x dx/dt + 2y dy/dt = 0. At y=6: x=8.", difficulty: "medium" },
    { id: 20, question: "A circular oil spill grows at 3*pi m^2/s. How fast is the radius growing when A = 25*pi m^2?", correctAnswer: "3/10", hint: "A = pi*r^2 gives r = 5 when A = 25*pi. Then dA/dt = 2*pi*r*dr/dt.", difficulty: "medium" },
    { id: 21, question: "A gas balloon has V = (4/3)*pi*r^3. Gas leaks at 8*pi cm^3/s. Find dr/dt when r = 2.", correctAnswer: "-1/2", hint: "dV/dt = 4*pi*r^2*dr/dt. r=2, dV/dt=-8*pi.", difficulty: "medium" },
    { id: 22, question: "Two boats leave a dock. Boat A goes east at 10 knots, Boat B goes north at 24 knots. How fast are they separating after 1 hour?", correctAnswer: "26", hint: "D^2 = 10^2 + 24^2 at t=1. Differentiate D^2 = x^2 + y^2.", difficulty: "medium" },
    { id: 23, question: "A ladder 5 m long leans on a wall. When the base is 3 m from the wall and sliding out at 1 m/s, how fast is the top dropping?", correctAnswer: "-3/4", hint: "x^2+y^2=25. At x=3, y=4. 2(3)(1)+2(4)dy/dt=0.", difficulty: "medium" },
    { id: 24, question: "A cube's side length grows at 2 in/s. How fast is the volume growing when side = 5 in?", correctAnswer: "150", hint: "V = s^3; dV/dt = 3s^2*(ds/dt).", difficulty: "easy" },
    { id: 25, question: "A cube's side shrinks at 0.5 cm/s. How fast is the surface area decreasing when side = 10 cm?", correctAnswer: "-60", hint: "A = 6s^2; dA/dt = 12s*(ds/dt). s=10, ds/dt=-0.5.", difficulty: "medium" },
  ],
  quiz: [
    { id: 1, question: "A circle's radius grows at 4 cm/s. How fast is the area growing when r = 3?", correctAnswer: "24*pi", hint: "dA/dt = 2*pi*r*dr/dt.", difficulty: "easy" },
    { id: 2, question: "A sphere's radius grows at 2 cm/s. How fast is the volume growing when r = 3?", correctAnswer: "72*pi", hint: "dV/dt = 4*pi*r^2*(dr/dt).", difficulty: "easy" },
    { id: 3, question: "A 5-ft ladder leans on a wall. Base slides at 1 ft/s. When base is 3 ft from wall, how fast does the top drop?", correctAnswer: "-3/4", hint: "x^2+y^2=25. At x=3, y=4.", difficulty: "medium" },
    { id: 4, question: "Two cars leave same point; car 1 goes north at 50 mph, car 2 goes east at 120 mph. How fast are they separating after 1 hour?", correctAnswer: "130", hint: "D = sqrt(50^2 + 120^2) = 130. Use d/dt of D^2.", difficulty: "medium" },
    { id: 5, question: "A cylinder (radius 4 m) is filled at 16*pi m^3/min. How fast does the height rise?", correctAnswer: "1", hint: "dV/dt = pi*r^2*(dh/dt).", difficulty: "easy" },
    { id: 6, question: "x^2 + y^2 = 100. At x=6, y=8, dx/dt = 5. Find dy/dt.", correctAnswer: "-15/4", hint: "2x dx/dt + 2y dy/dt = 0.", difficulty: "medium" },
    { id: 7, question: "A cube's side length grows at 3 cm/s. How fast is volume growing when side = 4?", correctAnswer: "144", hint: "V = s^3; dV/dt = 3s^2*(ds/dt).", difficulty: "easy" },
    { id: 8, question: "A person 2 m tall walks at 2 m/s from a 10 m streetlight. How fast does the shadow length grow?", correctAnswer: "1/2", hint: "By similar triangles: s = (2/8)x = x/4. ds/dt = (1/4)(2) = 1/2.", difficulty: "challenge" },
    { id: 9, question: "A conical tank (r=3, h=6) drains at 3*pi m^3/min. How fast does water level drop when h=3?", correctAnswer: "-4/3", hint: "r = h/2. V = pi*h^3/12. dV/dt = (pi*h^2/4) dh/dt.", difficulty: "challenge" },
    { id: 10, question: "A circle's circumference grows at 2 cm/s. How fast does the area grow when r = 5?", correctAnswer: "10", hint: "C = 2*pi*r; dC/dt = 2*pi*dr/dt, so dr/dt = 1/pi. dA/dt = 2*pi*r*dr/dt = 2*pi*5*(1/pi) = 10.", difficulty: "challenge" },
  ],
};
