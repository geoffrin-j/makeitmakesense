import type { Topic } from "../../schema";
import { ar } from "../shared";

export const emfInternal: Topic = {
  id: "emf-internal",
  title: "Cells, emf and internal resistance",
  summary: "A new torch cell says 1.5 V, but across a working bulb you'll measure less. The missing volts are used up inside the cell itself.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A voltmeter across a cell reads 1.50 V with nothing else connected. You connect a bulb, and the reading drops to 1.35 V."],
      question: {
        kind: "mcq",
        id: "emf-internal.drop",
        question: "Where did the 0.15 V go?",
        options: [
          {
            text: "It's used to drive the current through the cell's own internal resistance",
            correct: true,
            feedback: "Yes. V = ε − Ir: the bigger the current, the bigger the drop.",
          },
          { text: "The cell instantly lost some of its charge", feedback: "The reading would recover if you disconnected the bulb." },
          { text: "The voltmeter became inaccurate", feedback: "It's a real effect inside the cell." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Inside a cell, chemical reactions keep one electrode at a higher potential than the other. They push charge from the negative to the positive terminal, against the field: that's what keeps a current going round a circuit.",
        "The potential difference between the terminals when no current flows is the cell's **emf**, ε. Despite its name, it's not a force: it's a potential difference, measured in volts.",
        "The electrolyte inside the cell also resists the current. This **internal resistance**, r, wastes some energy whenever current flows.",
      ],
    },
    {
      type: "derivation",
      title: "Terminal voltage and current",
      steps: [
        "A cell of emf ε and internal resistance r is connected to an external resistor R. The current I flows through both.",
        "Going round the circuit, the emf equals the total drop: $\\varepsilon = IR + Ir$.",
        "So $I = \\frac{\\varepsilon}{R + r}$.",
        "The terminal voltage is the drop across R: $V = IR = \\varepsilon - Ir$.",
      ],
      result: "I = \\frac{\\varepsilon}{R + r},\\quad V = \\varepsilon - Ir",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "emf-internal.short",
        question: "If the terminals are joined by a thick copper wire (R ≈ 0), the current is:",
        options: [
          { text: "ε/r, the largest current the cell can give", correct: true, feedback: "Yes. This short-circuit current can damage the cell." },
          { text: "infinite", feedback: "The internal resistance limits it." },
          { text: "zero", feedback: "A huge current flows." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: “The terminal voltage of a cell is always equal to its emf.”"],
      question: {
        kind: "mcq",
        id: "emf-internal.equal",
        question: "When is that true?",
        options: [
          { text: "Only when no current flows (open circuit), or if r = 0", correct: true, feedback: "Yes. With a current, V = ε − Ir < ε." },
          { text: "Always", feedback: "Ir is lost inside when current flows." },
          { text: "Only when the external resistance is very small", feedback: "That's when V is furthest below ε." },
        ],
      },
    },
    {
      type: "visual",
      visual: "internal-resistance",
      caption: "Change the load. How does the terminal voltage change, and when does the load get the most power?",
    },
    {
      type: "worked",
      problem: "A cell of emf 1.5 V and internal resistance 0.5 Ω is connected to a 2.5 Ω resistor. Find the current, the terminal voltage, and the short-circuit current.",
      steps: [
        "$I = \\frac{\\varepsilon}{R + r} = \\frac{1.5}{3.0}$ $= 0.5$ A.",
        "$V = \\varepsilon - Ir = 1.5 - 0.5 \\times 0.5$ $= 1.25$ V.",
        "Short circuit: $I = \\frac{\\varepsilon}{r} = \\frac{1.5}{0.5}$ $= 3$ A.",
      ],
      answer: "0.5 A; 1.25 V; 3 A.",
    },
    {
      type: "explain-it",
      id: "emf-internal.explain",
      prompt: "Define the emf and internal resistance of a cell. Derive the relation between emf, terminal voltage and current.",
      modelAnswer:
        "The emf of a cell is the potential difference between its terminals when no current is drawn from it; it is the energy supplied by the cell per unit charge. The internal resistance is the resistance offered by the electrolyte and electrodes inside the cell to the flow of current. When the cell drives a current I through an external resistance R, the same current passes through r, so ε = IR + Ir, giving I = ε/(R + r). The terminal voltage is V = IR = ε − Ir, which is less than the emf when current flows.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "emf-internal.exam-v",
          question: "When is the terminal voltage of a cell equal to its emf?",
          modelAnswer: "When no current is drawn from it (open circuit).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "emf-internal.exam-ar-graph",
          question:
            "**Assertion (A):** A graph of terminal voltage V against current I for a cell is a straight line with negative slope.\n**Reason (R):** V = ε − Ir, so the slope is −r and the intercept on the V-axis is ε.",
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
          id: "emf-internal.exam-find-r",
          question: "A cell gives a terminal voltage of 1.8 V when 0.3 A is drawn, and 1.6 V when 0.5 A is drawn. Find its emf and internal resistance.",
          modelAnswer: "From V = ε − Ir: 1.8 = ε − 0.3r and 1.6 = ε − 0.5r.\nSubtracting, 0.2r = 0.2, so r = 1 Ω and ε = 2.1 V.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "emf-internal.exam-charging",
          question: "A 12 V battery of internal resistance 0.5 Ω is being charged by a current of 4 A. Its terminal voltage during charging is:",
          options: [
            { text: "14 V", correct: true, feedback: "Yes. When charging, current enters the positive terminal: V = ε + Ir." },
            { text: "10 V", feedback: "That's discharging." },
            { text: "12 V", feedback: "A current flows, so there's an Ir term." },
            { text: "24 V", feedback: "Ir = 2 V." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "emf ε", meaning: "Terminal p.d. on open circuit; energy supplied per unit charge." },
        { term: "Internal resistance r", meaning: "Resistance of the cell's electrolyte and electrodes." },
      ],
      formulas: [
        { tex: "I = \\frac{\\varepsilon}{R + r}", note: "Current in the circuit." },
        { tex: "V = \\varepsilon - Ir", note: "Terminal voltage, discharging." },
        { tex: "V = \\varepsilon + Ir", note: "Terminal voltage, charging." },
      ],
      points: ["V–I graph: intercept ε, slope −r.", "Short-circuit current ε/r."],
      mistakes: ["Emf is a potential difference, not a force."],
      examTips: ["Two readings of (I, V) give two equations for ε and r."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "emf-internal.p-emf",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The emf of a cell equals its terminal voltage when",
      "options": [
        {
          "text": "it is being charged",
          "feedback": "Then V = ε + Ir."
        },
        {
          "text": "no current is drawn from it",
          "correct": true,
          "feedback": "Then there's no Ir drop."
        },
        {
          "text": "the external resistance is very small",
          "feedback": "Then V is much less than ε."
        },
        {
          "text": "it is short-circuited",
          "feedback": "Then the terminal voltage is zero."
        }
      ]
    },
    {
      "id": "emf-internal.p-terminal-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A cell of emf 2 V and internal resistance 0.5 Ω is connected to a 3.5 Ω resistor. Find the current and the terminal voltage.",
      "modelAnswer": "The current is I = ε/(R + r) = 2/(3.5 + 0.5) = 0.5 A.\nThe terminal voltage is V = ε − Ir = 2 − 0.5 × 0.5 = 1.75 V."
    },
    {
      "id": "emf-internal.p-torch-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A torch cell has an emf of 1.5 V and an internal resistance of 0.3 Ω. It lights a bulb of resistance 2.7 Ω. The figure shows the circuit.",
      "parts": [
        {
          "kind": "mcq",
          "id": "emf-internal.p-torch-e-1",
          "question": "The current in the circuit is",
          "options": [
            {
              "text": "5 A",
              "feedback": "That's the short-circuit current."
            },
            {
              "text": "0.5 A",
              "correct": true,
              "feedback": "I = ε/(R + r) = 1.5/3."
            },
            {
              "text": "0.56 A",
              "feedback": "Include r in the total resistance."
            },
            {
              "text": "4.5 A",
              "feedback": "Divide ε by R + r."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "emf-internal.p-torch-e-2",
          "question": "The terminal voltage of the cell is",
          "options": [
            {
              "text": "1.35 V",
              "correct": true,
              "feedback": "V = ε − Ir = 1.5 − 0.15."
            },
            {
              "text": "0.15 V",
              "feedback": "That's the drop inside the cell."
            },
            {
              "text": "1.5 V",
              "feedback": "Current flows, so V < ε."
            },
            {
              "text": "1.65 V",
              "feedback": "Subtract Ir when discharging."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "emf-internal.p-torch-e-3",
          "question": "The power delivered to the bulb is about",
          "options": [
            {
              "text": "0.75 W",
              "feedback": "That's the total εI."
            },
            {
              "text": "0.075 W",
              "feedback": "That's the power wasted inside the cell."
            },
            {
              "text": "0.68 W",
              "correct": true,
              "feedback": "I²R = 0.25 × 2.7."
            },
            {
              "text": "1.35 W",
              "feedback": "P = I²R."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "emf-internal.p-torch-e-4",
          "question": "If the cell's terminals are shorted by a thick wire, the current is about",
          "options": [
            {
              "text": "zero",
              "feedback": "A large current flows."
            },
            {
              "text": "0.5 A",
              "feedback": "The external resistance is now almost zero."
            },
            {
              "text": "5 A",
              "correct": true,
              "feedback": "ε/r = 1.5/0.3."
            },
            {
              "text": "infinite",
              "feedback": "The internal resistance limits it."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Circuit: a cell (emf 1.5 V, internal resistance 0.3 Ω) on the top wire and a bulb of 2.7 Ω on the bottom wire, in a single loop.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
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
                "text": "1.5 V, 0.3 Ω",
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
                  145,
                  112.0,
                  145
                ]
              },
              {
                "line": [
                  148.0,
                  145,
                  235,
                  145
                ]
              },
              {
                "line": [
                  112.0,
                  145,
                  121.0,
                  145
                ]
              },
              {
                "line": [
                  139.0,
                  145,
                  148.0,
                  145
                ]
              },
              {
                "circle": [
                  130.0,
                  145,
                  9
                ]
              },
              {
                "line": [
                  123.6,
                  138.6,
                  136.4,
                  151.4
                ]
              },
              {
                "line": [
                  123.6,
                  151.4,
                  136.4,
                  138.6
                ]
              },
              {
                "text": "2.7 Ω",
                "at": [
                  130.0,
                  173
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  145
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  145
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "emf-internal.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Define the emf and internal resistance of a cell. Derive expressions for the current in a circuit and for the terminal voltage. Sketch the graph of terminal voltage against current.",
      "modelAnswer": "The emf ε of a cell is the potential difference between its terminals when no current is drawn from it.\nThe internal resistance r is the resistance offered by the electrolyte and electrodes inside the cell.\nWhen the cell drives a current I through an external resistance R, the same current flows through r, so ε = IR + Ir, giving I = ε/(R + r).\nThe terminal voltage is V = IR = ε − Ir, which is less than ε whenever a current flows.\nA graph of V against I is a straight line with intercept ε on the V-axis and slope −r."
    },
    {
      "id": "emf-internal.p-ar-drop",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The terminal voltage of a cell is less than its emf while it supplies a current.\n**Reason (R):** The emf of a cell depends on the materials of its electrodes and electrolyte.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A. The drop is Ir across the internal resistance."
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
      "id": "emf-internal.p-two-readings-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A battery gives a terminal voltage of 2.5 V when supplying 0.5 A, and 2.0 V when supplying 1.0 A. Find its emf, internal resistance and short-circuit current.",
      "modelAnswer": "From V = ε − Ir: 2.5 = ε − 0.5r and 2.0 = ε − 1.0r.\nSubtracting gives 0.5r = 0.5, so r = 1 Ω and ε = 2.5 + 0.5 = 3 V.\nThe short-circuit current is ε/r = 3/1 = 3 A."
    },
    {
      "id": "emf-internal.p-half",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A cell of emf ε and internal resistance r drives a current through an external resistance R. The current is half the short-circuit current when",
      "options": [
        {
          "text": "R = r",
          "correct": true,
          "feedback": "ε/(R + r) = ε/2r."
        },
        {
          "text": "R = 2r",
          "feedback": "That gives one third."
        },
        {
          "text": "R = 0",
          "feedback": "That's the full short-circuit current."
        },
        {
          "text": "R = r/2",
          "feedback": "That gives two thirds."
        }
      ]
    },
    {
      "id": "emf-internal.p-charge-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A 12 V battery of internal resistance 0.5 Ω is charged from an 18 V supply through a 2.5 Ω resistor. Find the charging current and the battery's terminal voltage while charging.",
      "modelAnswer": "The emfs oppose, so I = (18 − 12)/(2.5 + 0.5) = 2 A.\nWhile charging, the current enters the positive terminal, so V = ε + Ir = 12 + 2 × 0.5 = 13 V."
    },
    {
      "id": "emf-internal.p-efficiency-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A battery of emf 12 V and internal resistance 2 Ω is connected to a load of resistance 4 Ω.",
      "parts": [
        {
          "kind": "mcq",
          "id": "emf-internal.p-efficiency-d-1",
          "question": "The current is",
          "options": [
            {
              "text": "3 A",
              "feedback": "Include the internal resistance."
            },
            {
              "text": "6 A",
              "feedback": "That's the short-circuit current."
            },
            {
              "text": "2 A",
              "correct": true,
              "feedback": "12/(4 + 2)."
            },
            {
              "text": "1 A",
              "feedback": "12/6 = 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "emf-internal.p-efficiency-d-2",
          "question": "The terminal voltage is",
          "options": [
            {
              "text": "12 V",
              "feedback": "A current flows, so V < ε."
            },
            {
              "text": "16 V",
              "feedback": "Discharging: subtract Ir."
            },
            {
              "text": "8 V",
              "correct": true,
              "feedback": "12 − 2 × 2."
            },
            {
              "text": "4 V",
              "feedback": "That's the drop inside."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "emf-internal.p-efficiency-d-3",
          "question": "The power wasted inside the battery is",
          "options": [
            {
              "text": "16 W",
              "feedback": "That's the power in the load."
            },
            {
              "text": "4 W",
              "feedback": "I²r = 2² × 2."
            },
            {
              "text": "24 W",
              "feedback": "That's the total εI."
            },
            {
              "text": "8 W",
              "correct": true,
              "feedback": "I²r = 4 × 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "emf-internal.p-efficiency-d-4",
          "question": "The fraction of the battery's power delivered to the load is about",
          "options": [
            {
              "text": "67 %",
              "correct": true,
              "feedback": "V/ε = 8/12."
            },
            {
              "text": "100 %",
              "feedback": "Some is lost in r."
            },
            {
              "text": "50 %",
              "feedback": "That's when R = r."
            },
            {
              "text": "33 %",
              "feedback": "That's the fraction wasted."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
