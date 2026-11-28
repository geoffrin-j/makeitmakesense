import type { Topic } from "../../schema";
import { ar } from "../shared";

export const rigidEquilibrium: Topic = {
  id: "rigid-equilibrium",
  title: "Equilibrium of a rigid body",
  summary: "A light child can balance a heavy one on a see-saw. Just sit farther from the middle.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A 20 kg child and a 40 kg child want to balance on a see-saw. The 40 kg child sits 1 m from the pivot."],
      question: {
        kind: "mcq",
        id: "rigid-equilibrium.seesaw",
        question: "Where should the 20 kg child sit?",
        options: [
          { text: "2 m from the pivot, on the other side", correct: true, feedback: "Yes. $40 \\times 1 = 20 \\times 2$: the turning effects balance." },
          { text: "1 m from the pivot", feedback: "Then the heavier child's turning effect wins. Half the weight needs twice the distance." },
          { text: "0.5 m from the pivot", feedback: "Closer makes it worse. The lighter child needs a bigger lever arm." },
        ],
      },
    },
    {
      type: "visual",
      visual: "lever-balance",
      caption: "Move the lighter child along the see-saw. It balances when the anticlockwise and clockwise moments are equal.",
    },
    {
      type: "name-it",
      term: "Equilibrium of a rigid body",
      statement:
        "A rigid body is in mechanical equilibrium when (1) the net external **force** is zero (translational equilibrium) and (2) the net external **torque** is zero (rotational equilibrium). Either can hold without the other.",
      formula: "\\sum\\vec F = 0, \\qquad \\sum\\vec\\tau = 0",
    },
    {
      type: "derivation",
      title: "Principle of moments",
      steps: [
        "A light lever rests on a fulcrum: load $F_1$ at distance $d_1$ on one side, effort $F_2$ at distance $d_2$ on the other.",
        "In rotational equilibrium the total torque about the fulcrum is zero, so the anticlockwise and clockwise moments are equal: $d_1F_1 = d_2F_2$.",
        "Load arm × load = effort arm × effort. Mechanical advantage $= \\frac{F_1}{F_2} = \\frac{d_2}{d_1}$: a long effort arm lets a small effort lift a big load.",
      ],
      result: "d_1F_1 = d_2F_2",
    },
    {
      type: "trap",
      messages: ["You turn a steering wheel with both hands: equal and opposite forces at opposite ends of a diameter. This is a **couple**."],
      question: {
        kind: "mcq",
        id: "rigid-equilibrium.couple",
        question: "Is the wheel in equilibrium?",
        options: [
          {
            text: "Translational yes, rotational no: it starts to turn",
            correct: true,
            feedback: "Yes. The forces cancel (no net force), but their torques add up. A couple produces rotation without translation.",
          },
          { text: "Yes, the forces cancel", feedback: "The forces cancel, so it won't move sideways. But their torques both turn it the same way." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Principle of moments** for a lever in equilibrium: load × load arm = effort × effort arm. The ratio load/effort is the **mechanical advantage**; a long effort arm gives MA > 1.",
        "The **centre of gravity** is the point where the total gravitational torque is zero, so a body balances when supported there. In uniform gravity it coincides with the centre of mass.",
      ],
    },
    {
      type: "predict",
      messages: [
        "A 70 cm, 4.00 kg uniform bar rests on knife-edges 10 cm from each end. A 6.00 kg load hangs 30 cm from end A.",
        "The load is 5 cm from the bar's middle, on A's side. Total weight is $10g$ = 98 N.",
      ],
      question: {
        kind: "mcq",
        id: "rigid-equilibrium.knife",
        question: "Which knife-edge pushes up harder?",
        options: [
          { text: "The one nearer A (about 55 N vs 43 N)", correct: true, feedback: "Yes. The load is on A's side, so that support carries more. Moments about the middle give $R_1 - R_2 = 1.2g$." },
          { text: "They're equal, 49 N each", feedback: "Only if the load were at the middle. It's 5 cm towards A." },
          { text: "The one nearer B", feedback: "The load is nearer A, so the support near A takes more of it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the push from each knife-edge for the 70 cm, 4.00 kg bar with a 6.00 kg load 30 cm from end A. The knife-edges are 10 cm from each end. ($g = 9.8$ m s⁻²)",
      steps: [
        "Measure from A. Knife-edges at 10 cm and 60 cm. Bar's weight $4g$ acts at its middle, 35 cm; the load $6g$ at 30 cm.",
        "Take torques about the knife-edge at 10 cm, so its push drops out: $R_2 \\times 50 = 4g \\times 25 + 6g \\times 20 = 220g$. So $R_2 = 4.4g \\approx 43$ N.",
        "Forces balance: $R_1 + R_2 = 10g$, so $R_1 = 5.6g \\approx 55$ N.",
      ],
      answer: "About 55 N at the edge near A and 43 N at the other.",
    },
    {
      type: "explain-it",
      id: "rigid-equilibrium.explain-two",
      prompt: "Why does a rigid body need both zero net force and zero net torque to be in equilibrium? Give an example where one holds but not the other.",
      modelAnswer:
        "Zero net force means the centre of mass doesn't accelerate (no change in translation). Zero net torque means the angular momentum doesn't change (no change in rotation). A body can satisfy one without the other: a couple (equal, opposite forces not along the same line, as on a steering wheel) gives zero net force but non-zero torque, so the body starts rotating. A force through the centre of mass gives zero torque but non-zero force, so the body accelerates without turning.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "rigid-equilibrium.exam-couple",
          question: "What is a couple? What does it produce?",
          modelAnswer: "A pair of equal and opposite forces with different lines of action. It produces rotation without translation.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "rigid-equilibrium.exam-ar-cg",
          question:
            "**Assertion (A):** A body supported at its centre of gravity stays balanced.\n**Reason (R):** The total gravitational torque about the centre of gravity is zero.",
          options: ar(0, ["Correct.", "R explains A.", "R is true: that's the definition of CG.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "rigid-equilibrium.exam-bar",
          question:
            "A 70 cm, 4.00 kg uniform bar rests on knife-edges $K_1$, $K_2$, each 10 cm from an end. A 6.00 kg load hangs 30 cm from end A ($K_1$'s end). Find the reactions. ($g = 9.8$ m s⁻²)",
          modelAnswer:
            "Forces: $R_1 + R_2 = 10g = 98$ N.\nMoments about the centre G: $K_1G = K_2G = 25$ cm, load 5 cm from G on A's side. $-0.25R_1 + 0.05(6g) + 0.25R_2 = 0$, so $R_1 - R_2 = 1.2g = 11.76$ N.\nSolving: $R_1 \\approx 55$ N, $R_2 \\approx 43$ N.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "rigid-equilibrium.exam-ma",
          question: "A crowbar has its fulcrum 10 cm from the load and 90 cm from where you push. What is its mechanical advantage?",
          options: [
            { text: "9", correct: true, feedback: "Yes. MA = effort arm / load arm = 90/10 = 9." },
            { text: "1/9", feedback: "That's load arm / effort arm, inverted." },
            { text: "10", feedback: "Use the distances from the fulcrum: 90 cm and 10 cm." },
            { text: "80", feedback: "MA is a ratio of the arms, not a difference." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Mechanical equilibrium", meaning: "A rigid body is in mechanical equilibrium when both the net external force and the net external torque on it are zero." },
        { term: "Couple", meaning: "A pair of equal and opposite forces with different lines of action; it produces rotation without translation." },
        { term: "Principle of moments", meaning: "For a lever in equilibrium, the sum of clockwise moments about the fulcrum equals the sum of anticlockwise moments." },
        { term: "Centre of gravity", meaning: "The point about which the total gravitational torque on a body is zero." },
      ],
      formulas: [
        { tex: "\\sum\\vec F = 0,\\quad \\sum\\vec\\tau = 0", note: "Translational and rotational equilibrium." },
        { tex: "F_1 d_1 = F_2 d_2", note: "Principle of moments (lever).", units: "N m" },
      ],
      points: [
        "A couple: equal, opposite, non-collinear forces; zero net force, non-zero torque.",
        "Centre of gravity = CM in uniform $g$.",
        "Mechanical advantage of a lever = effort arm/load arm.",
      ],
      mistakes: [
        "Don't take moments about a point that leaves two unknowns.",
        "Don't call a couple's net force non-zero; it's zero.",
      ],
      examTips: [
        "Take moments about a point where an unknown force acts, to remove it.",
        "Include the weight of the beam at its CM.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "rigid-equilibrium.p-couple",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A couple applied to a rigid body produces",
      "options": [
        {
          "text": "zero force and zero torque",
          "feedback": "A couple does turn things."
        },
        {
          "text": "a net force and a torque",
          "feedback": "The two forces cancel."
        },
        {
          "text": "a net force but no torque",
          "feedback": "The forces cancel, but they don't share a line of action."
        },
        {
          "text": "zero net force and a non-zero torque",
          "correct": true,
          "feedback": "So it turns the body without moving it along."
        }
      ]
    },
    {
      "id": "rigid-equilibrium.p-seesaw",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 30 kg child sits 2 m from the pivot of a seesaw. Where must a 40 kg child sit on the other side to balance it?",
      "modelAnswer": "For balance, the clockwise and anticlockwise moments about the pivot must be equal: $30g \\times 2 = 40g \\times x$.\nSo the heavier child must sit $x = 1.5$ m from the pivot.",
      "figure": {
        "alt": "A seesaw balanced on a central pivot: a 30 kg child sits 2 m to the left of the pivot and a 40 kg child at an unknown distance x to the right.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 110,
            "items": [
              {
                "line": [
                  20,
                  50,
                  220,
                  50
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    120,
                    52
                  ],
                  [
                    108,
                    85
                  ],
                  [
                    132,
                    85
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  10,
                  85,
                  230,
                  85
                ]
              },
              {
                "circle": [
                  40,
                  38,
                  10
                ]
              },
              {
                "text": "30 kg",
                "at": [
                  40,
                  22
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  180,
                  38,
                  12
                ]
              },
              {
                "text": "40 kg",
                "at": [
                  180,
                  20
                ],
                "anchor": "middle"
              },
              {
                "text": "2 m",
                "at": [
                  80,
                  66
                ],
                "anchor": "middle"
              },
              {
                "text": "x",
                "at": [
                  150,
                  66
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "rigid-equilibrium.p-conditions",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State the conditions for the mechanical equilibrium of a rigid body. Explain each with an example.",
      "modelAnswer": "Translational equilibrium: the vector sum of all external forces must be zero, $\\sum\\vec F = 0$, so the centre of mass does not accelerate.\nRotational equilibrium: the vector sum of all external torques must be zero, $\\sum\\vec\\tau = 0$, so there is no angular acceleration.\nA balanced seesaw satisfies both: the support balances the weights, and the moments on either side are equal."
    },
    {
      "id": "rigid-equilibrium.p-beam",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A uniform beam 4 m long and of mass 20 kg rests on supports at its two ends. A 30 kg load hangs 1 m from the left end. Find the reaction at each support. Take $g = 10$ m s⁻².",
      "modelAnswer": "Taking moments about the left support: $R_{right} \\times 4 = 200 \\times 2 + 300 \\times 1 = 700$, so $R_{right} = 175$ N.\nFor vertical balance, the two reactions add up to the total weight of 500 N.\nSo the reaction at the left support is $R_{left} = 500 - 175 = 325$ N.",
      "figure": {
        "alt": "A uniform 4 m beam rests on supports at both ends; a 30 kg load hangs 1 m from the left end.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 130,
            "items": [
              {
                "poly": [
                  [
                    20,
                    50
                  ],
                  [
                    220,
                    50
                  ],
                  [
                    220,
                    62
                  ],
                  [
                    20,
                    62
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "poly": [
                  [
                    20,
                    62
                  ],
                  [
                    10,
                    90
                  ],
                  [
                    30,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "poly": [
                  [
                    220,
                    62
                  ],
                  [
                    210,
                    90
                  ],
                  [
                    230,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  70,
                  62,
                  70,
                  92
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    58,
                    92
                  ],
                  [
                    82,
                    92
                  ],
                  [
                    82,
                    114
                  ],
                  [
                    58,
                    114
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "30 kg",
                "at": [
                  86,
                  108
                ]
              },
              {
                "text": "1 m",
                "at": [
                  45,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "4 m, 20 kg",
                "at": [
                  140,
                  44
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "rigid-equilibrium.p-lever-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State the principle of moments. (b) What is a couple? Give an example. (c) A lever has an effort arm of 1.5 m and a load arm of 0.3 m. What effort lifts a 600 N load, and what is the mechanical advantage?",
      "modelAnswer": "(a) For a body in rotational equilibrium, the sum of clockwise moments about any point equals the sum of anticlockwise moments.\n(b) A couple is a pair of equal and opposite forces whose lines of action are different.\nIt has zero net force but a non-zero torque, as when we turn a steering wheel or a tap with two hands.\n(c) By the principle of moments, $E \\times 1.5 = 600 \\times 0.3$, so the effort needed is 120 N.\nThe mechanical advantage is load ÷ effort $= 600/120 = 5$."
    },
    {
      "id": "rigid-equilibrium.p-ladder",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A uniform ladder 5 m long and of mass 20 kg rests against a smooth wall with its foot 3 m from the wall on a rough floor. Find (a) the reaction of the wall, (b) the friction and normal force at the floor, (c) the least coefficient of friction needed. Take $g = 10$ m s⁻².",
      "modelAnswer": "The top of the ladder is $\\sqrt{5^2 - 3^2} = 4$ m up the wall; the smooth wall pushes horizontally, and the weight of 200 N acts at the middle, 1.5 m from the wall horizontally.\n(a) Taking moments about the foot: $N_{wall} \\times 4 = 200 \\times 1.5$, so the reaction of the wall is $N_{wall} = 75$ N.\n(b) Horizontally, floor friction balances the wall's push, so the friction is $f = 75$ N towards the wall.\nVertically, the floor's normal force supports the whole weight, $N_{floor} = 200$ N.\n(c) The ladder doesn't slip if $f \\le \\mu N_{floor}$, so the least coefficient of friction is $75/200 = 0.375$.",
      "figure": {
        "alt": "A 5 m ladder leans against a smooth vertical wall; its foot is 3 m from the wall on a rough floor, and its top is 4 m up the wall.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 180,
            "items": [
              {
                "line": [
                  10,
                  165,
                  190,
                  165
                ]
              },
              {
                "line": [
                  170,
                  10,
                  170,
                  165
                ]
              },
              {
                "line": [
                  80,
                  165,
                  170,
                  45
                ],
                "accent": true
              },
              {
                "text": "3 m",
                "at": [
                  125,
                  178
                ],
                "anchor": "middle"
              },
              {
                "text": "4 m",
                "at": [
                  176,
                  110
                ]
              },
              {
                "text": "5 m",
                "at": [
                  112,
                  100
                ],
                "anchor": "end"
              },
              {
                "line": [
                  80,
                  170,
                  170,
                  170
                ],
                "dashed": true,
                "thin": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "rigid-equilibrium.p-ar-two-conditions",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** For a rigid body to be in equilibrium, the net force on it must be zero.\n**Reason (R):** A body with zero net force can still rotate if there is a net torque.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it shows the force condition isn't enough; it doesn't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: a couple is an example."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "rigid-equilibrium.p-case-seesaw",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Two children balance a seesaw. A 30 kg child sits 2 m to the left of the pivot. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-seesaw-1",
          "question": "The anticlockwise moment of the 30 kg child is",
          "options": [
            {
              "text": "150 N m",
              "feedback": "300 × 2 = 600."
            },
            {
              "text": "60 N m",
              "feedback": "Multiply the weight (300 N) by 2 m."
            },
            {
              "text": "300 N m",
              "feedback": "Multiply by 2 m."
            },
            {
              "text": "600 N m",
              "correct": true,
              "feedback": "300 N × 2 m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-seesaw-2",
          "question": "A 40 kg child must sit this far to the right:",
          "options": [
            {
              "text": "2 m",
              "feedback": "The heavier child sits closer."
            },
            {
              "text": "1.5 m",
              "correct": true,
              "feedback": "600 ÷ 400."
            },
            {
              "text": "2.67 m",
              "feedback": "400x = 600."
            },
            {
              "text": "1 m",
              "feedback": "600 ÷ 400 = 1.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-seesaw-3",
          "question": "The upward force of the pivot is",
          "options": [
            {
              "text": "0",
              "feedback": "The pivot holds the seesaw up."
            },
            {
              "text": "100 N",
              "feedback": "300 + 400."
            },
            {
              "text": "300 N",
              "feedback": "Add both children's weights."
            },
            {
              "text": "700 N",
              "correct": true,
              "feedback": "It holds both weights."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-seesaw-4",
          "question": "The rule used to find the position is the",
          "options": [
            {
              "text": "conservation of momentum",
              "feedback": "Nothing is colliding."
            },
            {
              "text": "law of inertia",
              "feedback": "That's about motion with no force."
            },
            {
              "text": "work–energy theorem",
              "feedback": "This is a balance of moments."
            },
            {
              "text": "principle of moments",
              "correct": true,
              "feedback": "Clockwise moments = anticlockwise moments."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A seesaw on a central pivot: a 30 kg child 2 m to the left, a 40 kg child at distance x to the right.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 110,
            "items": [
              {
                "line": [
                  20,
                  50,
                  220,
                  50
                ],
                "accent": true
              },
              {
                "poly": [
                  [
                    120,
                    52
                  ],
                  [
                    108,
                    85
                  ],
                  [
                    132,
                    85
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  10,
                  85,
                  230,
                  85
                ]
              },
              {
                "circle": [
                  40,
                  38,
                  10
                ]
              },
              {
                "text": "30 kg",
                "at": [
                  40,
                  22
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  180,
                  38,
                  12
                ]
              },
              {
                "text": "40 kg",
                "at": [
                  180,
                  20
                ],
                "anchor": "middle"
              },
              {
                "text": "2 m",
                "at": [
                  80,
                  66
                ],
                "anchor": "middle"
              },
              {
                "text": "x",
                "at": [
                  150,
                  66
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "rigid-equilibrium.p-case-beam",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A uniform 4 m plank of mass 20 kg rests on supports at its two ends. A 30 kg box sits on it 1 m from the left end, as shown. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-beam-1",
          "question": "The weight of the plank acts at",
          "options": [
            {
              "text": "the left end",
              "feedback": "It acts at the centre of gravity."
            },
            {
              "text": "its midpoint, 2 m from each end",
              "correct": true,
              "feedback": "Uniform plank."
            },
            {
              "text": "under the box",
              "feedback": "The plank's weight is at its centre."
            },
            {
              "text": "1 m from the left",
              "feedback": "That's where the box is."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-beam-2",
          "question": "Taking moments about the left support, the right support pushes up with",
          "options": [
            {
              "text": "500 N",
              "feedback": "That's the total weight."
            },
            {
              "text": "250 N",
              "feedback": "Include the box's position."
            },
            {
              "text": "325 N",
              "feedback": "That's the left support."
            },
            {
              "text": "175 N",
              "correct": true,
              "feedback": "(200 × 2 + 300 × 1) ÷ 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-beam-3",
          "question": "The left support pushes up with",
          "options": [
            {
              "text": "175 N",
              "feedback": "That's the right support."
            },
            {
              "text": "250 N",
              "feedback": "The box is nearer the left."
            },
            {
              "text": "325 N",
              "correct": true,
              "feedback": "500 − 175."
            },
            {
              "text": "500 N",
              "feedback": "Share the weight between the supports."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-beam-4",
          "question": "If the box moved to the middle, the two supports would each push with",
          "options": [
            {
              "text": "175 N",
              "feedback": "Now it's symmetric."
            },
            {
              "text": "250 N",
              "correct": true,
              "feedback": "Symmetric load."
            },
            {
              "text": "150 N",
              "feedback": "500 ÷ 2."
            },
            {
              "text": "500 N",
              "feedback": "Each carries half."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A uniform 4 m, 20 kg plank on supports at both ends, with a 30 kg box 1 m from the left end.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 120,
            "items": [
              {
                "poly": [
                  [
                    20,
                    60
                  ],
                  [
                    220,
                    60
                  ],
                  [
                    220,
                    70
                  ],
                  [
                    20,
                    70
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "poly": [
                  [
                    20,
                    70
                  ],
                  [
                    10,
                    96
                  ],
                  [
                    30,
                    96
                  ]
                ],
                "closed": true
              },
              {
                "poly": [
                  [
                    220,
                    70
                  ],
                  [
                    210,
                    96
                  ],
                  [
                    230,
                    96
                  ]
                ],
                "closed": true
              },
              {
                "poly": [
                  [
                    56,
                    34
                  ],
                  [
                    84,
                    34
                  ],
                  [
                    84,
                    60
                  ],
                  [
                    56,
                    60
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "30 kg",
                "at": [
                  70,
                  28
                ],
                "anchor": "middle"
              },
              {
                "text": "1 m",
                "at": [
                  45,
                  86
                ],
                "anchor": "middle"
              },
              {
                "text": "4 m, 20 kg",
                "at": [
                  140,
                  86
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "rigid-equilibrium.p-case-ladder",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A uniform 5 m ladder of mass 20 kg leans against a smooth wall, with its foot 3 m from the wall on a rough floor, as shown. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-ladder-1",
          "question": "The top of the ladder is at a height of",
          "options": [
            {
              "text": "2 m",
              "feedback": "Use Pythagoras."
            },
            {
              "text": "4 m",
              "correct": true,
              "feedback": "$\\sqrt{25 - 9}$."
            },
            {
              "text": "3 m",
              "feedback": "That's the distance of the foot."
            },
            {
              "text": "5 m",
              "feedback": "That's the ladder's length."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-ladder-2",
          "question": "Taking moments about the foot, the wall pushes with",
          "options": [
            {
              "text": "200 N",
              "feedback": "That's the weight."
            },
            {
              "text": "75 N",
              "correct": true,
              "feedback": "$N_w \\times 4 = 200 \\times 1.5$."
            },
            {
              "text": "150 N",
              "feedback": "The weight acts 1.5 m from the foot horizontally."
            },
            {
              "text": "100 N",
              "feedback": "300 ÷ 4 = 75."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-ladder-3",
          "question": "The friction at the floor is",
          "options": [
            {
              "text": "75 N, away from the wall",
              "feedback": "It must oppose the wall's push."
            },
            {
              "text": "200 N",
              "feedback": "That's the vertical force."
            },
            {
              "text": "75 N, towards the wall",
              "correct": true,
              "feedback": "It balances the wall's push."
            },
            {
              "text": "0",
              "feedback": "Something must balance the wall's push."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rigid-equilibrium.p-case-ladder-4",
          "question": "The least coefficient of friction at the floor is",
          "options": [
            {
              "text": "0.375",
              "correct": true,
              "feedback": "75 ÷ 200."
            },
            {
              "text": "0.2",
              "feedback": "75 ÷ 200 = 0.375."
            },
            {
              "text": "2.67",
              "feedback": "That's upside down."
            },
            {
              "text": "0.75",
              "feedback": "Divide by the floor's normal force, 200 N."
            }
          ]
        }
      ],
      "figure": {
        "alt": "A 5 m ladder against a smooth wall, foot 3 m from the wall, top 4 m up.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 180,
            "items": [
              {
                "line": [
                  10,
                  165,
                  190,
                  165
                ]
              },
              {
                "line": [
                  170,
                  10,
                  170,
                  165
                ]
              },
              {
                "line": [
                  80,
                  165,
                  170,
                  45
                ],
                "accent": true
              },
              {
                "text": "3 m",
                "at": [
                  125,
                  178
                ],
                "anchor": "middle"
              },
              {
                "text": "4 m",
                "at": [
                  176,
                  110
                ]
              },
              {
                "text": "5 m",
                "at": [
                  112,
                  100
                ],
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
