import type { Topic } from "../../schema";
import { ar } from "../shared";

export const wheatstone: Topic = {
  id: "wheatstone",
  title: "The Wheatstone bridge",
  summary: "Four resistors in a diamond, with a galvanometer across the middle. When it reads zero, one simple ratio gives an unknown resistance.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Four resistors form a diamond. A cell is connected across two opposite corners, and a galvanometer across the other two."],
      question: {
        kind: "mcq",
        id: "wheatstone.zero",
        question: "When does the galvanometer read zero?",
        options: [
          {
            text: "When its two ends are at the same potential",
            correct: true,
            feedback: "Yes. That happens when the resistors divide the voltage in the same ratio on both sides.",
          },
          { text: "When all four resistors are equal, and only then", feedback: "Equal resistors work, but so does any set with the right ratio." },
          { text: "When the cell is disconnected", feedback: "With the cell connected, it can still read zero." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Label the corners A, B, C, D. The arms are P (A to B), Q (B to C), R (A to D) and S (D to C). The cell is across A and C; the galvanometer G is across B and D.",
        "If no current flows through G, B and D are at the same potential. The bridge is then **balanced**.",
      ],
    },
    {
      type: "derivation",
      title: "Balance condition",
      steps: [
        "At balance, $I_g = 0$. By the junction rule, the current I₁ through P also flows through Q, and the current I₂ through R also flows through S.",
        "Loop ABDA (through G, with $I_g = 0$): $-I_1P + I_2R = 0$, so $I_1P = I_2R$.",
        "Loop BCDB: $-I_1Q + I_2S = 0$, so $I_1Q = I_2S$.",
        "Dividing the two: $\\frac{P}{Q} = \\frac{R}{S}$.",
      ],
      result: "\\frac{P}{Q} = \\frac{R}{S}",
    },
    {
      type: "visual",
      visual: "wheatstone",
      caption: "Change the four arms. When P/Q equals R/S, the galvanometer reads zero. Try P = Q = 100 Ω, then find S for R = 50 Ω.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "wheatstone.find",
        question: "P = 10 Ω, Q = 20 Ω and R = 15 Ω. For balance, S must be:",
        options: [
          { text: "30 Ω", correct: true, feedback: "Yes. S = QR/P = 20 × 15/10." },
          { text: "7.5 Ω", feedback: "S = QR/P, not PR/Q." },
          { text: "15 Ω", feedback: "Use P/Q = R/S." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A bridge is balanced. Then the cell and the galvanometer are swapped."],
      question: {
        kind: "mcq",
        id: "wheatstone.swap",
        question: "What does the galvanometer read now?",
        options: [
          { text: "Still zero: the balance condition P/Q = R/S also holds with the two swapped", correct: true, feedback: "Yes. P/Q = R/S is the same as P/R = Q/S." },
          { text: "A large current", feedback: "The condition is symmetric: it stays balanced." },
          { text: "It depends on the cell's emf", feedback: "At balance, the emf doesn't matter." },
        ],
      },
    },
    {
      type: "worked",
      problem: "In a balanced Wheatstone bridge, P = 100 Ω, Q = 10 Ω, and the unknown S balances with R = 47 Ω. Find S. Why does it help to use a ratio P/Q of 10?",
      steps: [
        "$S = \\frac{QR}{P} = \\frac{10 \\times 47}{100}$ $= 4.7$ Ω.",
        "With P/Q = 10, an adjustable R with steps of 1 Ω finds S in steps of 0.1 Ω, ten times more finely.",
      ],
      answer: "4.7 Ω.",
    },
    {
      type: "explain-it",
      id: "wheatstone.explain",
      prompt: "Using Kirchhoff's rules, derive the balance condition of a Wheatstone bridge.",
      modelAnswer:
        "Let the arms be P (AB), Q (BC), R (AD) and S (DC), with a cell across A and C and a galvanometer across B and D. At balance, no current flows through the galvanometer, so by the junction rule the current I₁ in P also flows through Q, and the current I₂ in R flows through S. Applying the loop rule to loop ABDA gives −I₁P + I₂R = 0, so I₁P = I₂R. For loop BCDB, −I₁Q + I₂S = 0, so I₁Q = I₂S. Dividing these, P/Q = R/S, which is the balance condition.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "wheatstone.exam-cond",
          question: "Write the balance condition of a Wheatstone bridge.",
          modelAnswer: "P/Q = R/S, when no current flows through the galvanometer.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "wheatstone.exam-ar-emf",
          question:
            "**Assertion (A):** The balance point of a Wheatstone bridge doesn't depend on the emf of the cell.\n**Reason (R):** The balance condition P/Q = R/S contains only the four resistances.",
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
          id: "wheatstone.exam-num",
          question: "The four arms of a Wheatstone bridge are P = 4 Ω, Q = 8 Ω, R = 6 Ω and S = 12 Ω. Is it balanced? Find the equivalent resistance between A and C.",
          modelAnswer: "P/Q = 0.5 and R/S = 0.5, so the bridge is balanced and no current flows through G.\nSo the arms are (4 + 8) Ω in parallel with (6 + 12) Ω: 12 × 18/30 = 7.2 Ω.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "wheatstone.exam-shunt",
          question: "In a balanced bridge, the galvanometer is replaced by a resistor of any value. The equivalent resistance between A and C:",
          options: [
            { text: "is unchanged, since no current flows through B–D at balance", correct: true, feedback: "Yes. B and D are at the same potential." },
            { text: "always decreases", feedback: "No current flows in that branch." },
            { text: "always increases", feedback: "The branch carries no current." },
            { text: "depends on the new resistor", feedback: "At balance, it doesn't." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [{ tex: "\\frac{P}{Q} = \\frac{R}{S}", note: "Balance: no current through G." }],
      points: [
        "At balance, B and D are at the same potential.",
        "Balance doesn't depend on the emf, or on swapping the cell and G.",
        "At balance, the B–D branch can be removed when finding equivalent resistance.",
        "Most sensitive when all four resistances are of similar size.",
      ],
      mistakes: ["Check which arms are adjacent: P next to Q, R next to S."],
      examTips: ["Check P/Q = R/S first: if balanced, ignore the middle branch."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "wheatstone.p-balance-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "In a Wheatstone bridge, P = 2 Ω, Q = 4 Ω and R = 6 Ω. Find S for balance, and explain why no current flows through the galvanometer then.",
      "modelAnswer": "At balance, P/Q = R/S, so S = QR/P = 4 × 6/2 = 12 Ω.\nAt balance, the two ends of the galvanometer (B and D) are at the same potential.\nWith no potential difference across it, no current flows through the galvanometer."
    },
    {
      "id": "wheatstone.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "State Kirchhoff's rules. Use them to derive the balance condition for a Wheatstone bridge.",
      "modelAnswer": "The junction rule: the sum of the currents entering any junction equals the sum of the currents leaving it.\nThe loop rule: the algebraic sum of the changes in potential around any closed loop is zero.\nFor a bridge with arms P (AB), Q (BC), R (AD) and S (DC), with the galvanometer across BD, at balance I_g = 0, so the current I₁ in P also flows in Q and I₂ in R also flows in S.\nLoop ABDA gives −I₁P + I₂R = 0, and loop BCDB gives −I₁Q + I₂S = 0.\nDividing the two equations gives the balance condition P/Q = R/S."
    },
    {
      "id": "wheatstone.p-ar-swap",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The balance of a Wheatstone bridge is disturbed when the cell and the galvanometer are interchanged.\n**Reason (R):** The balance condition of a Wheatstone bridge depends on the emf of the cell.",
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
          "feedback": "A is false: swapping keeps P/Q = R/S true."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. The balance stays, and the condition has no emf in it."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "wheatstone.p-equiv-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A Wheatstone bridge has P = 10 Ω, Q = 20 Ω, R = 30 Ω and S = 60 Ω, with a galvanometer between B and D. A 9 V cell of negligible internal resistance is connected across A and C. Find the current drawn from the cell.",
      "modelAnswer": "P/Q = R/S = 1/2, so the bridge is balanced and no current flows through the galvanometer.\nThe circuit is then (10 + 20) Ω in parallel with (30 + 60) Ω, giving 30 × 90/120 = 22.5 Ω.\nThe current from the cell is I = 9/22.5 = 0.4 A."
    },
    {
      "id": "wheatstone.p-all-equal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Five 10 Ω resistors form a Wheatstone bridge, with one of them as the middle branch. The equivalent resistance between the two corners connected to the cell is",
      "options": [
        {
          "text": "10 Ω",
          "correct": true,
          "feedback": "Balanced: (20 ∥ 20) = 10 Ω."
        },
        {
          "text": "2 Ω",
          "feedback": "They aren't all in parallel."
        },
        {
          "text": "5 Ω",
          "feedback": "Each side is 20 Ω."
        },
        {
          "text": "50 Ω",
          "feedback": "They aren't all in series."
        }
      ]
    },
    {
      "id": "wheatstone.p-shunt-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "In a Wheatstone bridge, P = Q = 10 Ω, R = 20 Ω and S = 40 Ω. What resistance must be connected in parallel with S to balance the bridge?",
      "modelAnswer": "For balance, P/Q = R/S′, so the combination S′ must equal 20 Ω.\nSo 40X/(40 + X) = 20, giving X = 40 Ω in parallel with S."
    },
    {
      "id": "wheatstone.p-gauge-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A strain gauge is a thin wire whose resistance rises slightly when stretched. One is used as arm S of a Wheatstone bridge, with P = Q = R = 120 Ω. Unstretched, the gauge is 120 Ω and the bridge is balanced.",
      "parts": [
        {
          "kind": "mcq",
          "id": "wheatstone.p-gauge-d-1",
          "question": "When a load stretches the gauge to 120.24 Ω, the galvanometer",
          "options": [
            {
              "text": "still reads zero",
              "feedback": "The ratio has changed."
            },
            {
              "text": "burns out",
              "feedback": "The change is tiny."
            },
            {
              "text": "shows a small current, since P/Q no longer equals R/S",
              "correct": true,
              "feedback": "The bridge is unbalanced."
            },
            {
              "text": "reads zero only if the cell is reversed",
              "feedback": "Reversing doesn't restore balance."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wheatstone.p-gauge-d-2",
          "question": "To rebalance, R must be changed to",
          "options": [
            {
              "text": "119.76 Ω",
              "feedback": "R must match S here."
            },
            {
              "text": "240.24 Ω",
              "feedback": "R = PS/Q = S."
            },
            {
              "text": "120 Ω",
              "feedback": "That was the old balance."
            },
            {
              "text": "120.24 Ω",
              "correct": true,
              "feedback": "R = PS/Q, with P = Q."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wheatstone.p-gauge-d-3",
          "question": "The fractional change in the gauge's resistance is",
          "options": [
            {
              "text": "24 %",
              "feedback": "Divide 0.24 by 120."
            },
            {
              "text": "2 %",
              "feedback": "0.24/120 = 0.002."
            },
            {
              "text": "0.2 %",
              "correct": true,
              "feedback": "0.24/120 = 0.002."
            },
            {
              "text": "0.02 %",
              "feedback": "0.24/120 = 0.2 %."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "wheatstone.p-gauge-d-4",
          "question": "If the wire's volume stays constant, a small stretch by a fraction x changes R by a fraction of about",
          "options": [
            {
              "text": "2x, since l rises and A falls",
              "correct": true,
              "feedback": "R ∝ l² at constant volume."
            },
            {
              "text": "x",
              "feedback": "The area falls too."
            },
            {
              "text": "x²",
              "feedback": "For small x, ΔR/R ≈ 2x."
            },
            {
              "text": "x/2",
              "feedback": "R ∝ l²."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
