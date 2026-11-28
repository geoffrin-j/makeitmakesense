import type { Topic } from "../../schema";
import { ar } from "../shared";

export const capacitorCombination: Topic = {
  id: "capacitor-combination",
  title: "Capacitors in series and parallel",
  summary: "Capacitors combine the opposite way to resistors: in parallel they simply add; in series, their reciprocals add.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You have two 4 μF capacitors and need 8 μF."],
      question: {
        kind: "mcq",
        id: "capacitor-combination.need",
        question: "How should you connect them?",
        options: [
          { text: "In parallel", correct: true, feedback: "Yes. In parallel, capacitances add: 4 + 4 = 8 μF." },
          { text: "In series", feedback: "In series they give 2 μF." },
          { text: "It can't be done", feedback: "Parallel gives exactly 8 μF." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Capacitors in series",
      steps: [
        "In series, the capacitors carry the **same charge** Q (the inner plates get charge by induction).",
        "The voltages add: $V = V_1 + V_2 + \\dots = \\frac{Q}{C_1} + \\frac{Q}{C_2} + \\dots$",
        "For the equivalent capacitor, $V = \\frac{Q}{C}$. So $\\frac{1}{C} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots$",
      ],
      result: "\\frac{1}{C} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots + \\frac{1}{C_n}",
    },
    {
      type: "derivation",
      title: "Capacitors in parallel",
      steps: [
        "In parallel, all capacitors have the **same voltage** V.",
        "The charges add: $Q = Q_1 + Q_2 + \\dots = C_1V + C_2V + \\dots$",
        "For the equivalent capacitor, $Q = CV$. So $C = C_1 + C_2 + \\dots$",
      ],
      result: "C = C_1 + C_2 + \\dots + C_n",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "capacitor-combination.series-small",
        question: "Two capacitors in series: how does their equivalent compare with the smaller one?",
        options: [
          { text: "It is smaller than the smaller capacitor", correct: true, feedback: "Yes. Adding reciprocals always gives less than the smallest." },
          { text: "It's between the two", feedback: "Series always gives less than the smallest." },
          { text: "It's larger than the larger one", feedback: "That's parallel." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A 2 μF and a 6 μF capacitor are connected in series across 120 V."],
      question: {
        kind: "mcq",
        id: "capacitor-combination.split",
        question: "Which has the larger voltage across it?",
        options: [
          { text: "The 2 μF capacitor (90 V, against 30 V)", correct: true, feedback: "Yes. Same Q, so V = Q/C is larger for the smaller C. C = 1.5 μF, Q = 180 μC." },
          { text: "The 6 μF capacitor", feedback: "Same charge: the smaller C has the larger V." },
          { text: "They share it equally", feedback: "Only if they're equal." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Capacitors of 3 μF and 6 μF in series are connected in parallel with a 4 μF capacitor, across a 12 V battery. Find the equivalent capacitance and the charge on the 4 μF capacitor.",
      steps: [
        "Series pair: $\\frac{1}{C_s} = \\frac13 + \\frac16 = \\frac12$, so $C_s = 2$ μF.",
        "In parallel with 4 μF: $C = 2 + 4$ $= 6$ μF.",
        "The 4 μF capacitor has the full 12 V: $Q = 4 \\times 10^{-6} \\times 12$ $= 48$ μC.",
      ],
      answer: "6 μF; 48 μC on the 4 μF capacitor.",
    },
    {
      type: "explain-it",
      id: "capacitor-combination.explain",
      prompt: "Explain why capacitors in series all carry the same charge, while capacitors in parallel all have the same voltage.",
      modelAnswer:
        "In series, only the outer plates are connected to the battery. When the first plate gets charge +Q, it induces −Q on the plate facing it; since the plate it is joined to (on the next capacitor) is part of an isolated conductor, that plate gets +Q, and so on. So every capacitor carries the same charge Q, and the voltages add. In parallel, each capacitor is connected directly across the same two points, so each has the same potential difference V, and the charges add.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "capacitor-combination.exam-series",
          question: "Three capacitors of 6 μF each are connected in series. Find the equivalent capacitance.",
          modelAnswer: "1/C = 3/6, so C = 2 μF.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "capacitor-combination.exam-ar-parallel",
          question:
            "**Assertion (A):** The equivalent capacitance of capacitors in parallel is greater than any of them.\n**Reason (R):** In parallel, the total charge is the sum of the charges on each, at the same voltage.",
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
          id: "capacitor-combination.exam-split",
          question: "Capacitors of 2 μF and 3 μF are connected in series across 100 V. Find the charge on each and the voltage across each.",
          modelAnswer: "C = 2 × 3/(2 + 3) = 1.2 μF, so Q = 1.2 × 10⁻⁶ × 100 = 120 μC on each.\nV₂ = 120/2 = 60 V and V₃ = 120/3 = 40 V.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "capacitor-combination.exam-n",
          question: "n identical capacitors give 25 times as much capacitance in parallel as in series. n is:",
          options: [
            { text: "5", correct: true, feedback: "Yes. nC ÷ (C/n) = n² = 25." },
            { text: "25", feedback: "The ratio is n²." },
            { text: "√5", feedback: "n² = 25." },
            { text: "12.5", feedback: "n² = 25 gives n = 5." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\frac{1}{C_s} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots", note: "Series: same Q, voltages add." },
        { tex: "C_p = C_1 + C_2 + \\dots", note: "Parallel: same V, charges add." },
        { tex: "C_s = \\frac{C_1C_2}{C_1 + C_2}", note: "Two in series." },
      ],
      points: [
        "Series: smaller than the smallest; smaller C takes the larger voltage.",
        "Parallel: larger than the largest.",
        "Opposite to resistors.",
      ],
      mistakes: ["Don't use resistor rules for capacitors."],
      examTips: ["Reduce step by step; then work back to find each Q and V."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "capacitor-combination.p-parallel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Two 6 μF capacitors are connected in parallel. The equivalent capacitance is",
      "options": [
        {
          "text": "6 μF",
          "feedback": "Parallel adds them."
        },
        {
          "text": "12 μF",
          "correct": true,
          "feedback": "In parallel, capacitances add."
        },
        {
          "text": "36 μF",
          "feedback": "Add, don't multiply."
        },
        {
          "text": "3 μF",
          "feedback": "That's series."
        }
      ]
    },
    {
      "id": "capacitor-combination.p-two-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Find the equivalent capacitance of 3 μF and 6 μF capacitors connected (a) in series, (b) in parallel.",
      "modelAnswer": "In series, 1/C = 1/3 + 1/6 = 1/2, so the equivalent capacitance is 2 μF.\nIn parallel, the capacitances add, giving 3 + 6 = 9 μF."
    },
    {
      "id": "capacitor-combination.p-network-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student has three identical 2 μF capacitors and connects them in different ways to get different capacitances.",
      "parts": [
        {
          "kind": "mcq",
          "id": "capacitor-combination.p-network-e-1",
          "question": "All three in series give",
          "options": [
            {
              "text": "1 μF",
              "feedback": "1/C = 3/2."
            },
            {
              "text": "2 μF",
              "feedback": "Series reduces it."
            },
            {
              "text": "6 μF",
              "feedback": "That's parallel."
            },
            {
              "text": "2/3 μF",
              "correct": true,
              "feedback": "C/n."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-combination.p-network-e-2",
          "question": "All three in parallel give",
          "options": [
            {
              "text": "4 μF",
              "feedback": "Add all three."
            },
            {
              "text": "2 μF",
              "feedback": "Parallel adds."
            },
            {
              "text": "6 μF",
              "correct": true,
              "feedback": "nC."
            },
            {
              "text": "2/3 μF",
              "feedback": "That's series."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-combination.p-network-e-3",
          "question": "Two in series, with the third in parallel with that pair, give",
          "options": [
            {
              "text": "4 μF",
              "feedback": "The pair in series is 1 μF."
            },
            {
              "text": "2/3 μF",
              "feedback": "That's all in series."
            },
            {
              "text": "3 μF",
              "correct": true,
              "feedback": "1 μF + 2 μF."
            },
            {
              "text": "1.5 μF",
              "feedback": "Add the third in parallel."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-combination.p-network-e-4",
          "question": "In a series combination, each capacitor has the same",
          "options": [
            {
              "text": "energy, always",
              "feedback": "Energy depends on each C."
            },
            {
              "text": "voltage only if they differ",
              "feedback": "Equal capacitors share the voltage equally, but it's the charge that's always equal."
            },
            {
              "text": "capacitance, always",
              "feedback": "Not necessarily."
            },
            {
              "text": "charge",
              "correct": true,
              "feedback": "Charge passes on by induction."
            }
          ]
        }
      ]
    },
    {
      "id": "capacitor-combination.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive the formulas for the equivalent capacitance of capacitors in series and in parallel.",
      "modelAnswer": "In series, each capacitor carries the same charge Q, because the inner plates are charged by induction.\nThe voltages add: V = Q/C₁ + Q/C₂ + Q/C₃, and for the equivalent capacitor V = Q/C, so 1/C = 1/C₁ + 1/C₂ + 1/C₃.\nIn parallel, each capacitor has the same potential difference V across it.\nThe charges add: Q = C₁V + C₂V + C₃V, and for the equivalent capacitor Q = CV.\nSo for capacitors in parallel, C = C₁ + C₂ + C₃."
    },
    {
      "id": "capacitor-combination.p-series-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Capacitors of 4 μF and 12 μF are connected in series across 64 V. Find the charge on each and the voltage across each.",
      "modelAnswer": "The equivalent capacitance is 4 × 12/16 = 3 μF, so each carries Q = 3 × 10⁻⁶ × 64 = 192 μC.\nThe voltages are 192/4 = 48 V across the 4 μF and 192/12 = 16 V across the 12 μF capacitor."
    },
    {
      "id": "capacitor-combination.p-mixed-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Two 2 μF capacitors are joined in series. This pair is connected in parallel with a 3 μF capacitor, and the whole arrangement is connected across a 10 V battery. The figure shows the circuit.",
      "parts": [
        {
          "kind": "mcq",
          "id": "capacitor-combination.p-mixed-m-1",
          "question": "The capacitance of the series pair is",
          "options": [
            {
              "text": "1 μF",
              "correct": true,
              "feedback": "C/2."
            },
            {
              "text": "2 μF",
              "feedback": "Series halves equal capacitors."
            },
            {
              "text": "0.5 μF",
              "feedback": "1/C = 1/2 + 1/2."
            },
            {
              "text": "4 μF",
              "feedback": "That's parallel."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-combination.p-mixed-m-2",
          "question": "The equivalent capacitance of the arrangement is",
          "options": [
            {
              "text": "5 μF",
              "feedback": "1 + 3."
            },
            {
              "text": "7 μF",
              "feedback": "The pair is 1 μF."
            },
            {
              "text": "4 μF",
              "correct": true,
              "feedback": "1 + 3."
            },
            {
              "text": "0.75 μF",
              "feedback": "The pair is in parallel with 3 μF."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-combination.p-mixed-m-3",
          "question": "The charge on the 3 μF capacitor is",
          "options": [
            {
              "text": "40 μC",
              "feedback": "That's the total."
            },
            {
              "text": "7.5 μC",
              "feedback": "Q = CV with 10 V."
            },
            {
              "text": "10 μC",
              "feedback": "That's the series pair's charge."
            },
            {
              "text": "30 μC",
              "correct": true,
              "feedback": "It has the full 10 V."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "capacitor-combination.p-mixed-m-4",
          "question": "The voltage across each capacitor of the series pair is",
          "options": [
            {
              "text": "10 V",
              "feedback": "They share the 10 V."
            },
            {
              "text": "3.3 V",
              "feedback": "Two equal parts."
            },
            {
              "text": "2.5 V",
              "feedback": "Two capacitors share 10 V."
            },
            {
              "text": "5 V",
              "correct": true,
              "feedback": "Equal capacitors split the 10 V equally."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Circuit: two 2 μF capacitors in series on the top branch, a 3 μF capacitor on the middle branch in parallel with them, and a 10 V battery on the bottom wire.",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 185,
            "items": [
              {
                "line": [
                  30,
                  35,
                  30,
                  160
                ]
              },
              {
                "line": [
                  250,
                  35,
                  250,
                  160
                ]
              },
              {
                "line": [
                  30,
                  35,
                  107,
                  35
                ]
              },
              {
                "line": [
                  113,
                  35,
                  167,
                  35
                ]
              },
              {
                "line": [
                  173,
                  35,
                  250,
                  35
                ]
              },
              {
                "line": [
                  107,
                  23,
                  107,
                  47
                ]
              },
              {
                "line": [
                  113,
                  23,
                  113,
                  47
                ]
              },
              {
                "text": "2 μF",
                "at": [
                  110,
                  63
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  167,
                  23,
                  167,
                  47
                ]
              },
              {
                "line": [
                  173,
                  23,
                  173,
                  47
                ]
              },
              {
                "text": "2 μF",
                "at": [
                  170,
                  63
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  30,
                  95,
                  137,
                  95
                ]
              },
              {
                "line": [
                  143,
                  95,
                  250,
                  95
                ]
              },
              {
                "line": [
                  137,
                  83,
                  137,
                  107
                ]
              },
              {
                "line": [
                  143,
                  83,
                  143,
                  107
                ]
              },
              {
                "text": "3 μF",
                "at": [
                  140,
                  123
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  30,
                  160,
                  122,
                  160
                ]
              },
              {
                "line": [
                  158,
                  160,
                  250,
                  160
                ]
              },
              {
                "line": [
                  122,
                  160,
                  130,
                  160
                ]
              },
              {
                "line": [
                  150,
                  160,
                  158,
                  160
                ]
              },
              {
                "line": [
                  130,
                  146,
                  130,
                  174
                ]
              },
              {
                "line": [
                  136,
                  153,
                  136,
                  167
                ]
              },
              {
                "line": [
                  137,
                  153,
                  137,
                  167
                ]
              },
              {
                "line": [
                  137,
                  160,
                  143,
                  160
                ],
                "dashed": true
              },
              {
                "line": [
                  144,
                  146,
                  144,
                  174
                ]
              },
              {
                "line": [
                  150,
                  153,
                  150,
                  167
                ]
              },
              {
                "line": [
                  151,
                  153,
                  151,
                  167
                ]
              },
              {
                "text": "10 V",
                "at": [
                  140,
                  140
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "circle": [
                  30,
                  95,
                  2.5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  250,
                  95,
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
      "id": "capacitor-combination.p-ar-small",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** In a series combination, the smallest capacitor has the largest voltage across it.\n**Reason (R):** The equivalent capacitance of capacitors in series is less than the smallest of them.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A. A follows from the equal charge: V = Q/C."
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
      "id": "capacitor-combination.p-rating-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "You have many 2 μF capacitors, each able to withstand 100 V. How would you get a combination of 2 μF that can withstand 300 V?",
      "modelAnswer": "Three capacitors in series share 300 V as 100 V each, but their capacitance is only 2/3 μF.\nConnecting three such series rows in parallel gives 3 × 2/3 = 2 μF at 300 V, using 9 capacitors."
    },
  ],
  // practice-bank:end
};
