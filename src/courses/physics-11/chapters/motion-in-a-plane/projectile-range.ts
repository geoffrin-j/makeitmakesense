import type { Topic } from "../../schema";
import { ar } from "../shared";

export const projectileRange: Topic = {
  id: "projectile-range",
  title: "Range, height and time of flight",
  summary: "Throw at 30° or at 60°, same speed: the ball lands in the same spot. One just takes the scenic route.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A fielder on the boundary wants to throw the ball as far as possible along level ground (no air resistance)."],
      question: {
        kind: "mcq",
        id: "projectile-range.best-angle",
        question: "Which launch angle gives the longest throw?",
        options: [
          { text: "45°", correct: true, feedback: "Yes. It's the best balance between time in the air (needs a steep angle) and forward speed (needs a flat one)." },
          { text: "As low as possible, to keep all the speed forward", feedback: "A flat throw lands almost at once. It needs time in the air too." },
          { text: "60°, to stay up longer", feedback: "It stays up longer, but moves forward slowly. 45° balances the two." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At the top, $v_y = 0$: $v_0\\sin\\theta_0 - gt_m = 0$, so $t_m = v_0\\sin\\theta_0/g$. The flight is symmetric, so total time $T_f = 2t_m$.",
        "Put $t_m$ into the $y$ equation for the maximum height, and multiply $v_0\\cos\\theta_0$ by $T_f$ for the range.",
      ],
    },
    {
      type: "name-it",
      term: "Time of flight, maximum height and range",
      statement:
        "For a projectile launched at speed $v_0$ and angle $\\theta_0$ that lands at the same level. Since $\\sin 2\\theta_0$ is largest at 90°, the range is maximum at $\\theta_0 = 45°$: $R_{max} = v_0^2/g$.",
      formula: "T_f = \\frac{2v_0\\sin\\theta_0}{g}, \\quad h_m = \\frac{v_0^2\\sin^2\\theta_0}{2g}, \\quad R = \\frac{v_0^2\\sin 2\\theta_0}{g}",
    },
    {
      type: "derivation",
      title: "Time of flight, maximum height and range",
      steps: [
        "Time of flight: it lands when $y = 0$. $0 = (u\\sin\\theta)T - \\tfrac12 gT^2$, so $T = \\frac{2u\\sin\\theta}{g}$.",
        "Maximum height: the vertical velocity is zero at the top. $0 = u^2\\sin^2\\theta - 2gH$, so $H = \\frac{u^2\\sin^2\\theta}{2g}$.",
        "Range: horizontal speed × time of flight. $R = u\\cos\\theta \\times \\frac{2u\\sin\\theta}{g} = \\frac{u^2\\sin 2\\theta}{g}$, using $2\\sin\\theta\\cos\\theta = \\sin 2\\theta$.",
        "$\\sin 2\\theta$ is largest (1) when $2\\theta = 90°$. So the range is greatest, $u^2/g$, at $\\theta = 45°$.",
      ],
      result: "\\begin{gathered}T = \\frac{2u\\sin\\theta}{g} \\\\ H = \\frac{u^2\\sin^2\\theta}{2g} \\\\ R = \\frac{u^2\\sin 2\\theta}{g}\\end{gathered}",
    },
    {
      type: "predict",
      messages: ["A cricket ball is thrown at 28 m/s, 30° above the horizontal. Take $g = 9.8$ m s⁻²."],
      question: {
        kind: "mcq",
        id: "projectile-range.cricket",
        question: "How far away does it land (same level)?",
        options: [
          { text: "About 69 m", correct: true, feedback: "Yes. $R = 28^2\\sin 60°/9.8 \\approx 69$ m. It rises 10 m and is in the air for about 2.9 s." },
          { text: "About 80 m", feedback: "That's $v_0^2/g$, the maximum range at 45°. At 30°, multiply by $\\sin 60°$." },
          { text: "About 40 m", feedback: "Check: $R = v_0^2\\sin 2\\theta_0/g$, with $2\\theta_0 = 60°$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Same speed, two throws: one at 30°, one at 60°."],
      question: {
        kind: "mcq",
        id: "projectile-range.complementary",
        question: "Which lands farther?",
        options: [
          {
            text: "They land at the same place",
            correct: true,
            feedback: "Yes. $\\sin 60° = \\sin 120°$, so the ranges match. The 60° throw goes three times higher and stays up longer.",
          },
          { text: "The 60° throw, because it's in the air longer", feedback: "It is in the air longer, but moves forward more slowly. The two effects balance exactly." },
          { text: "The 30° throw, because it's faster forward", feedback: "It is faster forward, but lands sooner. The ranges come out equal." },
        ],
      },
      after: ["Galileo: angles that exceed or fall short of 45° by the same amount give equal ranges."],
    },
    {
      type: "predict",
      messages: ["A cricketer's longest throw on level ground is 100 m."],
      question: {
        kind: "mcq",
        id: "projectile-range.vertical",
        question: "With the same speed, how high can they throw the ball straight up?",
        options: [
          { text: "50 m", correct: true, feedback: "Yes. $R_{max} = v_0^2/g = 100$ m. Straight up, $h = v_0^2/2g = 50$ m." },
          { text: "100 m", feedback: "Straight up, $h = v_0^2/2g$, half of $v_0^2/g$." },
          { text: "25 m", feedback: "That's the maximum height of the 45° throw. Straight up goes higher: $v_0^2/2g$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A ball is thrown at 20 m s⁻¹ at 45° on level ground. Find its time of flight, maximum height and range. ($g = 10$ m s⁻²)",
      steps: [
        "$T_f = \\frac{2v_0\\sin\\theta_0}{g} = \\frac{2 \\times 20 \\times 0.707}{10}$ $\\approx 2.8$ s.",
        "$h_m = \\frac{v_0^2\\sin^2\\theta_0}{2g} = \\frac{400 \\times 0.5}{20}$ $= 10$ m.",
        "$R = \\frac{v_0^2\\sin 2\\theta_0}{g} = \\frac{400 \\times 1}{10}$ $= 40$ m. At 45° this is the longest possible range.",
      ],
      answer: "About 2.8 s; 10 m; 40 m.",
    },
    {
      type: "explain-it",
      id: "projectile-range.explain-galileo",
      prompt: "Prove that for the same launch speed, angles $(45° + \\alpha)$ and $(45° - \\alpha)$ give equal ranges.",
      modelAnswer:
        "Range $R = v_0^2\\sin 2\\theta_0/g$. For $\\theta_0 = 45° + \\alpha$, $2\\theta_0 = 90° + 2\\alpha$; for $45° - \\alpha$, $2\\theta_0 = 90° - 2\\alpha$. Since $\\sin(90° + 2\\alpha) = \\sin(90° - 2\\alpha) = \\cos 2\\alpha$, both ranges equal $v_0^2\\cos 2\\alpha/g$. So they are equal.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "projectile-range.exam-max",
          question: "At what angle should a projectile be launched for maximum range on level ground? What is that range?",
          modelAnswer: "45°; $R_{max} = v_0^2/g$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "projectile-range.exam-ar-30-60",
          question:
            "**Assertion (A):** For the same speed, launch angles of 30° and 60° give the same horizontal range.\n**Reason (R):** $\\sin 2\\theta_0$ has the same value for $\\theta_0 = 30°$ and $\\theta_0 = 60°$.",
          options: ar(0, [
            "Correct.",
            "R explains A, since $R \\propto \\sin 2\\theta_0$.",
            "R is true: $\\sin 60° = \\sin 120°$.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "projectile-range.exam-cricket",
          question: "A ball is thrown at 28 m s⁻¹ at 30° above the horizontal. Find (a) the maximum height, (b) the time to return to the same level, (c) the horizontal range. ($g = 9.8$ m s⁻²)",
          modelAnswer:
            "(a) $h_m$ $= (28\\sin 30°)^2/(2 \\times 9.8)$ $= 196/19.6$ $= 10.0$ m.\n(b) $T_f = 2 \\times 28 \\times \\sin 30°/9.8 = 28/9.8 \\approx 2.9$ s.\n(c) $R = 28^2\\sin 60°/9.8 \\approx 69$ m.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "projectile-range.exam-ceiling",
          question:
            "In a hall with a 25 m high ceiling, a ball is thrown at 40 m/s. What is the greatest horizontal distance it can travel without hitting the ceiling? ($g = 9.8$ m s⁻²)",
          options: [
            {
              text: "About 150 m",
              correct: true,
              feedback: "Yes. Limit the height to 25 m: $\\sin^2\\theta_0 = 2gh/v_0^2 = 0.306$, so $\\theta_0 \\approx 33.6°$. Then $R = 1600\\sin 67.2°/9.8 \\approx 150$ m.",
            },
            { text: "About 163 m", feedback: "That's the 45° range, but at 45° the ball would rise about 41 m and hit the ceiling." },
            { text: "About 82 m", feedback: "That's $v_0^2/2g$. First find the steepest angle that keeps $h_m \\le 25$ m." },
            { text: "About 100 m", feedback: "Find $\\theta_0$ from $h_m = 25$ m, then use $R = v_0^2\\sin 2\\theta_0/g$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Time of flight", meaning: "The total time a projectile spends in the air before returning to the level from which it was thrown." },
        { term: "Maximum height", meaning: "The greatest vertical height reached by a projectile above the point of projection." },
        { term: "Horizontal range", meaning: "The horizontal distance travelled by a projectile during its time of flight." },
      ],
      formulas: [
        { tex: "T_f = \\frac{2v_0\\sin\\theta}{g}", note: "Time of flight.", units: "s" },
        { tex: "h_m = \\frac{v_0^2\\sin^2\\theta}{2g}", note: "Maximum height.", units: "m" },
        { tex: "R = \\frac{v_0^2\\sin 2\\theta}{g}", note: "Horizontal range (same level).", units: "m" },
      ],
      points: [
        "Maximum range at 45°: $R_{max} = v_0^2/g$.",
        "Complementary angles ($\\theta$ and $90° - \\theta$) give the same range.",
        "Straight up reaches $v_0^2/2g$, half of $R_{max}$.",
      ],
      mistakes: [
        "Don't use these formulas when landing height differs from launch height.",
        "Don't use $\\sin\\theta$ instead of $\\sin 2\\theta$ in the range.",
        "Don't think 45° gives maximum height; 90° does.",
      ],
      examTips: [
        "These formulas assume launch and landing at the same level.",
        "Prove complementary-angle ranges using $\\sin 2\\theta$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "projectile-range.p-complementary",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "With the same speed of projection, which pair of angles gives the same horizontal range?",
      "options": [
        {
          "text": "30° and 60°",
          "correct": true,
          "feedback": "Complementary angles give the same $\\sin 2\\theta$."
        },
        {
          "text": "20° and 40°",
          "feedback": "The angles must add up to 90°."
        },
        {
          "text": "30° and 45°",
          "feedback": "45° gives the maximum range; 30° gives less."
        },
        {
          "text": "45° and 90°",
          "feedback": "At 90° the range is zero."
        }
      ]
    },
    {
      "id": "projectile-range.p-max-throw",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A cricketer can throw a ball at most 80 m on level ground. At what angle does this happen, and what is the speed of the throw? Take $g = 10$ m s⁻².",
      "modelAnswer": "The range $R = u^2\\sin 2\\theta/g$ is greatest when $\\sin 2\\theta = 1$, so the angle is 45°.\nThen $80 = u^2/10$, so the speed of the throw is $u = \\sqrt{800} \\approx 28.3$ m s⁻¹."
    },
    {
      "id": "projectile-range.p-three-formulas",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A projectile is launched from level ground with speed $u$ at angle $\\theta$. Write the expressions for its time of flight, maximum height and horizontal range.",
      "modelAnswer": "The time of flight is $T = \\dfrac{2u\\sin\\theta}{g}$.\nThe maximum height reached is $H = \\dfrac{u^2\\sin^2\\theta}{2g}$.\nThe horizontal range is $R = \\dfrac{u^2\\sin 2\\theta}{g}$."
    },
    {
      "id": "projectile-range.p-kick-30",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A football is kicked at 20 m s⁻¹ at 30° above the horizontal. Find its time of flight, maximum height and range. Take $g = 10$ m s⁻².",
      "modelAnswer": "Using $T = 2u\\sin\\theta/g$, the time of flight is $2 \\times 20 \\times 0.5/10 = 2$ s.\nUsing $H = u^2\\sin^2\\theta/2g$, the maximum height is $400 \\times 0.25/20 = 5$ m.\nUsing $R = u^2\\sin 2\\theta/g$, the range is $400 \\times 0.866/10 \\approx 34.6$ m."
    },
    {
      "id": "projectile-range.p-h-equals-r",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "At what angle of projection is the maximum height of a projectile equal to its horizontal range?",
      "modelAnswer": "Setting the maximum height equal to the range gives $\\dfrac{u^2\\sin^2\\theta}{2g} = \\dfrac{2u^2\\sin\\theta\\cos\\theta}{g}$.\nCancelling the common factor $u^2\\sin\\theta/g$ on both sides leaves $\\tfrac12\\sin\\theta = 2\\cos\\theta$, so $\\tan\\theta = 4$.\nTherefore the angle of projection is $\\theta = \\tan^{-1}4 \\approx 76^\\circ$."
    },
    {
      "id": "projectile-range.p-derive-thr",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "A projectile is launched from level ground with speed $u$ at angle $\\theta$ to the horizontal. Derive its time of flight, maximum height and horizontal range, and show that the range is greatest at 45°.",
      "modelAnswer": "Resolve the launch velocity into $u\\cos\\theta$ horizontally (constant) and $u\\sin\\theta$ vertically (decelerated by $g$).\nThe vertical velocity becomes zero at the top after $u\\sin\\theta/g$, so the time of flight is $T = 2u\\sin\\theta/g$.\nUsing $v^2 = u^2 - 2gH$ for the vertical motion, the maximum height is $H = u^2\\sin^2\\theta/2g$.\nThe range is the horizontal velocity times the time of flight: $R = u\\cos\\theta \\times 2u\\sin\\theta/g = u^2\\sin 2\\theta/g$.\nSince $\\sin 2\\theta$ is at most 1, when $2\\theta = 90^\\circ$, the range is greatest at $\\theta = 45^\\circ$, where $R_{max} = u^2/g$."
    },
    {
      "id": "projectile-range.p-javelin",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A javelin is thrown at 25 m s⁻¹ at 37° to the horizontal ($\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$). Find (a) the time of flight, (b) the maximum height, (c) the range, (d) its velocity at the highest point, (e) the range if thrown at 45° with the same speed. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) The time of flight is $T = 2 \\times 25 \\times 0.6/10 = 3$ s.\n(b) The maximum height is $H = (25 \\times 0.6)^2/(2 \\times 10) = 225/20 = 11.25$ m.\n(c) The range is the horizontal velocity times the time: $R = 25 \\times 0.8 \\times 3 = 60$ m.\n(d) At the highest point the velocity is horizontal and equal to $25 \\times 0.8 = 20$ m s⁻¹.\n(e) At 45° the range would be the maximum, $u^2/g = 625/10 = 62.5$ m."
    },
    {
      "id": "projectile-range.p-clear-wall",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A ball is thrown from the ground so that it just clears a 10 m high wall 20 m away, at the highest point of its path. Find (a) its vertical and horizontal launch velocity, (b) its launch speed and angle, (c) how far beyond the thrower it lands. Take $g = 10$ m s⁻².",
      "modelAnswer": "The highest point is 10 m up, so the vertical launch velocity is $\\sqrt{2gH} = \\sqrt{200} \\approx 14.1$ m s⁻¹.\nThe time to reach the top is $14.1/10 \\approx 1.41$ s, during which the ball moves 20 m sideways.\nSo the horizontal launch velocity is $20/1.41 \\approx 14.1$ m s⁻¹.\nBoth components are equal, so the ball is launched at 45° with speed $\\sqrt{2} \\times 14.1 = 20$ m s⁻¹.\nThe path is symmetric about the top, so the ball lands $2 \\times 20 = 40$ m from the thrower.",
      "figure": {
        "alt": "Path of a ball thrown from the origin: a parabola rising to its highest point, 10 m up, exactly above a 10 m high wall at x = 20 m, and landing at x = 40 m.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x (m)",
              "max": 44,
              "ticks": [
                10,
                20,
                30,
                40
              ]
            },
            "y": {
              "label": "y (m)",
              "max": 13,
              "ticks": [
                5,
                10
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    10,
                    7.5
                  ],
                  [
                    20,
                    10
                  ],
                  [
                    30,
                    7.5
                  ],
                  [
                    40,
                    0
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    20,
                    0
                  ],
                  [
                    20,
                    10
                  ]
                ],
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  20,
                  10
                ],
                "text": "wall top"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "projectile-range.p-ar-30-60",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Projectiles launched at 30° and 60° with the same speed have the same range.\n**Reason (R):** Projectiles launched at 30° and 60° with the same speed stay in the air for the same time.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. The 60° throw stays up longer; the ranges match because $\\sin 2\\theta$ is equal."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. The 60° throw stays up longer; the ranges match because $\\sin 2\\theta$ is equal."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "projectile-range.p-ar-45-top",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** For a given speed, the horizontal range of a projectile is greatest at 45°.\n**Reason (R):** At the highest point of the path, the vertical component of velocity is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true but unrelated: the 45° result comes from $\\sin 2\\theta = 1$."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "projectile-range.p-case-53",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A football is kicked from the ground at 20 m s⁻¹ at 53° above the horizontal ($\\sin 53^\\circ = 0.8$, $\\cos 53^\\circ = 0.6$). Its path is shown. Take $g = 10$ m s⁻² and ignore air resistance.",
      "parts": [
        {
          "kind": "mcq",
          "id": "projectile-range.p-case-53-1",
          "question": "The horizontal and vertical components of its launch velocity are",
          "options": [
            {
              "text": "16 m s⁻¹ and 12 m s⁻¹",
              "feedback": "Horizontal uses cos, vertical uses sin."
            },
            {
              "text": "10 m s⁻¹ each",
              "feedback": "Use the given sin and cos."
            },
            {
              "text": "12 m s⁻¹ and 16 m s⁻¹",
              "correct": true,
              "feedback": "$20 \\times 0.6$ and $20 \\times 0.8$."
            },
            {
              "text": "20 m s⁻¹ and 0",
              "feedback": "The launch is at an angle, so both components exist."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "projectile-range.p-case-53-2",
          "question": "Its time of flight is",
          "options": [
            {
              "text": "4 s",
              "feedback": "$2u\\sin\\theta/g = 3.2$ s."
            },
            {
              "text": "2.4 s",
              "feedback": "Use the vertical component, 16 m s⁻¹."
            },
            {
              "text": "1.6 s",
              "feedback": "That's the time to the top only."
            },
            {
              "text": "3.2 s",
              "correct": true,
              "feedback": "$2 \\times 16/10$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "projectile-range.p-case-53-3",
          "question": "Its maximum height is",
          "options": [
            {
              "text": "16 m",
              "feedback": "$256/20 = 12.8$."
            },
            {
              "text": "25.6 m",
              "feedback": "Use $u_y^2/2g$."
            },
            {
              "text": "7.2 m",
              "feedback": "That uses the horizontal component."
            },
            {
              "text": "12.8 m",
              "correct": true,
              "feedback": "$16^2/20$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "projectile-range.p-case-53-4",
          "question": "Its horizontal range is",
          "options": [
            {
              "text": "19.2 m",
              "feedback": "That's where it reaches the top."
            },
            {
              "text": "51.2 m",
              "feedback": "Range = horizontal velocity × time of flight."
            },
            {
              "text": "40 m",
              "feedback": "That would be the 45° range."
            },
            {
              "text": "38.4 m",
              "correct": true,
              "feedback": "$12 \\times 3.2$."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Path of the football: a parabola from the origin, highest point 12.8 m at x = 19.2 m, landing at x = 38.4 m.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x (m)",
              "max": 42,
              "ticks": [
                10,
                20,
                30,
                40
              ]
            },
            "y": {
              "label": "y (m)",
              "max": 15,
              "ticks": [
                5,
                10
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    9.6,
                    9.6
                  ],
                  [
                    19.2,
                    12.8
                  ],
                  [
                    28.8,
                    9.6
                  ],
                  [
                    38.4,
                    0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "projectile-range.p-case-30-60",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Two balls are thrown from the same point on level ground with the same speed of 20 m s⁻¹, one at 30° and the other at 60° to the horizontal. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "projectile-range.p-case-30-60-1",
          "question": "Their horizontal ranges are",
          "options": [
            {
              "text": "34.6 m and 20 m",
              "feedback": "Complementary angles give equal ranges."
            },
            {
              "text": "10 m and 30 m",
              "feedback": "Use $R = u^2\\sin 2\\theta/g$."
            },
            {
              "text": "equal, about 34.6 m each",
              "correct": true,
              "feedback": "$\\sin 60^\\circ = \\sin 120^\\circ$."
            },
            {
              "text": "40 m each",
              "feedback": "40 m is the 45° maximum."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "projectile-range.p-case-30-60-2",
          "question": "The ratio of their maximum heights (30° : 60°) is",
          "options": [
            {
              "text": "1 : √3",
              "feedback": "That is the ratio of the flight times."
            },
            {
              "text": "1 : 2",
              "feedback": "Heights depend on $\\sin^2\\theta$."
            },
            {
              "text": "1 : 1",
              "feedback": "The steeper throw goes higher."
            },
            {
              "text": "1 : 3",
              "correct": true,
              "feedback": "$\\sin^2 30^\\circ : \\sin^2 60^\\circ = \\tfrac14 : \\tfrac34$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "projectile-range.p-case-30-60-3",
          "question": "The ratio of their times of flight (30° : 60°) is",
          "options": [
            {
              "text": "√3 : 1",
              "feedback": "The 30° ball lands first."
            },
            {
              "text": "1 : √3",
              "correct": true,
              "feedback": "$\\sin 30^\\circ : \\sin 60^\\circ$."
            },
            {
              "text": "1 : 1",
              "feedback": "The steeper throw stays up longer."
            },
            {
              "text": "1 : 3",
              "feedback": "Time depends on $\\sin\\theta$, not its square."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "projectile-range.p-case-30-60-4",
          "question": "Which ball lands first?",
          "options": [
            {
              "text": "Both together",
              "feedback": "Their ranges match, but not their times."
            },
            {
              "text": "The one thrown at 30°",
              "correct": true,
              "feedback": "It has the smaller vertical velocity, so a shorter flight."
            },
            {
              "text": "The one thrown at 60°",
              "feedback": "It goes higher, so it stays up longer."
            },
            {
              "text": "It depends on their masses",
              "feedback": "Mass doesn't affect projectile motion here."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
