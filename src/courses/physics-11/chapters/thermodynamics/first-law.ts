import type { Topic } from "../../schema";
import { ar } from "../shared";

export const firstLaw: Topic = {
  id: "first-law",
  title: "First law of thermodynamics",
  summary: "Energy in as heat goes two places: into the gas, and out as work. The books always balance.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["In a pressure cooker the lid is pushed up by the steam until the whistle lifts."],
      question: {
        kind: "mcq",
        id: "first-law.cooker",
        question: "The heat from the flame goes where?",
        options: [
          {
            text: "Partly into the internal energy of the steam and water, partly into work pushing on the whistle and surroundings",
            correct: true,
            feedback: "Yes. Heat supplied = increase in internal energy + work done by the system. That's the first law.",
          },
          { text: "All of it into lifting the whistle", feedback: "Most of it raises the internal energy of the contents. Only part goes into work." },
          { text: "It's destroyed as the steam escapes", feedback: "Energy is never destroyed, only transferred. The first law keeps the account." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Energy is never created or destroyed. Heat put into a gas has only two places to go: into the gas's own internal energy, or back out as work done by the gas.",
      ],
    },
    {
      type: "name-it",
      term: "First law of thermodynamics",
      statement:
        "Heat supplied to a system ($\\Delta Q$) equals the increase in its internal energy ($\\Delta U$) plus the work done by the system ($\\Delta W$). It is conservation of energy, including heat. For a gas pushing against constant pressure, $\\Delta W = P\\Delta V$.",
      formula: "\\Delta Q = \\Delta U + \\Delta W",
    },
    {
      type: "predict",
      messages: ["A gas absorbs 500 J of heat and does 200 J of work pushing a piston."],
      question: {
        kind: "mcq",
        id: "first-law.simple",
        question: "What is the change in its internal energy?",
        options: [
          { text: "+300 J", correct: true, feedback: "Yes. $\\Delta U = \\Delta Q - \\Delta W = 500 - 200$." },
          { text: "+700 J", feedback: "Work done by the gas takes energy out: subtract it." },
          { text: "−300 J", feedback: "More energy came in as heat than left as work, so $U$ rises." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You compress a gas, doing 100 J of work on it, while it loses 40 J of heat to the surroundings."],
      question: {
        kind: "mcq",
        id: "first-law.compress",
        question: "What is $\\Delta U$?",
        options: [
          { text: "+60 J", correct: true, feedback: "Yes. $\\Delta Q = -40$ J, $\\Delta W = -100$ J (done on it): $\\Delta U = -40 - (-100) = +60$ J." },
          { text: "−140 J", feedback: "Work done on the gas is negative $\\Delta W$, and subtracting a negative adds." },
          { text: "+140 J", feedback: "It lost 40 J as heat: that's $\\Delta Q = -40$ J." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Boil 10 g of water at 1 atm. It absorbs $\\Delta Q = mL_v = 22\\,560$ J. Its volume grows from 10 cm³ to about 16 710 cm³.",
        "Work done pushing back the air: $P\\Delta V = 1.013 \\times 10^5 \\times 0.0167 \\approx 1690$ J. So $\\Delta U \\approx 20\\,870$ J. Most of the heat goes into pulling the molecules apart.",
      ],
    },
    {
      type: "worked",
      problem: "A gas in a cylinder absorbs 800 J of heat and expands at a constant pressure of $1.0 \\times 10^5$ Pa from 2.0 L to 5.0 L. Find the work done and the change in internal energy.",
      steps: [
        "Work by the gas: $\\Delta W = P\\Delta V = 1.0 \\times 10^5 \\times 3.0 \\times 10^{-3}$ $= 300$ J (1 L $= 10^{-3}$ m³).",
        "First law: $\\Delta U = \\Delta Q - \\Delta W = 800 - 300$.",
      ],
      answer: "300 J of work; internal energy rises by 500 J.",
    },
    {
      type: "explain-it",
      id: "first-law.explain-path",
      prompt: "$\\Delta Q$ and $\\Delta W$ depend on the path between two states, yet $\\Delta Q - \\Delta W$ does not. Why?",
      modelAnswer:
        "By the first law, $\\Delta Q - \\Delta W = \\Delta U$. Internal energy is a state variable, so its change depends only on the initial and final states. Different paths can share out the energy differently between heat and work, but their difference always equals the same $\\Delta U$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "first-law.exam-state",
          question: "State the first law of thermodynamics.",
          modelAnswer: "Heat supplied to a system equals the increase in its internal energy plus the work done by it: $\\Delta Q = \\Delta U + \\Delta W$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "first-law.exam-ar-isothermal",
          question:
            "**Assertion (A):** When an ideal gas expands isothermally, all the heat it absorbs is converted into work.\n**Reason (R):** The internal energy of an ideal gas depends only on its temperature.",
          options: ar(0, [
            "Correct. Constant $T$ means $\\Delta U = 0$, so $\\Delta Q = \\Delta W$.",
            "R is why $\\Delta U = 0$ here, so it does explain A.",
            "R is true for an ideal gas.",
            "A is true: $\\Delta Q = \\Delta W$ when $\\Delta U = 0$.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "first-law.exam-heater",
          question: "A 200 W heater supplies heat to a system, which does work at 150 J s⁻¹. At what rate does its internal energy increase?",
          modelAnswer: "$\\Delta U/\\Delta t = \\Delta Q/\\Delta t - \\Delta W/\\Delta t$ $= 200 - 150$ $= 50$ J s⁻¹ (50 W).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "first-law.exam-paths",
          question: "A gas goes from state A to state B by path 1 (absorbs 80 J, does 30 J of work) or path 2 (absorbs 60 J). How much work does it do on path 2?",
          options: [
            { text: "10 J", correct: true, feedback: "Yes. $\\Delta U = 80 - 30 = 50$ J on any path; path 2: $\\Delta W = 60 - 50 = 10$ J." },
            { text: "30 J", feedback: "Work depends on the path. $\\Delta U$ is what stays the same: 50 J." },
            { text: "50 J", feedback: "50 J is $\\Delta U$. Work on path 2 is $60 - 50$." },
            { text: "−20 J", feedback: "$\\Delta W = \\Delta Q - \\Delta U = 60 - 50 = 10$ J." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "First law of thermodynamics", meaning: "Heat supplied = increase in internal energy + work done by the system." },
      ],
      formulas: [
        { tex: "\\Delta Q = \\Delta U + \\Delta W", note: "Physics sign convention.", units: "J" },
        { tex: "\\Delta W = P\\,\\Delta V", note: "Work at constant pressure.", units: "J (Pa × m³)" },
      ],
      points: [
        "It is conservation of energy including heat.",
        "Isothermal ideal gas: $\\Delta U = 0$, so $\\Delta Q = \\Delta W$.",
        "Boiling water: most heat goes into $\\Delta U$, a little into $P\\Delta V$.",
      ],
      mistakes: [
        "Don't treat work done on the gas as positive in the physics convention.",
        "Don't forget heat lost is negative.",
      ],
      examTips: [
        "Heat given out and work done on the system are negative.",
        "$\\Delta Q - \\Delta W$ is path-independent.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "first-law.p-state",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The first law of thermodynamics (with $\\Delta W$ the work done by the system) is",
      "options": [
        {
          "text": "$\\Delta Q = \\Delta U - \\Delta W$",
          "feedback": "Work done by the system is added."
        },
        {
          "text": "$\\Delta Q = \\Delta U + \\Delta W$",
          "correct": true,
          "feedback": "Heat supplied = rise in internal energy + work done by the system."
        },
        {
          "text": "$\\Delta U = \\Delta Q + \\Delta W$",
          "feedback": "With W done by the system, it's $\\Delta U = \\Delta Q - \\Delta W$."
        },
        {
          "text": "$\\Delta Q = \\Delta W$",
          "feedback": "Only when $\\Delta U = 0$."
        }
      ]
    },
    {
      "id": "first-law.p-calc",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A gas absorbs 500 J of heat and does 200 J of work. Find the change in its internal energy.",
      "modelAnswer": "By the first law, $\\Delta U = \\Delta Q - \\Delta W = 500 - 200$.\nSo the internal energy increases by 300 J."
    },
    {
      "id": "first-law.p-cyclic",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Apply the first law to a cyclic process. What does the area enclosed by the cycle on a P–V diagram represent?",
      "modelAnswer": "In a cyclic process the system returns to its initial state, so its internal energy is unchanged: $\\Delta U = 0$ and the net heat absorbed equals the net work done.\nThe area enclosed by the cycle on a P–V diagram equals this net work done in one cycle."
    },
    {
      "id": "first-law.p-w-pdv",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Show that the work done by a gas expanding against a piston is $W = \\int P\\,dV$, and explain its meaning on a P–V diagram.",
      "modelAnswer": "If the gas at pressure $P$ pushes a piston of area $A$ outwards by a small distance $dx$, the force is $PA$ and the work done is $PA\\,dx$.\nSince $A\\,dx = dV$, the small amount of work is $dW = P\\,dV$, and the total for the expansion is $W = \\int_{V_1}^{V_2} P\\,dV$.\nOn a P–V diagram this is the area under the curve between $V_1$ and $V_2$."
    },
    {
      "id": "first-law.p-first-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State the first law of thermodynamics and explain the sign conventions. (b) Apply it to (i) an isothermal process, (ii) an adiabatic process, (iii) an isochoric process, (iv) a cyclic process.",
      "modelAnswer": "(a) The heat supplied to a system equals the increase in its internal energy plus the work done by the system: $\\Delta Q = \\Delta U + \\Delta W$; this is conservation of energy.\nHeat absorbed by the system and work done by the system are positive, while heat given out and work done on the system are negative.\n(b)(i) In an isothermal process of an ideal gas $\\Delta U = 0$, so $\\Delta Q = \\Delta W$.\n(ii) In an adiabatic process $\\Delta Q = 0$, so $\\Delta W = -\\Delta U$: the gas cools when it expands and warms when compressed; (iii) in an isochoric process $\\Delta W = 0$, so $\\Delta Q = \\Delta U$.\n(iv) In a cyclic process $\\Delta U = 0$, so the net heat absorbed equals the net work done."
    },
    {
      "id": "first-law.p-rectangle-cycle",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A gas is taken round the cycle A → B → C → D → A shown on the P–V diagram. Find the work done in each step, the net work and the net heat absorbed. Is this an engine or a refrigerator cycle?",
      "modelAnswer": "A → B is an isobaric expansion, so the work done by the gas is $P\\Delta V = 2 \\times 10^5 \\times 2 \\times 10^{-3} = 400$ J.\nB → C and D → A are isochoric, so no work is done in these steps.\nC → D is an isobaric compression, so the work done by the gas is $1 \\times 10^5 \\times (-2 \\times 10^{-3}) = -200$ J.\nThe net work done is $400 - 200 = 200$ J, the area of the rectangle, and since $\\Delta U = 0$ for a cycle, the net heat absorbed is also 200 J.\nThe cycle runs clockwise on the P–V diagram and produces net work, so it is an engine cycle.",
      "figure": {
        "alt": "P–V diagram of a cycle: A (1 L, 2 × 10⁵ Pa) to B (3 L, 2 × 10⁵ Pa) to C (3 L, 1 × 10⁵ Pa) to D (1 L, 1 × 10⁵ Pa) and back to A, a rectangle traced clockwise.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V (L)",
              "max": 3.6,
              "ticks": [
                1,
                2,
                3
              ]
            },
            "y": {
              "label": "P (10⁵ Pa)",
              "max": 2.5,
              "ticks": [
                1,
                2
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    1,
                    2
                  ],
                  [
                    3,
                    2
                  ],
                  [
                    3,
                    1
                  ],
                  [
                    1,
                    1
                  ],
                  [
                    1,
                    2
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  1,
                  2
                ],
                "text": "A",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  3,
                  2
                ],
                "text": "B",
                "dot": true
              },
              {
                "at": [
                  3,
                  1
                ],
                "text": "C",
                "dot": true
              },
              {
                "at": [
                  1,
                  1
                ],
                "text": "D",
                "dot": true,
                "anchor": "end"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "first-law.p-ar-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The first law of thermodynamics is a statement of conservation of energy.\n**Reason (R):** The internal energy of an ideal gas depends only on its temperature.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. The first law is energy conservation because heat in = rise in internal energy + work out."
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
      "id": "first-law.p-ar-cycle",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** In a cyclic process, the net heat absorbed equals the net work done.\n**Reason (R):** In a cyclic process, the change in internal energy is zero.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. With ΔU = 0, the first law gives Q = W."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: the gas returns to its starting state."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "first-law.p-case-first-law",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The first law of thermodynamics: $\\Delta Q = \\Delta U + \\Delta W$, where $\\Delta Q$ is heat supplied to the system and $\\Delta W$ the work done by it.",
      "parts": [
        {
          "kind": "mcq",
          "id": "first-law.p-case-first-law-1",
          "question": "A gas absorbs 500 J of heat and does 200 J of work. Its internal energy",
          "options": [
            {
              "text": "doesn't change",
              "feedback": "ΔU = 300 J."
            },
            {
              "text": "rises by 700 J",
              "feedback": "Work done by the gas is subtracted."
            },
            {
              "text": "falls by 300 J",
              "feedback": "It rises."
            },
            {
              "text": "rises by 300 J",
              "correct": true,
              "feedback": "500 − 200."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-law.p-case-first-law-2",
          "question": "300 J of work is done on a gas and 100 J of heat leaves it. Its internal energy",
          "options": [
            {
              "text": "rises by 400 J",
              "feedback": "Heat leaving is negative."
            },
            {
              "text": "falls by 400 J",
              "feedback": "ΔU = −100 + 300 = 200."
            },
            {
              "text": "falls by 200 J",
              "feedback": "Work done on it adds energy."
            },
            {
              "text": "rises by 200 J",
              "correct": true,
              "feedback": "$\\Delta U = -100 - (-300)$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-law.p-case-first-law-3",
          "question": "The first law is a form of",
          "options": [
            {
              "text": "the zeroth law",
              "feedback": "That's about temperature."
            },
            {
              "text": "conservation of momentum",
              "feedback": "It's about energy."
            },
            {
              "text": "Newton's second law",
              "feedback": "It's about energy."
            },
            {
              "text": "conservation of energy",
              "correct": true,
              "feedback": "Energy is neither created nor destroyed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-law.p-case-first-law-4",
          "question": "In an isochoric (constant volume) process",
          "options": [
            {
              "text": "the pressure stays constant",
              "feedback": "That's isobaric."
            },
            {
              "text": "ΔU = 0",
              "feedback": "That's isothermal."
            },
            {
              "text": "no work is done, so ΔQ = ΔU",
              "correct": true,
              "feedback": "Volume doesn't change."
            },
            {
              "text": "ΔQ = 0",
              "feedback": "That's adiabatic."
            }
          ]
        }
      ]
    },
    {
      "id": "first-law.p-case-cycle",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A gas is taken round the triangular cycle A → B → C → A shown: A (1 L, 1 × 10⁵ Pa), B (3 L, 1 × 10⁵ Pa), C (1 L, 3 × 10⁵ Pa).",
      "parts": [
        {
          "kind": "mcq",
          "id": "first-law.p-case-cycle-1",
          "question": "The work done by the gas from A to B is",
          "options": [
            {
              "text": "0",
              "feedback": "The volume changes."
            },
            {
              "text": "200 J",
              "correct": true,
              "feedback": "$P\\Delta V = 10^5 \\times 2 \\times 10^{-3}$."
            },
            {
              "text": "400 J",
              "feedback": "ΔV = 2 L."
            },
            {
              "text": "−200 J",
              "feedback": "It expands, so the work is positive."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-law.p-case-cycle-2",
          "question": "From C to A, the work done is",
          "options": [
            {
              "text": "400 J",
              "feedback": "ΔV = 0."
            },
            {
              "text": "−400 J",
              "feedback": "Isochoric means no work."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "Volume is constant."
            },
            {
              "text": "200 J",
              "feedback": "No volume change."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-law.p-case-cycle-3",
          "question": "The net work done in the cycle is",
          "options": [
            {
              "text": "400 J",
              "feedback": "Area of the triangle is 200 J."
            },
            {
              "text": "0",
              "feedback": "The enclosed area isn't zero."
            },
            {
              "text": "−200 J (work done on the gas)",
              "correct": true,
              "feedback": "Area of triangle $\\tfrac12 \\times 2 \\times 10^{-3} \\times 2 \\times 10^5 = 200$ J, traced anticlockwise."
            },
            {
              "text": "+200 J",
              "feedback": "A → B → C → A goes anticlockwise on this diagram."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "first-law.p-case-cycle-4",
          "question": "In this cycle, the net heat",
          "options": [
            {
              "text": "absorbed is 200 J",
              "feedback": "Net work is done on the gas."
            },
            {
              "text": "is 400 J",
              "feedback": "It equals the enclosed area."
            },
            {
              "text": "given out by the gas is 200 J",
              "correct": true,
              "feedback": "ΔU = 0, so Q = W = −200 J."
            },
            {
              "text": "is zero",
              "feedback": "Q equals the net work."
            }
          ]
        }
      ],
      "figure": {
        "alt": "P–V diagram of a triangular cycle: A (1 L, 1 × 10⁵ Pa) to B (3 L, 1 × 10⁵ Pa) to C (1 L, 3 × 10⁵ Pa) and back to A.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V (L)",
              "max": 3.6,
              "ticks": [
                1,
                2,
                3
              ]
            },
            "y": {
              "label": "P (10⁵ Pa)",
              "max": 3.5,
              "ticks": [
                1,
                2,
                3
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    1,
                    1
                  ],
                  [
                    3,
                    1
                  ],
                  [
                    1,
                    3
                  ],
                  [
                    1,
                    1
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  1,
                  1
                ],
                "text": "A",
                "dot": true,
                "anchor": "end"
              },
              {
                "at": [
                  3,
                  1
                ],
                "text": "B",
                "dot": true
              },
              {
                "at": [
                  1,
                  3
                ],
                "text": "C",
                "dot": true,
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
