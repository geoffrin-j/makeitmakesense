import type { Topic } from "../../schema";
import { ar } from "../shared";

export const secondLaw: Topic = {
  id: "second-law",
  title: "Momentum and Newton's second law",
  summary: "A slow cricket ball and a fast bullet can both hurt. What they share is momentum.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A loaded truck and a small car are both rolling towards you at 5 km/h. You have to stop one of them by pushing."],
      question: {
        kind: "mcq",
        id: "second-law.truck",
        question: "Why is the truck so much harder to stop, at the same speed?",
        options: [
          { text: "It has much more mass, so much more momentum", correct: true, feedback: "Yes. Stopping something means taking away its momentum, mass × velocity. The truck has far more." },
          { text: "Its engine is pushing it", feedback: "Even rolling with the engine off, it's far harder to stop. The difference is its mass." },
          { text: "It isn't; equal speeds need equal force", feedback: "Try it! Stopping power depends on mass as well as speed." },
        ],
      },
      after: [
        "Speed matters too: a bullet thrown by hand bounces off you, fired from a gun it doesn't. So the useful quantity is **momentum**, $\\vec p = m\\vec v$, a vector.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Push an empty shopping trolley and its speed builds up quickly. Push a loaded one just as hard and its speed builds up slowly. Push harder and either one speeds up faster.",
        "Newton put both ideas together: a force changes a body's momentum, and a bigger force changes it faster.",
      ],
    },
    {
      type: "name-it",
      term: "Newton's second law",
      statement:
        "The rate of change of momentum of a body is directly proportional to the applied force and takes place in the direction of the force. With the newton defined so the constant is 1 (1 N = 1 kg m s⁻²), and for fixed mass:",
      formula: "\\vec F = \\frac{d\\vec p}{dt} = m\\vec a",
    },
    {
      type: "derivation",
      title: "$F = ma$ from the second law",
      steps: [
        "The second law: force is proportional to the rate of change of momentum. $F \\propto \\frac{dp}{dt}$, so $F = k\\,\\frac{d(mv)}{dt}$.",
        "For a body of constant mass, $\\frac{d(mv)}{dt} = m\\frac{dv}{dt} = ma$, so $F = kma$.",
        "The newton is defined as the force that gives 1 kg an acceleration of 1 m s⁻². That makes $k = 1$.",
      ],
      result: "F = ma",
    },
    {
      type: "chat",
      messages: [
        "$\\vec F$ is the **net external** force. Forces inside the body cancel and don't count.",
        "It's a vector law: $F_x = ma_x$, $F_y = ma_y$, $F_z = ma_z$. A force changes only the velocity component along it. That's why a projectile's horizontal velocity never changes under vertical gravity.",
        "If $\\vec F = 0$, then $\\vec a = 0$: the first law is built into the second.",
      ],
    },
    {
      type: "trap",
      messages: ["A train is speeding up. A passenger drops a stone out of the window."],
      question: {
        kind: "mcq",
        id: "second-law.train-stone",
        question: "Right after it leaves the window, what is the stone's horizontal acceleration? (Ignore air.)",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. Once released, no horizontal force acts on it. Acceleration now depends on force now, not on its history with the train." },
          { text: "The train's acceleration", feedback: "It had that while it was in the train, pushed along by it. Out of the window, nothing pushes it horizontally." },
          { text: "It slowly decreases to zero", feedback: "The second law is instant: no force now means no acceleration now. The stone has no memory." },
        ],
      },
      after: ["It does keep the horizontal **velocity** it had, so its path is a parabola, as seen from the ground."],
    },
    {
      type: "predict",
      messages: ["A 0.04 kg bullet at 90 m/s enters a wooden block and stops in 60 cm."],
      question: {
        kind: "mcq",
        id: "second-law.bullet",
        question: "What average force does the block exert on it?",
        options: [
          { text: "270 N", correct: true, feedback: "Yes. $a = v^2/2s = 8100/1.2 = 6750$ m s⁻². $F = ma = 0.04 \\times 6750 = 270$ N." },
          { text: "6 N", feedback: "That's $mv/s$. First find the deceleration from $v^2 = 2as$, then $F = ma$." },
          { text: "6750 N", feedback: "That's the deceleration in m s⁻². Multiply by the mass." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 50 kg student stands on a weighing scale in a lift that is accelerating upward at 2 m s⁻². What does the scale read? ($g = 10$ m s⁻²)",
      steps: [
        "Forces on the student: weight $mg = 500$ N down, and the scale's push $N$ up. The scale reads $N$.",
        "The net force must give the upward acceleration: $N - mg = ma$.",
        "$N = m(g + a)$ $= 50 \\times 12 = 600$ N. On a scale marked in kg, that shows as $600/10 = 60$ kg.",
      ],
      answer: "600 N: the scale shows 60 kg. Going down with the same acceleration it would show 40 kg.",
    },
    {
      type: "explain-it",
      id: "second-law.explain-cricket",
      prompt: "A fielder pulls their hands back while catching a fast cricket ball. Use the second law to explain why this hurts less.",
      modelAnswer:
        "The ball's momentum has to be reduced to zero; that change in momentum is fixed. By the second law, force = change in momentum ÷ time taken. Pulling the hands back increases the time over which the ball stops, so the force on the hands is smaller and it hurts less.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "second-law.exam-newton",
          question: "Define one newton.",
          modelAnswer: "The force that gives a mass of 1 kg an acceleration of 1 m s⁻². 1 N = 1 kg m s⁻².",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "second-law.exam-ar-first",
          question:
            "**Assertion (A):** Newton's first law is consistent with the second law.\n**Reason (R):** Putting $\\vec F = 0$ in $\\vec F = m\\vec a$ gives $\\vec a = 0$.",
          options: ar(0, [
            "Correct.",
            "R shows why A is true.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "second-law.exam-force-from-x",
          question: "A particle of mass $m$ moves as $y = ut + \\frac{1}{2}gt^2$. Find the force on it.",
          modelAnswer: "$v = dy/dt = u + gt$; $a = dv/dt = g$. So $F = ma = mg$: the particle moves under gravity alone.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "second-law.exam-varying",
          question: "A 2 kg body's momentum changes as $p = (4t^2 + 2)$ kg m/s. What force acts on it at $t = 3$ s?",
          options: [
            { text: "24 N", correct: true, feedback: "Yes. $F = dp/dt = 8t = 24$ N at 3 s." },
            { text: "38 N", feedback: "That's the momentum at 3 s. Force is the rate of change: $dp/dt$." },
            { text: "12 N", feedback: "Don't divide by the mass: $F = dp/dt$ directly." },
            { text: "48 N", feedback: "$d(4t^2)/dt = 8t$; at 3 s that's 24 N." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Momentum", meaning: "$\\vec p = m\\vec v$; unit kg m s⁻¹." },
        { term: "Newton's second law", meaning: "Rate of change of momentum equals the net external force, in its direction." },
      ],
      formulas: [
        { tex: "\\vec F = \\frac{d\\vec p}{dt} = m\\vec a", note: "For constant mass.", units: "N = kg m s⁻²; $p$: kg m s⁻¹" },
        { tex: "1\\ \\text{N} = 1\\ \\text{kg m s}^{-2}", note: "Unit of force." },
      ],
      points: [
        "The law is a vector law: $F_x = ma_x$, $F_y = ma_y$, $F_z = ma_z$.",
        "Use the net external force on the chosen body only.",
        "Consistent with the first law: $\\vec F = 0$ gives $\\vec a = 0$.",
      ],
      mistakes: [
        "Don't include forces the body exerts on others in $F_{net}$.",
        "Don't forget direction: $F = ma$ is a vector equation.",
        "Don't use $F = ma$ for a variable-mass system (rocket); use $F = dp/dt$.",
      ],
      examTips: [
        "Draw a free-body diagram before writing $F = ma$.",
        "Lift problems: apparent weight $= m(g + a)$ going up with acceleration $a$.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "second-law.p-si-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of force is",
      "options": [
        {
          "text": "dyne",
          "feedback": "The dyne is the CGS unit of force."
        },
        {
          "text": "kg m s⁻¹",
          "feedback": "That is the unit of momentum."
        },
        {
          "text": "newton (kg m s⁻²)",
          "correct": true,
          "feedback": "1 N gives a 1 kg mass an acceleration of 1 m s⁻²."
        },
        {
          "text": "joule",
          "feedback": "The joule is the unit of work and energy."
        }
      ]
    },
    {
      "id": "second-law.p-a-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A net force of 12 N acts on a 3 kg body. Its acceleration is",
      "options": [
        {
          "text": "9 m s⁻²",
          "feedback": "Use $a = F/m$."
        },
        {
          "text": "4 m s⁻²",
          "correct": true,
          "feedback": "$a = F/m = 12/3$."
        },
        {
          "text": "0.25 m s⁻²",
          "feedback": "That is $m/F$; it should be $F/m$."
        },
        {
          "text": "36 m s⁻²",
          "feedback": "You multiplied. Acceleration is force divided by mass."
        }
      ]
    },
    {
      "id": "second-law.p-lift-up",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 50 kg person stands on a weighing scale in a lift accelerating upwards at 2 m s⁻². What does the scale read? Take $g = 10$ m s⁻².",
      "options": [
        {
          "text": "500 N",
          "feedback": "That is the reading at rest or at constant velocity."
        },
        {
          "text": "100 N",
          "feedback": "That is only $ma$. The scale must also support the weight."
        },
        {
          "text": "600 N",
          "correct": true,
          "feedback": "$N = m(g + a) = 50 \\times 12$."
        },
        {
          "text": "400 N",
          "feedback": "That would be the reading if the lift accelerated downwards."
        }
      ]
    },
    {
      "id": "second-law.p-car-force",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Find the force needed to take a 1500 kg car from rest to 20 m s⁻¹ in 10 s.",
      "modelAnswer": "The acceleration needed is $a = (20 - 0)/10 = 2$ m s⁻².\nThe required net force is $F = ma = 1500 \\times 2 = 3000$ N."
    },
    {
      "id": "second-law.p-f-ma-derive",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Starting from $F = dp/dt$, show that $F = ma$ for a body of constant mass.",
      "modelAnswer": "Momentum is $p = mv$, so $F = \\dfrac{d(mv)}{dt}$.\nWhen the mass is constant it comes out of the derivative: $F = m\\dfrac{dv}{dt} = ma$."
    },
    {
      "id": "second-law.p-lift-down",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A 60 kg person stands in a lift. Find the reading of a weighing scale when the lift accelerates downwards at 2 m s⁻², and when its cable breaks. Take $g = 10$ m s⁻².",
      "modelAnswer": "Going down with acceleration $a$, the scale reads $N = m(g - a) = 60 \\times 8 = 480$ N.\nIf the cable breaks, the lift falls freely ($a = g$), so the reading is zero: the person feels weightless."
    },
    {
      "id": "second-law.p-state-newton",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State Newton's second law of motion. Define one newton. What is the SI unit of momentum?",
      "modelAnswer": "The rate of change of momentum of a body is proportional to the net force on it and takes place in the direction of the force.\nOne newton is the force that gives a mass of 1 kg an acceleration of 1 m s⁻².\nThe SI unit of momentum is kg m s⁻¹, which is the same as N s."
    },
    {
      "id": "second-law.p-lift-three",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 70 kg person stands on a weighing scale in a lift. Find the reading when the lift (a) goes up with an acceleration of 2 m s⁻², (b) moves up at constant speed, (c) goes down with an acceleration of 2 m s⁻². Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) Accelerating upwards, the scale reads $N = m(g + a) = 70 \\times 12 = 840$ N.\n(b) At constant speed there is no acceleration, so the scale reads $mg = 700$ N.\n(c) Accelerating downwards, the scale reads $N = m(g - a) = 70 \\times 8 = 560$ N."
    },
    {
      "id": "second-law.p-atwood",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Masses of 3 kg and 2 kg hang on either side of a light string over a frictionless pulley. Find their acceleration and the tension in the string. Take $g = 10$ m s⁻².",
      "modelAnswer": "The net driving force is the difference in weights, $30 - 20 = 10$ N, acting on a total mass of 5 kg.\nSo the acceleration is $a = 10/5 = 2$ m s⁻², with the 3 kg mass going down.\nFor the 2 kg mass, $T - 20 = 2 \\times 2$, so the tension is $T = 24$ N.",
      "figure": {
        "alt": "Masses of 3 kg (left) and 2 kg (right) hang on either side of a string over a pulley fixed to the ceiling.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 170,
            "items": [
              {
                "line": [
                  50,
                  10,
                  150,
                  10
                ]
              },
              {
                "line": [
                  100,
                  10,
                  100,
                  22
                ],
                "thin": true
              },
              {
                "circle": [
                  100,
                  36,
                  14
                ]
              },
              {
                "line": [
                  86,
                  36,
                  86,
                  100
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    66,
                    100
                  ],
                  [
                    104,
                    100
                  ],
                  [
                    104,
                    136
                  ],
                  [
                    66,
                    136
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "3 kg",
                "at": [
                  85,
                  123
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  114,
                  36,
                  114,
                  70
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    108,
                    70
                  ],
                  [
                    146,
                    70
                  ],
                  [
                    146,
                    100
                  ],
                  [
                    108,
                    100
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "2 kg",
                "at": [
                  127,
                  90
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "second-law.p-table-pulley",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 4 kg block on a smooth horizontal table is joined by a string over a pulley at the edge to a 1 kg block hanging freely. Find the acceleration and the tension. Take $g = 10$ m s⁻².",
      "modelAnswer": "The only driving force is the weight of the hanging block, 10 N, acting on the total mass of 5 kg.\nSo the acceleration of the system is $a = 10/5 = 2$ m s⁻².\nThe string is the only horizontal force on the 4 kg block, so the tension is $T = 4 \\times 2 = 8$ N.",
      "figure": {
        "alt": "A 4 kg block on a smooth table is joined by a string over a pulley at the table's edge to a 1 kg block hanging freely.",
        "panels": [
          {
            "type": "scene",
            "w": 220,
            "h": 170,
            "items": [
              {
                "line": [
                  10,
                  80,
                  150,
                  80
                ]
              },
              {
                "line": [
                  20,
                  80,
                  20,
                  160
                ],
                "thin": true
              },
              {
                "line": [
                  140,
                  80,
                  140,
                  160
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    50,
                    52
                  ],
                  [
                    92,
                    52
                  ],
                  [
                    92,
                    80
                  ],
                  [
                    50,
                    80
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "4 kg",
                "at": [
                  71,
                  71
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  160,
                  76,
                  10
                ]
              },
              {
                "line": [
                  150,
                  80,
                  152,
                  80
                ],
                "thin": true
              },
              {
                "line": [
                  92,
                  66,
                  160,
                  66
                ],
                "thin": true
              },
              {
                "line": [
                  170,
                  76,
                  170,
                  118
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    151,
                    118
                  ],
                  [
                    189,
                    118
                  ],
                  [
                    189,
                    148
                  ],
                  [
                    151,
                    148
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "1 kg",
                "at": [
                  170,
                  138
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "second-law.p-derive-fma",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State Newton's second law. (b) Derive $F = ma$ from it. (c) Define one newton. (d) A 10 N force acts on a 2 kg body. Find its acceleration and its speed after 3 s from rest.",
      "modelAnswer": "(a) The rate of change of momentum of a body is proportional to the net force and takes place in the direction of the force.\n(b) So $F = k\\,\\dfrac{d(mv)}{dt}$; for constant mass this is $F = k\\,ma$, and choosing units so that $k = 1$ gives $F = ma$.\n(c) One newton is the force that gives a 1 kg mass an acceleration of 1 m s⁻².\n(d) The acceleration is $a = F/m = 10/2 = 5$ m s⁻².\nAfter 3 s from rest, the speed is $v = at = 5 \\times 3 = 15$ m s⁻¹."
    },
    {
      "id": "second-law.p-lift-five",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A 60 kg person stands on a weighing scale in a lift. Find the reading when the lift (a) is at rest, (b) moves up at a steady 2 m s⁻¹, (c) accelerates upwards at 2 m s⁻², (d) accelerates downwards at 2 m s⁻², (e) falls freely. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) At rest the scale reads the full weight, $mg = 600$ N.\n(b) At a steady speed there is no acceleration, so the reading is again 600 N.\n(c) Accelerating upwards, the reading is $m(g + a) = 60 \\times 12 = 720$ N.\n(d) Accelerating downwards, the reading is $m(g - a) = 60 \\times 8 = 480$ N.\n(e) In free fall $a = g$, so the reading is zero and the person feels weightless."
    },
    {
      "id": "second-law.p-incline-pulley",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 5 kg block on a smooth 30° incline is joined by a string over a pulley at the top to a 5 kg mass hanging freely. Find (a) the acceleration, (b) the tension, (c) the speed and distance moved after 2 s from rest. Take $g = 10$ m s⁻².",
      "modelAnswer": "(a) The hanging mass pulls with its weight, 50 N, while the block's weight component down the slope is $50\\sin 30^\\circ = 25$ N.\nThe net force on the system is $50 - 25 = 25$ N on a total mass of 10 kg, so $a = 2.5$ m s⁻², with the hanging mass going down.\n(b) For the hanging mass, $50 - T = 5 \\times 2.5$, so the tension is $T = 37.5$ N.\n(c) After 2 s from rest, the speed is $v = at = 2.5 \\times 2 = 5$ m s⁻¹.\nThe distance moved is $s = \\tfrac12 at^2 = \\tfrac12 \\times 2.5 \\times 4 = 5$ m."
    },
    {
      "id": "second-law.p-ar-dpdt",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Force equals the rate of change of momentum.\n**Reason (R):** For a body of constant mass, $F = ma$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R follows from A; it doesn't explain it."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R is a consequence of A, not its explanation."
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
      "id": "second-law.p-ar-lift-up",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** In a lift accelerating upwards, a person's apparent weight is more than their real weight.\n**Reason (R):** The person's mass increases while the lift accelerates upwards.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. Mass doesn't change; the floor must push harder, $N = m(g + a)$."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. Mass doesn't change; the floor must push harder, $N = m(g + a)$."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "second-law.p-ar-weightless",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** A person in a freely falling lift feels weightless.\n**Reason (R):** The apparent weight $m(g - a)$ is zero when $a = g$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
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
      "id": "second-law.p-case-2kg",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A net force of 10 N acts on a 2 kg trolley that is initially at rest on a smooth floor.",
      "parts": [
        {
          "kind": "mcq",
          "id": "second-law.p-case-2kg-1",
          "question": "Its acceleration is",
          "options": [
            {
              "text": "0.2 m s⁻²",
              "feedback": "That's mass ÷ force."
            },
            {
              "text": "20 m s⁻²",
              "feedback": "Divide force by mass."
            },
            {
              "text": "10 m s⁻²",
              "feedback": "Divide by the 2 kg mass."
            },
            {
              "text": "5 m s⁻²",
              "correct": true,
              "feedback": "10 ÷ 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "second-law.p-case-2kg-2",
          "question": "Its speed after 4 s is",
          "options": [
            {
              "text": "5 m s⁻¹",
              "feedback": "That's the acceleration."
            },
            {
              "text": "20 m s⁻¹",
              "correct": true,
              "feedback": "5 × 4."
            },
            {
              "text": "10 m s⁻¹",
              "feedback": "Multiply by 4 s."
            },
            {
              "text": "40 m s⁻¹",
              "feedback": "$v = at = 20$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "second-law.p-case-2kg-3",
          "question": "Its momentum after 4 s is",
          "options": [
            {
              "text": "80 kg m s⁻¹",
              "feedback": "2 × 20 = 40."
            },
            {
              "text": "20 kg m s⁻¹",
              "feedback": "Multiply by the mass."
            },
            {
              "text": "10 kg m s⁻¹",
              "feedback": "Momentum = mass × velocity."
            },
            {
              "text": "40 kg m s⁻¹",
              "correct": true,
              "feedback": "2 × 20; also equals the impulse 10 × 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "second-law.p-case-2kg-4",
          "question": "The force needed to give a 3 kg trolley the same acceleration is",
          "options": [
            {
              "text": "6.7 N",
              "feedback": "$F = ma = 15$ N."
            },
            {
              "text": "30 N",
              "feedback": "3 × 5 = 15."
            },
            {
              "text": "15 N",
              "correct": true,
              "feedback": "3 × 5."
            },
            {
              "text": "10 N",
              "feedback": "More mass needs more force."
            }
          ]
        }
      ]
    },
    {
      "id": "second-law.p-case-lift",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A 50 kg student stands on a weighing scale in a lift. Take $g = 10$ m s⁻². The scale reads the normal force on the student.",
      "parts": [
        {
          "kind": "mcq",
          "id": "second-law.p-case-lift-1",
          "question": "While the lift accelerates upwards at 2 m s⁻², the scale reads",
          "options": [
            {
              "text": "500 N",
              "feedback": "That's at rest."
            },
            {
              "text": "600 N",
              "correct": true,
              "feedback": "$m(g + a)$."
            },
            {
              "text": "100 N",
              "feedback": "Add $mg$ too."
            },
            {
              "text": "400 N",
              "feedback": "That's for downward acceleration."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "second-law.p-case-lift-2",
          "question": "While it moves up at constant speed, it reads",
          "options": [
            {
              "text": "0",
              "feedback": "The student is supported."
            },
            {
              "text": "500 N",
              "correct": true,
              "feedback": "No acceleration, so $N = mg$."
            },
            {
              "text": "600 N",
              "feedback": "Constant speed means no acceleration."
            },
            {
              "text": "400 N",
              "feedback": "No acceleration."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "second-law.p-case-lift-3",
          "question": "While it accelerates downwards at 2 m s⁻², it reads",
          "options": [
            {
              "text": "500 N",
              "feedback": "There is an acceleration."
            },
            {
              "text": "0",
              "feedback": "Only in free fall."
            },
            {
              "text": "400 N",
              "correct": true,
              "feedback": "$m(g - a)$."
            },
            {
              "text": "600 N",
              "feedback": "Downward acceleration lowers the reading."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "second-law.p-case-lift-4",
          "question": "If the cable snaps and the lift falls freely, it reads",
          "options": [
            {
              "text": "250 N",
              "feedback": "$m(g - g) = 0$."
            },
            {
              "text": "1000 N",
              "feedback": "In free fall nothing presses on the scale."
            },
            {
              "text": "0",
              "correct": true,
              "feedback": "$a = g$, so $N = 0$."
            },
            {
              "text": "500 N",
              "feedback": "The scale falls with the student."
            }
          ]
        }
      ]
    },
    {
      "id": "second-law.p-case-atwood",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Masses of 5 kg and 3 kg hang on either side of a light string over a frictionless pulley, as shown, and are released from rest. Take $g = 10$ m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "second-law.p-case-atwood-1",
          "question": "Their acceleration is",
          "options": [
            {
              "text": "4 m s⁻²",
              "feedback": "Divide by the total mass, 8 kg."
            },
            {
              "text": "6.7 m s⁻²",
              "feedback": "20 ÷ 8 = 2.5."
            },
            {
              "text": "2.5 m s⁻²",
              "correct": true,
              "feedback": "(50 − 30) ÷ 8."
            },
            {
              "text": "10 m s⁻²",
              "feedback": "Only the difference in weights drives them."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "second-law.p-case-atwood-2",
          "question": "The tension in the string is",
          "options": [
            {
              "text": "50 N",
              "feedback": "The 5 kg mass accelerates down."
            },
            {
              "text": "37.5 N",
              "correct": true,
              "feedback": "$3(10 + 2.5)$."
            },
            {
              "text": "30 N",
              "feedback": "The 3 kg mass is accelerating up."
            },
            {
              "text": "40 N",
              "feedback": "$3 \\times 12.5 = 37.5$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "second-law.p-case-atwood-3",
          "question": "The speed after 2 s is",
          "options": [
            {
              "text": "10 m s⁻¹",
              "feedback": "$at = 5$."
            },
            {
              "text": "5 m s⁻¹",
              "correct": true,
              "feedback": "2.5 × 2."
            },
            {
              "text": "20 m s⁻¹",
              "feedback": "Use $a = 2.5$, not $g$."
            },
            {
              "text": "2.5 m s⁻¹",
              "feedback": "Multiply by 2 s."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "second-law.p-case-atwood-4",
          "question": "How far has each mass moved in 2 s?",
          "options": [
            {
              "text": "2.5 m",
              "feedback": "$t^2 = 4$."
            },
            {
              "text": "10 m",
              "feedback": "Use $\\tfrac12 at^2$."
            },
            {
              "text": "5 m",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 2.5 \\times 4$."
            },
            {
              "text": "20 m",
              "feedback": "Use $a = 2.5$ m s⁻²."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Masses of 5 kg (left) and 3 kg (right) hang over a pulley fixed to the ceiling.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 170,
            "items": [
              {
                "line": [
                  50,
                  10,
                  150,
                  10
                ]
              },
              {
                "line": [
                  100,
                  10,
                  100,
                  22
                ],
                "thin": true
              },
              {
                "circle": [
                  100,
                  36,
                  14
                ]
              },
              {
                "line": [
                  86,
                  36,
                  86,
                  100
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    66,
                    100
                  ],
                  [
                    104,
                    100
                  ],
                  [
                    104,
                    136
                  ],
                  [
                    66,
                    136
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "5 kg",
                "at": [
                  85,
                  123
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  114,
                  36,
                  114,
                  70
                ],
                "thin": true
              },
              {
                "poly": [
                  [
                    108,
                    70
                  ],
                  [
                    146,
                    70
                  ],
                  [
                    146,
                    100
                  ],
                  [
                    108,
                    100
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "text": "3 kg",
                "at": [
                  127,
                  90
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
