import type { Topic } from "../../schema";
import { ar } from "../shared";

export const kirchhoff: Topic = {
  id: "kirchhoff",
  title: "Kirchhoff's rules",
  summary: "Two rules solve any circuit: what flows into a junction flows out, and the voltages around any closed loop add up to zero.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["At a junction, 3 A and 2 A flow in along two wires. One wire leads out."],
      question: {
        kind: "mcq",
        id: "kirchhoff.junction",
        question: "What current flows out?",
        options: [
          { text: "5 A", correct: true, feedback: "Yes. Charge can't pile up at a junction." },
          { text: "1 A", feedback: "Both currents flow in, so they add." },
          { text: "It depends on the resistance of the outgoing wire", feedback: "In a steady state, the total in must equal the total out." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Junction rule",
      statement:
        "At any junction, the sum of the currents entering equals the sum of the currents leaving. It follows from **conservation of charge**: in a steady state, charge doesn't build up anywhere.",
      formula: "\\sum I_{in} = \\sum I_{out}",
    },
    {
      type: "name-it",
      term: "Loop rule",
      statement:
        "Around any closed loop, the algebraic sum of the changes in potential (across resistors and cells) is zero. It follows from the fact that potential has a single value at each point: return to the start and you're back at the same potential (**conservation of energy**).",
      formula: "\\sum \\Delta V = 0",
    },
    {
      type: "chat",
      messages: [
        "Signs matter. Choose a direction for each unknown current (a wrong guess just gives a negative answer). Then go round a loop:",
        "Crossing a resistor **in** the direction of the current: potential falls, −IR. Against it: +IR.",
        "Crossing a cell from − to +: potential rises, +ε. From + to −: −ε.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "kirchhoff.sign",
        question: "Going round a loop, you cross a 4 Ω resistor against your assumed 2 A current. You add:",
        options: [
          { text: "+8 V", correct: true, feedback: "Yes. Going against the current, the potential rises." },
          { text: "−8 V", feedback: "That's going with the current." },
          { text: "0 V", feedback: "There's a drop of 8 V across it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 12 V cell in series with 2 Ω and a 6 V cell in series with 2 Ω are connected in parallel (positive terminals both to the top junction) across a 4 Ω resistor. Find the current in each branch. Neglect internal resistance.",
      steps: [
        "Let I₁ flow up through the 12 V branch, I₂ up through the 6 V branch; by the junction rule, $I_1 + I_2$ flows down through 4 Ω.",
        "Left loop: $12 - 2I_1 - 4(I_1 + I_2) = 0$, so $6I_1 + 4I_2 = 12$.",
        "Right loop: $6 - 2I_2 - 4(I_1 + I_2) = 0$, so $4I_1 + 6I_2 = 6$.",
        "Solving: $I_1 = 2.4$ A, $I_2 = -0.6$ A, and $I_1 + I_2 = 1.8$ A.",
        "The minus sign means 0.6 A actually flows **down** through the 6 V cell: the 12 V cell is charging it.",
      ],
      answer: "2.4 A in the 12 V branch, 0.6 A (reversed) in the 6 V branch, 1.8 A in the 4 Ω resistor.",
    },
    {
      type: "trap",
      messages: ["A student's solution gives one branch current as −0.6 A, so the student concludes the working must be wrong."],
      question: {
        kind: "mcq",
        id: "kirchhoff.negative",
        question: "Is that right?",
        options: [
          {
            text: "No: a negative answer just means the current flows opposite to the direction that was assumed",
            correct: true,
            feedback: "Yes. Keep the assumed directions throughout; the signs sort themselves out.",
          },
          { text: "Yes: currents can't be negative", feedback: "The sign shows direction relative to your guess." },
          { text: "Yes: the student should change the direction and redo just that loop", feedback: "Changing it halfway would cause real errors." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "kirchhoff.explain",
      prompt: "State Kirchhoff's two rules and the conservation law on which each is based.",
      modelAnswer:
        "The junction rule states that at any junction, the sum of the currents entering equals the sum of the currents leaving it. It is based on conservation of charge, since in a steady state charge cannot accumulate at a junction. The loop rule states that the algebraic sum of the changes in potential around any closed loop, including emfs and IR drops, is zero. It is based on conservation of energy: the electrostatic potential has a single value at each point, so a charge taken around a closed loop returns to the same potential.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "kirchhoff.exam-basis",
          question: "On which conservation law is Kirchhoff's junction rule based?",
          modelAnswer: "Conservation of charge.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "kirchhoff.exam-ar-loop",
          question:
            "**Assertion (A):** The algebraic sum of potential changes around a closed loop is zero.\n**Reason (R):** The electrostatic force is conservative, so the potential at a point has a single value.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "kirchhoff.exam-loop",
          question: "In a single loop, a 10 V cell and a 4 V cell are connected with opposing emfs, in series with 2 Ω and 1 Ω resistors. Find the current using the loop rule.",
          modelAnswer: "Going round the loop: 10 − 4 − 2I − 1I = 0.\nSo 3I = 6, giving I = 2 A, in the direction driven by the 10 V cell.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "kirchhoff.exam-node",
          question: "Currents of 4 A and 1 A enter a junction, and 2 A leaves along one wire. The current in the fourth wire is:",
          options: [
            { text: "3 A leaving", correct: true, feedback: "Yes. 5 A in, so 5 A out: 2 + 3." },
            { text: "3 A entering", feedback: "Total in already exceeds out." },
            { text: "7 A leaving", feedback: "In = out: 4 + 1 = 2 + x." },
            { text: "1 A leaving", feedback: "Check the sum: 4 + 1 − 2." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\sum I_{in} = \\sum I_{out}", note: "Junction rule: charge conservation." },
        { tex: "\\sum \\varepsilon - \\sum IR = 0", note: "Loop rule: energy conservation." },
      ],
      points: [
        "With the current through R: −IR; against: +IR.",
        "Cell − to +: +ε; + to −: −ε.",
        "Negative answer = opposite direction to your assumption.",
        "Use the junction rule to cut down the unknowns first.",
      ],
      mistakes: ["Don't change an assumed direction partway through."],
      examTips: ["Mark currents on the diagram before writing loop equations."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "kirchhoff.p-ar-junction",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Kirchhoff's junction rule holds at every junction of a circuit carrying steady currents.\n**Reason (R):** Charge is conserved and does not accumulate at a junction.",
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
      "id": "kirchhoff.p-rules-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "To analyse a circuit with several branches, you mark a current in each branch, apply the junction rule at the junctions, and apply the loop rule round enough loops to get as many equations as unknowns.",
      "parts": [
        {
          "kind": "mcq",
          "id": "kirchhoff.p-rules-e-1",
          "question": "The junction rule is a statement of conservation of",
          "options": [
            {
              "text": "momentum",
              "feedback": "Not involved here."
            },
            {
              "text": "energy",
              "feedback": "That's the loop rule."
            },
            {
              "text": "mass",
              "feedback": "It's about charge."
            },
            {
              "text": "charge",
              "correct": true,
              "feedback": "Charge can't pile up at a junction."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kirchhoff.p-rules-e-2",
          "question": "At a junction, 3 A flows in along one wire and 1 A flows out along another. The third wire carries",
          "options": [
            {
              "text": "2 A into the junction",
              "feedback": "3 in already exceeds 1 out."
            },
            {
              "text": "4 A out of the junction",
              "feedback": "Total out must equal total in."
            },
            {
              "text": "nothing",
              "feedback": "The difference must flow somewhere."
            },
            {
              "text": "2 A out of the junction",
              "correct": true,
              "feedback": "In = out: 3 = 1 + 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kirchhoff.p-rules-e-3",
          "question": "The loop rule follows from the fact that",
          "options": [
            {
              "text": "current is the same everywhere in a circuit",
              "feedback": "Not in branched circuits."
            },
            {
              "text": "resistances add in series",
              "feedback": "That follows from the rules, not the reverse."
            },
            {
              "text": "the potential at a point has only one value",
              "correct": true,
              "feedback": "Going round a loop returns to the same potential."
            },
            {
              "text": "charge is quantised",
              "feedback": "It's about energy and potential."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kirchhoff.p-rules-e-4",
          "question": "Crossing a resistor R in the same direction as its current I, the change in potential is",
          "options": [
            {
              "text": "+IR",
              "feedback": "That's going against the current."
            },
            {
              "text": "zero",
              "feedback": "There's a drop across a resistor carrying current."
            },
            {
              "text": "−I/R",
              "feedback": "The drop is IR."
            },
            {
              "text": "−IR",
              "correct": true,
              "feedback": "Potential falls in the direction of current."
            }
          ]
        }
      ]
    },
    {
      "id": "kirchhoff.p-two-loop-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Two cells, 8 V with a 2 Ω resistor and 4 V with a 4 Ω resistor, are connected in parallel (positive terminals to the same junction) across a 4 Ω resistor. Neglecting internal resistance, find the current in each branch.",
      "modelAnswer": "Let V be the potential of the top junction relative to the bottom. Applying the junction rule, (8 − V)/2 + (4 − V)/4 = V/4.\nMultiplying by 4: 16 − 2V + 4 − V = V, so V = 5 V.\nSo 1.5 A flows from the 8 V cell, 0.25 A flows backwards through the 4 V cell (charging it), and 1.25 A flows through the 4 Ω resistor."
    },
    {
      "id": "kirchhoff.p-solve-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "State Kirchhoff's rules. A 10 V cell in series with 2 Ω and a 5 V cell in series with 1 Ω are connected in parallel (positive terminals to the same junction) across a 2 Ω resistor. Neglecting internal resistance, find the current in each branch.",
      "modelAnswer": "Junction rule: the total current entering a junction equals the total current leaving it.\nLoop rule: the algebraic sum of the changes in potential around any closed loop is zero.\nLet V be the potential of the top junction relative to the bottom; the branch currents are (10 − V)/2, (5 − V)/1 and V/2, and the junction rule gives (10 − V)/2 + (5 − V) = V/2.\nMultiplying by 2: 10 − V + 10 − 2V = V, so V = 5 V.\nSo 2.5 A flows from the 10 V cell through the 2 Ω resistor, and no current flows in the 5 V branch, since its emf just equals the junction voltage."
    },
    {
      "id": "kirchhoff.p-ar-charging",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Kirchhoff's loop rule applies even to loops containing a cell that is being charged.\n**Reason (R):** Kirchhoff's junction rule follows from conservation of charge.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R is about the junction rule, so it doesn't explain A."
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
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "kirchhoff.p-parallel-cells-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 6 V cell (internal resistance 1 Ω) and a 4 V cell (internal resistance 2 Ω) are connected in parallel, positive to positive, across a 4 Ω resistor. Find the current in the resistor and in each cell.",
      "modelAnswer": "The equivalent cell has ε = (6 × 2 + 4 × 1)/3 = 5.33 V and r = 2/3 Ω, so the current in the resistor is 5.33/(4 + 0.67) ≈ 1.14 A.\nThe terminal voltage is 1.14 × 4 ≈ 4.57 V.\nSo the 6 V cell supplies (6 − 4.57)/1 ≈ 1.43 A, and (4 − 4.57)/2 ≈ −0.29 A flows in the 4 V cell: 0.29 A is driven into it, charging it."
    },
    {
      "id": "kirchhoff.p-car-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "In a car, the alternator (emf 14 V, internal resistance 0.1 Ω) and the battery (emf 12 V, internal resistance 0.05 Ω) are connected in parallel, positive to positive, and together supply the headlamps, of total resistance 1 Ω. The figure shows the circuit.",
      "parts": [
        {
          "kind": "mcq",
          "id": "kirchhoff.p-car-d-1",
          "question": "Using Kirchhoff's rules, the voltage across the headlamps is about",
          "options": [
            {
              "text": "26 V",
              "feedback": "The sources are in parallel, not series."
            },
            {
              "text": "12.3 V",
              "correct": true,
              "feedback": "(14 − V)/0.1 + (12 − V)/0.05 = V/1 gives V = 380/31."
            },
            {
              "text": "13 V",
              "feedback": "Solve the junction equation."
            },
            {
              "text": "14 V",
              "feedback": "Current through r drops some voltage."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kirchhoff.p-car-d-2",
          "question": "The current supplied by the alternator is about",
          "options": [
            {
              "text": "140 A",
              "feedback": "ε/r is the short-circuit current."
            },
            {
              "text": "14 A",
              "feedback": "Use (ε − V)/r."
            },
            {
              "text": "12.3 A",
              "feedback": "That's the lamp current."
            },
            {
              "text": "17.4 A",
              "correct": true,
              "feedback": "(14 − 12.26)/0.1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kirchhoff.p-car-d-3",
          "question": "In the battery, about 5.2 A flows",
          "options": [
            {
              "text": "only when the engine is off",
              "feedback": "With the engine running, the alternator charges it."
            },
            {
              "text": "out of its positive terminal, so it helps light the lamps",
              "feedback": "The sign shows current flows into it."
            },
            {
              "text": "into its positive terminal, so the battery is being charged",
              "correct": true,
              "feedback": "(12 − 12.26)/0.05 is negative."
            },
            {
              "text": "in neither direction",
              "feedback": "V differs from its emf."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kirchhoff.p-car-d-4",
          "question": "The currents check out at the junction because",
          "options": [
            {
              "text": "the lamp current is zero",
              "feedback": "The lamps carry about 12 A."
            },
            {
              "text": "all three currents are equal",
              "feedback": "They differ."
            },
            {
              "text": "17.4 A in = 5.2 A to the battery + 12.3 A to the lamps (within rounding)",
              "correct": true,
              "feedback": "Junction rule."
            },
            {
              "text": "the battery current adds to the alternator's",
              "feedback": "The battery current is reversed."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Circuit: the alternator (14 V, 0.1 Ω) and the battery (12 V, 0.05 Ω) on two parallel branches between two rails, positive terminals on the same side, and the headlamps (1 Ω) on the bottom wire across the rails.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 191,
            "items": [
              {
                "line": [
                  25,
                  45,
                  112.0,
                  45
                ]
              },
              {
                "line": [
                  148.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  112.0,
                  45,
                  126.0,
                  45
                ]
              },
              {
                "line": [
                  134.0,
                  45,
                  148.0,
                  45
                ]
              },
              {
                "line": [
                  126.0,
                  31,
                  126.0,
                  59
                ]
              },
              {
                "line": [
                  134.0,
                  38,
                  134.0,
                  52
                ]
              },
              {
                "line": [
                  135.0,
                  38,
                  135.0,
                  52
                ]
              },
              {
                "line": [
                  133.0,
                  38,
                  133.0,
                  52
                ]
              },
              {
                "text": "alternator 14 V, 0.1 Ω",
                "at": [
                  130.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  101,
                  112.0,
                  101
                ]
              },
              {
                "line": [
                  148.0,
                  101,
                  235,
                  101
                ]
              },
              {
                "line": [
                  112.0,
                  101,
                  126.0,
                  101
                ]
              },
              {
                "line": [
                  134.0,
                  101,
                  148.0,
                  101
                ]
              },
              {
                "line": [
                  126.0,
                  87,
                  126.0,
                  115
                ]
              },
              {
                "line": [
                  134.0,
                  94,
                  134.0,
                  108
                ]
              },
              {
                "line": [
                  135.0,
                  94,
                  135.0,
                  108
                ]
              },
              {
                "line": [
                  133.0,
                  94,
                  133.0,
                  108
                ]
              },
              {
                "text": "battery 12 V, 0.05 Ω",
                "at": [
                  130.0,
                  129
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  161,
                  112.0,
                  161
                ]
              },
              {
                "line": [
                  148.0,
                  161,
                  235,
                  161
                ]
              },
              {
                "line": [
                  112.0,
                  161,
                  121.0,
                  161
                ]
              },
              {
                "line": [
                  139.0,
                  161,
                  148.0,
                  161
                ]
              },
              {
                "circle": [
                  130.0,
                  161,
                  9
                ]
              },
              {
                "line": [
                  123.6,
                  154.6,
                  136.4,
                  167.4
                ]
              },
              {
                "line": [
                  123.6,
                  167.4,
                  136.4,
                  154.6
                ]
              },
              {
                "text": "headlamps 1 Ω",
                "at": [
                  130.0,
                  189
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  101,
                  25,
                  161
                ]
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  101
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  161
                ]
              },
              {
                "circle": [
                  25,
                  101,
                  2.5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  235,
                  101,
                  2.5
                ],
                "fill": "solid"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "kirchhoff.p-network-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A battery of emf 12 V and internal resistance 1 Ω is connected to a 4 Ω resistor in series with a parallel pair of 6 Ω and 3 Ω. Find the current from the battery, the current in each resistor of the pair, the terminal voltage, and the power wasted in the battery.",
      "modelAnswer": "The parallel pair is 6 × 3/9 = 2 Ω, so the external resistance is 4 + 2 = 6 Ω.\nThe current from the battery is I = 12/(6 + 1) ≈ 1.71 A, which flows through the 4 Ω resistor.\nThe voltage across the pair is 1.71 × 2 ≈ 3.43 V, so 0.57 A flows in the 6 Ω and 1.14 A in the 3 Ω resistor (the junction rule checks: 0.57 + 1.14 = 1.71).\nThe terminal voltage is ε − Ir = 12 − 1.71 × 1 ≈ 10.3 V.\nThe power wasted inside the battery is I²r = 1.71² × 1 ≈ 2.9 W."
    },
  ],
  // practice-bank:end
};
