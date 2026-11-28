import type { Topic } from "../../schema";
import { ar } from "../shared";

export const cellCombinations: Topic = {
  id: "cell-combinations",
  title: "Cells in series and in parallel",
  summary: "Cells in series add their emfs and their internal resistances. In parallel, the result is a weighted average, with a smaller internal resistance.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A TV remote takes two 1.5 V cells, placed end to end, positive to negative."],
      question: {
        kind: "mcq",
        id: "cell-combinations.remote",
        question: "What emf does the remote get, and what happens to the internal resistance?",
        options: [
          { text: "3 V, and the internal resistances add too", correct: true, feedback: "Yes. In series, emfs and internal resistances both add." },
          { text: "1.5 V, with half the internal resistance", feedback: "That's two identical cells in parallel." },
          { text: "3 V, with no internal resistance", feedback: "Each cell still has its internal resistance." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Two cells in series",
      steps: [
        "Cells (ε₁, r₁) and (ε₂, r₂) are joined in series between points A, B and C, carrying current I.",
        "$V_A - V_B = \\varepsilon_1 - Ir_1$ and $V_B - V_C = \\varepsilon_2 - Ir_2$.",
        "Adding: $V_A - V_C = (\\varepsilon_1 + \\varepsilon_2) - I(r_1 + r_2)$.",
        "This is like one cell with $\\varepsilon_{eq} = \\varepsilon_1 + \\varepsilon_2$ and $r_{eq} = r_1 + r_2$. If one cell is reversed, $\\varepsilon_{eq} = \\varepsilon_1 - \\varepsilon_2$, but the internal resistances still add.",
      ],
      result: "\\varepsilon_{eq} = \\varepsilon_1 + \\varepsilon_2,\\quad r_{eq} = r_1 + r_2",
    },
    {
      type: "derivation",
      title: "Two cells in parallel",
      steps: [
        "Cells (ε₁, r₁) and (ε₂, r₂) are joined with their positive terminals together; the terminal voltage V is common, and currents I₁, I₂ combine to $I = I_1 + I_2$.",
        "$V = \\varepsilon_1 - I_1r_1$ and $V = \\varepsilon_2 - I_2r_2$, so $I_1 = \\frac{\\varepsilon_1 - V}{r_1}$ and $I_2 = \\frac{\\varepsilon_2 - V}{r_2}$.",
        "Adding: $I = \\frac{\\varepsilon_1}{r_1} + \\frac{\\varepsilon_2}{r_2} - V\\left(\\frac{1}{r_1} + \\frac{1}{r_2}\\right)$.",
        "Rearranging into the form $V = \\varepsilon_{eq} - Ir_{eq}$ gives $\\frac{1}{r_{eq}} = \\frac{1}{r_1} + \\frac{1}{r_2}$ and the equivalent emf below.",
      ],
      result: "\\varepsilon_{eq} = \\frac{\\varepsilon_1r_2 + \\varepsilon_2r_1}{r_1 + r_2}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "cell-combinations.identical",
        question: "n identical cells (ε, r) are joined in parallel. The combination has:",
        options: [
          { text: "emf ε and internal resistance r/n", correct: true, feedback: "Yes. Same emf, but it can supply more current." },
          { text: "emf nε and internal resistance nr", feedback: "That's series." },
          { text: "emf ε/n and internal resistance r/n", feedback: "Identical cells in parallel keep emf ε." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When is each useful? Series raises the emf, for devices that need a higher voltage. Parallel keeps the emf but lowers the internal resistance, so more current can be drawn with less loss inside.",
        "With n identical cells across an external R: series gives I = nε/(R + nr), parallel gives I = ε/(R + r/n). Series wins when R ≫ r; parallel wins when R ≪ r.",
      ],
    },
    {
      type: "trap",
      messages: ["A 6 V cell and a 2 V cell are connected in series but with like terminals together (opposing)."],
      question: {
        kind: "mcq",
        id: "cell-combinations.oppose",
        question: "The effective emf and internal resistance are:",
        options: [
          { text: "4 V; the sum of the internal resistances", correct: true, feedback: "Yes. Emfs subtract, but every resistance still carries the current." },
          { text: "4 V; the difference of the internal resistances", feedback: "Resistances never subtract." },
          { text: "8 V; the sum of the internal resistances", feedback: "Opposing emfs subtract." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Cells of (2.0 V, 1.0 Ω) and (1.5 V, 0.5 Ω) are connected in parallel across a 1.33 Ω resistor. Find the equivalent emf, internal resistance and the current in the resistor.",
      steps: [
        "$\\varepsilon_{eq} = \\frac{2.0 \\times 0.5 + 1.5 \\times 1.0}{1.0 + 0.5}$ $= \\frac{2.5}{1.5} \\approx 1.67$ V.",
        "$r_{eq} = \\frac{1.0 \\times 0.5}{1.5}$ $\\approx 0.33$ Ω.",
        "$I = \\frac{1.67}{1.33 + 0.33}$ $\\approx 1.0$ A.",
      ],
      answer: "1.67 V, 0.33 Ω, about 1.0 A.",
    },
    {
      type: "explain-it",
      id: "cell-combinations.explain",
      prompt: "Derive the equivalent emf and internal resistance of two cells connected in series.",
      modelAnswer:
        "Let cells of emf ε₁ and ε₂, with internal resistances r₁ and r₂, be joined in series between points A, B and C, with a current I flowing. The potential difference across the first cell is V_A − V_B = ε₁ − Ir₁, and across the second V_B − V_C = ε₂ − Ir₂. Adding, V_A − V_C = (ε₁ + ε₂) − I(r₁ + r₂). Comparing with V = ε_eq − Ir_eq, the combination acts as a single cell with emf ε₁ + ε₂ and internal resistance r₁ + r₂. If the second cell is reversed, its emf is subtracted, but the internal resistances still add.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "cell-combinations.exam-series",
          question: "Four cells, each of emf 1.5 V and internal resistance 0.2 Ω, are in series. Find the equivalent emf and internal resistance.",
          modelAnswer: "ε = 6 V and r = 0.8 Ω.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "cell-combinations.exam-ar-parallel",
          question:
            "**Assertion (A):** Identical cells are connected in parallel when a large current is needed through a small external resistance.\n**Reason (R):** Connecting identical cells in parallel reduces the internal resistance while keeping the emf the same.",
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
          id: "cell-combinations.exam-compare",
          question: "Three identical cells (1.5 V, 0.6 Ω) are connected to a 1 Ω resistor. Find the current when the cells are (a) in series, (b) in parallel.",
          modelAnswer: "(a) In series: I = 4.5/(1 + 1.8) ≈ 1.6 A.\n(b) In parallel: I = 1.5/(1 + 0.2) = 1.25 A.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "cell-combinations.exam-zero",
          question: "Two cells (ε, r₁) and (ε, r₂) are in series with an external resistance R. The terminal voltage of the first cell is zero when R equals:",
          options: [
            { text: "r₁ − r₂", correct: true, feedback: "Yes. I = 2ε/(R + r₁ + r₂); ε − Ir₁ = 0 gives R = r₁ − r₂." },
            { text: "r₁ + r₂", feedback: "Set ε = Ir₁ and solve." },
            { text: "r₂ − r₁", feedback: "Check which cell's terminal voltage is zero." },
            { text: "√(r₁r₂)", feedback: "Solve ε = Ir₁." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\varepsilon_{eq} = \\varepsilon_1 + \\varepsilon_2,\\ r_{eq} = r_1 + r_2", note: "Series." },
        { tex: "\\varepsilon_{eq} = \\frac{\\varepsilon_1r_2 + \\varepsilon_2r_1}{r_1 + r_2}", note: "Parallel emf." },
        { tex: "r_{eq} = \\frac{r_1r_2}{r_1 + r_2}", note: "Parallel internal resistance." },
      ],
      points: [
        "n identical: series nε, nr; parallel ε, r/n.",
        "Reversed cell in series: subtract its emf, still add its r.",
        "Series for large R; parallel for small R.",
      ],
      mistakes: ["Internal resistances never subtract."],
      examTips: ["Parallel ε_eq: write ε/r terms, then multiply by r_eq."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "cell-combinations.p-series-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Three cells, each of emf 1.5 V and internal resistance 0.3 Ω, are connected in series to a 3.6 Ω resistor. Find the current and the terminal voltage of the battery.",
      "modelAnswer": "In series, the emf is 3 × 1.5 = 4.5 V and the internal resistance is 3 × 0.3 = 0.9 Ω.\nThe current is I = 4.5/(3.6 + 0.9) = 1 A.\nThe terminal voltage is V = IR = 1 × 3.6 = 3.6 V (or 4.5 − 1 × 0.9)."
    },
    {
      "id": "cell-combinations.p-parallel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "n identical cells, each of emf ε and internal resistance r, are connected in parallel. The combination has",
      "options": [
        {
          "text": "emf ε/n and internal resistance r/n",
          "feedback": "The emf stays ε."
        },
        {
          "text": "emf nε and internal resistance nr",
          "feedback": "That's series."
        },
        {
          "text": "emf nε and internal resistance r/n",
          "feedback": "Parallel doesn't add emfs."
        },
        {
          "text": "emf ε and internal resistance r/n",
          "correct": true,
          "feedback": "Same emf; resistances in parallel."
        }
      ]
    },
    {
      "id": "cell-combinations.p-oppose-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 6 V cell and a 2 V cell, each of internal resistance 1 Ω, are connected in series with opposing emfs across a 2 Ω resistor. Find the current and the terminal voltage of the 6 V cell.",
      "modelAnswer": "The net emf is 6 − 2 = 4 V and the total resistance is 1 + 1 + 2 = 4 Ω, so I = 1 A.\nThe terminal voltage of the 6 V cell is 6 − 1 × 1 = 5 V."
    },
    {
      "id": "cell-combinations.p-lamp-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "An emergency lamp uses four identical cells, each of emf 1.5 V and internal resistance 0.25 Ω. The designer compares connecting them all in series with connecting them all in parallel. The figure shows the series arrangement with the lamp.",
      "parts": [
        {
          "kind": "mcq",
          "id": "cell-combinations.p-lamp-m-1",
          "question": "All in series, the emf and internal resistance are",
          "options": [
            {
              "text": "1.5 V and 1 Ω",
              "feedback": "Emfs add in series."
            },
            {
              "text": "6 V and 1 Ω",
              "correct": true,
              "feedback": "4 × 1.5 and 4 × 0.25."
            },
            {
              "text": "6 V and 0.0625 Ω",
              "feedback": "Internal resistances add in series."
            },
            {
              "text": "1.5 V and 0.0625 Ω",
              "feedback": "That's parallel."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cell-combinations.p-lamp-m-2",
          "question": "All in parallel, the emf and internal resistance are",
          "options": [
            {
              "text": "6 V and 1 Ω",
              "feedback": "That's series."
            },
            {
              "text": "1.5 V and 0.0625 Ω",
              "correct": true,
              "feedback": "ε and r/4."
            },
            {
              "text": "0.375 V and 0.0625 Ω",
              "feedback": "The emf stays 1.5 V."
            },
            {
              "text": "1.5 V and 1 Ω",
              "feedback": "Parallel divides r by 4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cell-combinations.p-lamp-m-3",
          "question": "With the series arrangement, a 5 Ω lamp draws",
          "options": [
            {
              "text": "1.2 A",
              "feedback": "Include the internal resistance."
            },
            {
              "text": "0.3 A",
              "feedback": "Use the series emf, 6 V."
            },
            {
              "text": "1 A",
              "correct": true,
              "feedback": "6/(5 + 1)."
            },
            {
              "text": "6 A",
              "feedback": "6 V across 6 Ω."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cell-combinations.p-lamp-m-4",
          "question": "A parallel arrangement is the better choice when",
          "options": [
            {
              "text": "the cells are all different",
              "feedback": "That's not the deciding factor."
            },
            {
              "text": "a large current is needed through a small external resistance",
              "correct": true,
              "feedback": "Low r matters most then."
            },
            {
              "text": "the external resistance is very large",
              "feedback": "Then series is better."
            },
            {
              "text": "a high voltage is needed",
              "feedback": "Series raises the voltage."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Circuit: four cells in series along the top wire, all facing the same way, and a 5 Ω lamp on the bottom wire.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 170,
            "items": [
              {
                "line": [
                  25,
                  45,
                  57.0,
                  45
                ]
              },
              {
                "line": [
                  93.0,
                  45,
                  107.0,
                  45
                ]
              },
              {
                "line": [
                  143.0,
                  45,
                  157.0,
                  45
                ]
              },
              {
                "line": [
                  193.0,
                  45,
                  207.0,
                  45
                ]
              },
              {
                "line": [
                  243.0,
                  45,
                  275,
                  45
                ]
              },
              {
                "line": [
                  57.0,
                  45,
                  71.0,
                  45
                ]
              },
              {
                "line": [
                  79.0,
                  45,
                  93.0,
                  45
                ]
              },
              {
                "line": [
                  71.0,
                  31,
                  71.0,
                  59
                ]
              },
              {
                "line": [
                  79.0,
                  38,
                  79.0,
                  52
                ]
              },
              {
                "line": [
                  80.0,
                  38,
                  80.0,
                  52
                ]
              },
              {
                "line": [
                  78.0,
                  38,
                  78.0,
                  52
                ]
              },
              {
                "line": [
                  107.0,
                  45,
                  121.0,
                  45
                ]
              },
              {
                "line": [
                  129.0,
                  45,
                  143.0,
                  45
                ]
              },
              {
                "line": [
                  121.0,
                  31,
                  121.0,
                  59
                ]
              },
              {
                "line": [
                  129.0,
                  38,
                  129.0,
                  52
                ]
              },
              {
                "line": [
                  130.0,
                  38,
                  130.0,
                  52
                ]
              },
              {
                "line": [
                  128.0,
                  38,
                  128.0,
                  52
                ]
              },
              {
                "line": [
                  157.0,
                  45,
                  171.0,
                  45
                ]
              },
              {
                "line": [
                  179.0,
                  45,
                  193.0,
                  45
                ]
              },
              {
                "line": [
                  171.0,
                  31,
                  171.0,
                  59
                ]
              },
              {
                "line": [
                  179.0,
                  38,
                  179.0,
                  52
                ]
              },
              {
                "line": [
                  180.0,
                  38,
                  180.0,
                  52
                ]
              },
              {
                "line": [
                  178.0,
                  38,
                  178.0,
                  52
                ]
              },
              {
                "line": [
                  207.0,
                  45,
                  221.0,
                  45
                ]
              },
              {
                "line": [
                  229.0,
                  45,
                  243.0,
                  45
                ]
              },
              {
                "line": [
                  221.0,
                  31,
                  221.0,
                  59
                ]
              },
              {
                "line": [
                  229.0,
                  38,
                  229.0,
                  52
                ]
              },
              {
                "line": [
                  230.0,
                  38,
                  230.0,
                  52
                ]
              },
              {
                "line": [
                  228.0,
                  38,
                  228.0,
                  52
                ]
              },
              {
                "line": [
                  25,
                  145,
                  132.0,
                  145
                ]
              },
              {
                "line": [
                  168.0,
                  145,
                  275,
                  145
                ]
              },
              {
                "line": [
                  132.0,
                  145,
                  141.0,
                  145
                ]
              },
              {
                "line": [
                  159.0,
                  145,
                  168.0,
                  145
                ]
              },
              {
                "circle": [
                  150.0,
                  145,
                  9
                ]
              },
              {
                "line": [
                  143.6,
                  138.6,
                  156.4,
                  151.4
                ]
              },
              {
                "line": [
                  143.6,
                  151.4,
                  156.4,
                  138.6
                ]
              },
              {
                "text": "5 Ω",
                "at": [
                  150.0,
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
                  275,
                  45,
                  275,
                  145
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "cell-combinations.p-parallel-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive expressions for the equivalent emf and internal resistance of two cells connected in parallel. What do they become for two identical cells?",
      "modelAnswer": "Let cells (ε₁, r₁) and (ε₂, r₂) be in parallel with their positive terminals joined, so they have a common terminal voltage V, and the currents add: I = I₁ + I₂.\nFor each cell, V = ε₁ − I₁r₁ and V = ε₂ − I₂r₂, so I₁ = (ε₁ − V)/r₁ and I₂ = (ε₂ − V)/r₂.\nAdding, I = ε₁/r₁ + ε₂/r₂ − V(1/r₁ + 1/r₂), which can be rearranged into V = ε_eq − Ir_eq.\nThis gives ε_eq = (ε₁r₂ + ε₂r₁)/(r₁ + r₂) and 1/r_eq = 1/r₁ + 1/r₂.\nFor two identical cells (ε, r), the emf stays ε and the internal resistance becomes r/2."
    },
    {
      "id": "cell-combinations.p-ar-parallel-r",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** When identical cells are connected in parallel, the emf of the combination equals the emf of one cell.\n**Reason (R):** In parallel, the internal resistance of the combination is n times that of one cell.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: it's r/n."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false (it's r/n)."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "cell-combinations.p-same-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "n identical cells, each (ε, r), can be joined all in series or all in parallel across a resistor R. Show that the current through R is the same in both cases if R = r.",
      "modelAnswer": "In series, the current is I = nε/(R + nr), and in parallel it is I = ε/(R + r/n) = nε/(nR + r).\nEqual currents need R + nr = nR + r.\nSo R(n − 1) = r(n − 1), which gives R = r."
    },
    {
      "id": "cell-combinations.p-parallel-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the equivalent emf and internal resistance of two cells connected in parallel. Two cells (2 V, 1 Ω) and (2 V, 1 Ω) are connected in parallel across a 1.5 Ω resistor. Find the current in the resistor and in each cell.",
      "modelAnswer": "With a common terminal voltage V, the cell currents are I₁ = (ε₁ − V)/r₁ and I₂ = (ε₂ − V)/r₂, and the total current is I = I₁ + I₂.\nRearranging I = ε₁/r₁ + ε₂/r₂ − V(1/r₁ + 1/r₂) gives V = ε_eq − Ir_eq with ε_eq = (ε₁r₂ + ε₂r₁)/(r₁ + r₂) and r_eq = r₁r₂/(r₁ + r₂).\nFor the two identical cells, ε_eq = 2 V and r_eq = 0.5 Ω.\nThe current in the resistor is I = 2/(1.5 + 0.5) = 1 A.\nBy symmetry, each cell supplies half of it, 0.5 A."
    },
  ],
  // practice-bank:end
};
