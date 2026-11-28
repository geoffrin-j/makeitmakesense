import type { Topic } from "../../schema";
import { ar } from "../shared";

export const equilibrium: Topic = {
  id: "equilibrium",
  title: "Equilibrium of a particle",
  summary: "A street light hangs from two wires. Three forces, perfectly balanced: they close into a triangle.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A lantern hangs from a hook, perfectly still. Three forces act on its knot: two string tensions and the lantern's weight."],
      question: {
        kind: "mcq",
        id: "equilibrium.lantern",
        question: "What must be true of those three forces?",
        options: [
          { text: "Their vector sum is zero", correct: true, feedback: "Yes. Nothing is accelerating, so by the second law the net force is zero." },
          { text: "They must all be equal", feedback: "They can have different sizes. What matters is that, added as vectors, they cancel." },
          { text: "The two tensions must each equal the weight", feedback: "Not in general. Their vector sum must cancel the weight, which depends on the angles." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Equilibrium doesn't mean no forces act. It means the forces add up to zero, so the velocity doesn't change. Draw three such forces head to tail and the last arrow ends exactly where the first began.",
      ],
    },
    {
      type: "name-it",
      term: "Equilibrium of a particle",
      statement:
        "A particle is in equilibrium when the net external force on it is zero; it is then at rest or moving uniformly. Two forces must be equal and opposite. Three forces must form a **closed triangle** when drawn head to tail; $n$ forces, a closed polygon. In components:",
      formula: "\\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum F_z = 0",
    },
    {
      type: "chat",
      messages: [
        "The method: draw a **free-body diagram** of one body or point, showing only the forces **on** it. Then set the sums of the x- and y-components to zero.",
      ],
    },
    {
      type: "predict",
      messages: [
        "A 6 kg mass hangs from a rope. A horizontal 50 N force pulls the midpoint P of the rope sideways ($g = 10$ m s⁻²). At P: upper rope tension $T_1$ at angle $\\theta$ to the vertical, lower rope tension 60 N down, and 50 N sideways.",
      ],
      question: {
        kind: "mcq",
        id: "equilibrium.rope",
        question: "What is $\\tan\\theta$?",
        options: [
          { text: "5/6", correct: true, feedback: "Yes. $T_1\\cos\\theta = 60$ and $T_1\\sin\\theta = 50$, so $\\tan\\theta = 5/6$, $\\theta \\approx 40°$." },
          { text: "6/5", feedback: "That's upside down. The sideways component (50) goes with $\\sin\\theta$, the vertical (60) with $\\cos\\theta$." },
          { text: "50/6", feedback: "Use the weight in newtons: $6 \\times 10 = 60$ N." },
        ],
      },
      after: ["The answer doesn't depend on the rope's length or where along it the 50 N is applied."],
    },
    {
      type: "trap",
      messages: ["A ceiling fan spins steadily, and a car cruises at a constant 60 km/h on a straight road."],
      question: {
        kind: "mcq",
        id: "equilibrium.moving",
        question: "Is the car in translational equilibrium?",
        options: [
          { text: "Yes: constant velocity means zero net force", correct: true, feedback: "Yes. Equilibrium means no acceleration, not no motion." },
          { text: "No, it's moving", feedback: "Equilibrium is about net force. Uniform motion in a straight line needs zero net force, just like rest." },
        ],
      },
      after: ["A full body also needs zero net torque to be in equilibrium. That comes in rotational motion."],
    },
    {
      type: "worked",
      problem: "A 2 kg lantern hangs from two strings, each making 30° with the horizontal. Find the tension in each. ($g = 10$ m s⁻²)",
      steps: [
        "Free-body diagram of the knot: weight 20 N down, and two tensions $T$, up and out at 30° above the horizontal on each side.",
        "Horizontal: $T\\cos 30°$ to the left balances $T\\cos 30°$ to the right. By symmetry both tensions are equal.",
        "Vertical: the two upward parts hold the weight: $2T\\sin 30° = 20$, so $T = 20$ N.",
        "Make the strings flatter and $\\sin\\theta$ shrinks, so $T$ grows: at 5° each would need about 115 N. A heavy load can never hang from a perfectly straight horizontal line.",
      ],
      answer: "20 N in each string, equal to the lantern's weight.",
    },
    {
      type: "explain-it",
      id: "equilibrium.explain-triangle",
      prompt: "Why can three forces in equilibrium be represented by the sides of a triangle taken in order?",
      modelAnswer:
        "In equilibrium $\\vec F_1 + \\vec F_2 + \\vec F_3 = 0$. Placing the vectors head to tail (triangle law), the sum is the arrow from the first tail to the last head. Since the sum is zero, the last head comes back to the first tail, so the three arrows form a closed triangle. Equivalently, the resultant of any two forces is equal and opposite to the third.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "equilibrium.exam-condition",
          question: "What is the condition for the equilibrium of a particle?",
          modelAnswer: "The net (vector sum of all) external forces on it must be zero.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "equilibrium.exam-ar-uniform",
          question:
            "**Assertion (A):** A body moving with uniform velocity is in equilibrium.\n**Reason (R):** For a body in equilibrium, the net external force is zero.",
          options: ar(0, [
            "Correct.",
            "R explains A: uniform velocity means zero acceleration, so zero net force.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "equilibrium.exam-rope",
          question:
            "A 6 kg mass hangs by a rope from the ceiling. A horizontal force of 50 N at the rope's midpoint holds it so the upper part makes angle $\\theta$ with the vertical. Find $\\theta$ and the tension in the upper part. ($g = 10$ m s⁻²)",
          modelAnswer:
            "Lower rope: $T_2 = 60$ N. At the midpoint: $T_1\\cos\\theta = 60$, $T_1\\sin\\theta = 50$.\n$\\tan\\theta = 5/6$, $\\theta \\approx 40°$. $T_1 = \\sqrt{60^2 + 50^2} \\approx 78$ N.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "equilibrium.exam-three",
          question: "Forces of 3 N, 4 N and $F$ keep a particle in equilibrium. Which value of $F$ is NOT possible?",
          options: [
            { text: "8 N", correct: true, feedback: "Yes. $F$ must equal the resultant of 3 N and 4 N, which lies between 1 N and 7 N." },
            { text: "5 N", feedback: "Possible: if 3 N and 4 N are at right angles, their resultant is 5 N." },
            { text: "1 N", feedback: "Possible: 3 N and 4 N in opposite directions give 1 N." },
            { text: "7 N", feedback: "Possible: 3 N and 4 N in the same direction give 7 N." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Equilibrium of a particle", meaning: "Net external force is zero, so the particle stays at rest or moves with constant velocity." },
      ],
      formulas: [
        { tex: "\\sum F_x = 0,\\quad \\sum F_y = 0", note: "Conditions for equilibrium (2D)." },
        { tex: "\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}", note: "Lami's theorem: three concurrent forces in equilibrium." },
      ],
      points: [
        "Three forces in equilibrium form a closed triangle.",
        "Resolve along convenient axes (along and perpendicular to a slope).",
        "Tension in a light string is the same throughout.",
      ],
      mistakes: [
        "Don't forget to resolve tensions into components.",
        "Don't assume a moving body can't be in equilibrium; constant velocity counts.",
        "Don't use the angle with the wrong axis in Lami's theorem: use the angle opposite each force.",
      ],
      examTips: [
        "Draw the free-body diagram with angles marked.",
        "Check by substituting your answers back.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "equilibrium.p-three-forces",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A particle is in equilibrium under three forces. Which statement must be true?",
      "options": [
        {
          "text": "Each force is zero",
          "feedback": "The forces can be large; only their sum must be zero."
        },
        {
          "text": "Two of the forces are equal",
          "feedback": "The three forces can all be different, as long as they form a closed triangle."
        },
        {
          "text": "The vector sum of the three forces is zero",
          "correct": true,
          "feedback": "That is the condition for equilibrium of a particle."
        },
        {
          "text": "The particle is at rest",
          "feedback": "It can also move with constant velocity."
        }
      ]
    },
    {
      "id": "equilibrium.p-conditions",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the condition for the equilibrium of a particle acted on by several forces, in vector and in component form.",
      "modelAnswer": "In vector form, the vector sum of all the forces must be zero: $\\vec F_1 + \\vec F_2 + \\cdots = 0$.\nIn component form, the sum of the x-components and the sum of the y-components must each be zero: $\\sum F_x = 0$ and $\\sum F_y = 0$."
    },
    {
      "id": "equilibrium.p-two-strings",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 6 kg mass hangs from two strings, each making 30° with the vertical. Find the tension in each string. Take $g = 10$ m s⁻².",
      "modelAnswer": "By symmetry the two tensions are equal, and their vertical components support the weight: $2T\\cos 30^\\circ = 60$ N.\nSo the tension in each string is $T = 60/(2 \\times 0.866) \\approx 34.6$ N.",
      "figure": {
        "alt": "A 6 kg mass hangs from two strings, each making 30° with the vertical, symmetrically.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "line": [
                  5,
                  20,
                  255,
                  20
                ]
              },
              {
                "line": [
                  83.8,
                  20,
                  130,
                  100
                ],
                "accent": true
              },
              {
                "text": "T",
                "at": [
                  96.9,
                  60.0
                ],
                "anchor": "end"
              },
              {
                "line": [
                  176.2,
                  20,
                  130,
                  100
                ],
                "accent": true
              },
              {
                "text": "T",
                "at": [
                  161.1,
                  60.0
                ]
              },
              {
                "line": [
                  130,
                  100,
                  130,
                  126
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    116,
                    126
                  ],
                  [
                    144,
                    126
                  ],
                  [
                    144,
                    152
                  ],
                  [
                    116,
                    152
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "6 kg",
                "at": [
                  148,
                  145
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "equilibrium.p-incline-hold",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A 10 kg block rests on a smooth incline of 30°, held in place by a horizontal force $F$. Find $F$. Take $g = 10$ m s⁻².",
      "modelAnswer": "Resolving along the incline, the component of the horizontal force up the slope must balance the component of the weight down the slope: $F\\cos 30^\\circ = mg\\sin 30^\\circ$.\nSolving this gives the horizontal force $F = mg\\tan 30^\\circ = 100 \\times 0.577 \\approx 57.7$ N.",
      "figure": {
        "alt": "A 10 kg block on a smooth 30° incline, held still by a horizontal force F pushing it towards the slope.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 170,
            "items": [
              {
                "poly": [
                  [
                    20,
                    150
                  ],
                  [
                    200,
                    150
                  ],
                  [
                    200,
                    46.07695154586739
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    110.0,
                    98.0
                  ],
                  [
                    136.0,
                    83.0
                  ],
                  [
                    121.0,
                    57.1
                  ],
                  [
                    95.0,
                    72.1
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "10 kg",
                "at": [
                  96.5,
                  49.6
                ],
                "anchor": "end"
              },
              {
                "text": "30°",
                "at": [
                  54,
                  144
                ]
              },
              {
                "line": [
                  59.5,
                  77.5,
                  101.5,
                  77.5
                ],
                "arrow": true
              },
              {
                "text": "F",
                "at": [
                  57.5,
                  71.5
                ],
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "equilibrium.p-picture",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 4 kg picture hangs from a nail by a string, with each half of the string at 60° to the vertical. Find the tension. What happens to the tension if a shorter string makes the angle larger?",
      "modelAnswer": "Each half pulls up with a vertical component $T\\cos 60^\\circ$, and together they hold the weight: $2T\\cos 60^\\circ = 40$ N.\nSo the tension is $T = 40$ N, equal to the full weight.\nA shorter string makes the angle with the vertical larger, so $\\cos$ is smaller and the tension increases."
    },
    {
      "id": "equilibrium.p-two-angles",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 5 kg mass hangs from two strings attached to a ceiling; one makes 30° and the other 60° with the ceiling. Find the tensions. Take $g = 10$ m s⁻².",
      "modelAnswer": "Horizontally the pulls balance: $T_1\\cos 30^\\circ = T_2\\cos 60^\\circ$, so $T_2 = \\sqrt 3\\,T_1$.\nVertically they hold the weight: $T_1\\sin 30^\\circ + T_2\\sin 60^\\circ = 50$, which becomes $0.5T_1 + 1.5T_1 = 50$.\nSo the string at 30° has tension $T_1 = 25$ N and the string at 60° has $T_2 \\approx 43.3$ N.",
      "figure": {
        "alt": "A 5 kg mass hangs from two strings fixed to the ceiling: the left string makes 30° with the ceiling and the right string makes 60° with it.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "line": [
                  5,
                  20,
                  255,
                  20
                ]
              },
              {
                "line": [
                  20.0,
                  20,
                  130,
                  83.50852961085882
                ],
                "accent": true
              },
              {
                "text": "T₁",
                "at": [
                  65.0,
                  51.8
                ],
                "anchor": "end"
              },
              {
                "line": [
                  166.7,
                  20,
                  130,
                  83.50852961085882
                ],
                "accent": true
              },
              {
                "text": "T₂",
                "at": [
                  156.3,
                  51.8
                ]
              },
              {
                "line": [
                  130,
                  83.5,
                  130,
                  109.5
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    116,
                    109.5
                  ],
                  [
                    144,
                    109.5
                  ],
                  [
                    144,
                    135.5
                  ],
                  [
                    116,
                    135.5
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "5 kg",
                "at": [
                  148,
                  128.5
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "equilibrium.p-pulled-aside",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A 10 kg mass hangs from a rope. A horizontal force $F$ pulls it aside until the rope makes 30° with the vertical. (a) Draw the forces. (b) Find $F$ and the tension. (c) What happens to both as the angle increases? Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) Three forces act on the mass: its weight of 100 N downwards, the horizontal pull $F$, and the tension $T$ along the rope.\n(b) Vertically, the tension's component holds the weight: $T\\cos 30^\\circ = 100$, so $T \\approx 115.5$ N.\nHorizontally, its component balances the pull: $F = T\\sin 30^\\circ = 100\\tan 30^\\circ \\approx 57.7$ N.\n(c) As the angle increases, $\\tan\\theta$ grows, so the pull $F$ needed increases.\n$1/\\cos\\theta$ also grows, so the tension in the rope increases too."
    },
    {
      "id": "equilibrium.p-lami",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) State Lami's theorem. (b) A 100 N weight hangs from two strings at right angles to each other, making 30° and 60° with the vertical. Use Lami's theorem to find the tensions.",
      "modelAnswer": "(a) Lami's theorem: if three forces acting at a point keep it in equilibrium, each force is proportional to the sine of the angle between the other two.\n(b) The angle between the two strings is 90°.\nThe weight makes 150° with the string at 30° and 120° with the string at 60°.\nThe tension in the string at 30° is $T_1 = 100\\sin 120^\\circ/\\sin 90^\\circ \\approx 86.6$ N.\nThe tension in the string at 60° is $T_2 = 100\\sin 150^\\circ/\\sin 90^\\circ = 50$ N.",
      "figure": {
        "alt": "A 100 N weight hangs from two strings at right angles to each other; the left string makes 30° with the vertical and the right string 60° with the vertical.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "line": [
                  5,
                  20,
                  255,
                  20
                ]
              },
              {
                "line": [
                  93.3,
                  20,
                  130,
                  83.50852961085882
                ],
                "accent": true
              },
              {
                "text": "T₁",
                "at": [
                  101.7,
                  51.8
                ],
                "anchor": "end"
              },
              {
                "line": [
                  240.0,
                  20,
                  130,
                  83.50852961085882
                ],
                "accent": true
              },
              {
                "text": "T₂",
                "at": [
                  193.0,
                  51.8
                ]
              },
              {
                "line": [
                  130,
                  83.5,
                  130,
                  109.5
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    116,
                    109.5
                  ],
                  [
                    144,
                    109.5
                  ],
                  [
                    144,
                    135.5
                  ],
                  [
                    116,
                    135.5
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "100 N",
                "at": [
                  148,
                  128.5
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "equilibrium.p-ar-constant-v",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A body moving with constant velocity is in equilibrium.\n**Reason (R):** The net force on a body moving with constant velocity is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Equilibrium means zero net force."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the reason."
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
      "id": "equilibrium.p-ar-3-4-8",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Forces of 3 N, 4 N and 8 N acting at a point can keep it in equilibrium.\n**Reason (R):** Any three forces can be arranged to form a closed triangle.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: 8 N is more than 3 + 4 N, so no closed triangle is possible."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: the largest force must not exceed the sum of the other two."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "equilibrium.p-case-hanging",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 20 N lamp hangs from two equal strings, each making 60° with the vertical, as shown.",
      "parts": [
        {
          "kind": "mcq",
          "id": "equilibrium.p-case-hanging-1",
          "question": "For vertical balance, $2T\\cos 60^\\circ$ equals",
          "options": [
            {
              "text": "10 N",
              "feedback": "Together they hold the full 20 N."
            },
            {
              "text": "0",
              "feedback": "They must hold the lamp up."
            },
            {
              "text": "40 N",
              "feedback": "They balance the weight, 20 N."
            },
            {
              "text": "20 N",
              "correct": true,
              "feedback": "The vertical components hold the weight."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equilibrium.p-case-hanging-2",
          "question": "The tension in each string is",
          "options": [
            {
              "text": "10 N",
              "feedback": "Each vertical component is only half of $T$."
            },
            {
              "text": "20 N",
              "correct": true,
              "feedback": "$2T \\times 0.5 = 20$."
            },
            {
              "text": "40 N",
              "feedback": "$T\\cos 60^\\circ = 10$, so $T = 20$."
            },
            {
              "text": "11.5 N",
              "feedback": "Use $\\cos 60^\\circ = 0.5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equilibrium.p-case-hanging-3",
          "question": "The horizontal components of the two tensions",
          "options": [
            {
              "text": "add up to 20 N",
              "feedback": "They point in opposite directions."
            },
            {
              "text": "cancel each other",
              "correct": true,
              "feedback": "They are equal and opposite."
            },
            {
              "text": "hold up the lamp",
              "feedback": "Only vertical components do that."
            },
            {
              "text": "are zero",
              "feedback": "Each is $T\\sin 60^\\circ$, not zero."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "equilibrium.p-case-hanging-4",
          "question": "If the strings are made more nearly horizontal, the tension",
          "options": [
            {
              "text": "decreases",
              "feedback": "The vertical parts shrink, so $T$ must grow."
            },
            {
              "text": "increases",
              "correct": true,
              "feedback": "Smaller vertical components need larger tension."
            },
            {
              "text": "becomes zero",
              "feedback": "The lamp would fall."
            },
            {
              "text": "stays the same",
              "feedback": "It depends on the angle."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A 20 N lamp hangs from two equal strings, each making 60° with the vertical.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
            "items": [
              {
                "line": [
                  5,
                  20,
                  255,
                  20
                ]
              },
              {
                "line": [
                  20.0,
                  20,
                  130,
                  83.50852961085882
                ],
                "accent": true
              },
              {
                "text": "T",
                "at": [
                  65.0,
                  51.8
                ],
                "anchor": "end"
              },
              {
                "line": [
                  240.0,
                  20,
                  130,
                  83.50852961085882
                ],
                "accent": true
              },
              {
                "text": "T",
                "at": [
                  193.0,
                  51.8
                ]
              },
              {
                "line": [
                  130,
                  83.5,
                  130,
                  109.5
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    116,
                    109.5
                  ],
                  [
                    144,
                    109.5
                  ],
                  [
                    144,
                    135.5
                  ],
                  [
                    116,
                    135.5
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "20 N",
                "at": [
                  148,
                  128.5
                ]
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
