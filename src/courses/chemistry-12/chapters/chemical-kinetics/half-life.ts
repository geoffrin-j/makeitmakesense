import type { Topic } from "../../schema";
import { ar } from "../shared";

export const halfLife: Topic = {
  id: "half-life",
  title: "Half-life",
  summary: "How long until half the reactant is gone? For a first-order reaction the answer never changes, however much you start with. For zero order, it depends on the start.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Carbon-14 has a half-life of about 5730 years. A sample has 1 g of it; another has 1 mg."],
      question: {
        kind: "mcq",
        id: "half-life.c14",
        question: "How long until each sample has half its carbon-14 left?",
        options: [
          {
            text: "5730 years for both: the half-life doesn't depend on the starting amount",
            correct: true,
            feedback: "Yes. Radioactive decay is first order, and a first-order half-life is independent of concentration.",
          },
          { text: "Much longer for the 1 g sample", feedback: "The bigger sample decays faster in absolute terms, so the time to halve is the same." },
          { text: "Much shorter for the 1 g sample", feedback: "Both halve in the same time." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Half-life (t½)",
      statement:
        "The **half-life** of a reaction is the time in which the concentration of a reactant is reduced to half of its initial value.",
    },
    {
      type: "derivation",
      title: "Half-lives of zero- and first-order reactions",
      steps: [
        "Zero order: $k = \\dfrac{[\\ce{R}]_0 - [\\ce{R}]}{t}$. Put $[\\ce{R}] = \\tfrac{1}{2}[\\ce{R}]_0$ at $t = t_{1/2}$: $t_{1/2} = \\dfrac{[\\ce{R}]_0}{2k}$.",
        "First order: $k = \\dfrac{2.303}{t}\\log\\dfrac{[\\ce{R}]_0}{[\\ce{R}]}$. At $t_{1/2}$, the ratio is 2: $t_{1/2} = \\dfrac{2.303}{k}\\log 2$.",
        "$\\log 2 = 0.301$, so $t_{1/2} = \\dfrac{0.693}{k}$.",
      ],
      result: "t_{1/2}(\\text{zero}) = \\dfrac{[\\ce{R}]_0}{2k}, \\quad t_{1/2}(\\text{first}) = \\dfrac{0.693}{k}",
    },
    {
      type: "predict",
      messages: ["A zero-order reaction has a half-life of 40 s when [R]₀ = 0.20 M."],
      question: {
        kind: "mcq",
        id: "half-life.zero",
        question: "What is its half-life if [R]₀ = 0.40 M?",
        options: [
          { text: "80 s", correct: true, feedback: "Yes. t½ = [R]₀/2k is proportional to [R]₀." },
          { text: "40 s", feedback: "That's true for first order, not zero order." },
          { text: "20 s", feedback: "For zero order, more starting reactant means a longer half-life." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "So the half-life is a quick fingerprint of order: **first order**, $t_{1/2}$ is **constant**; **zero order**, $t_{1/2}$ is **proportional to $[\\ce{R}]_0$**.",
        "For first order, after $n$ half-lives the fraction left is $(1/2)^n$. After 10 half-lives, $1/1024$ remains, so the reaction is about 99.9% complete.",
      ],
    },
    {
      type: "worked",
      problem: "A first-order reaction has a half-life of 30 minutes. Find k and the time needed for 90% of the reactant to react.",
      steps: [
        "$k = \\dfrac{0.693}{t_{1/2}} = \\dfrac{0.693}{30}$ $= 0.0231$ min⁻¹.",
        "90% reacted means $[\\ce{R}] = 0.10[\\ce{R}]_0$, so $\\dfrac{[\\ce{R}]_0}{[\\ce{R}]} = 10$.",
        "$t = \\dfrac{2.303}{0.0231}\\log 10$ $= 99.7$ min.",
      ],
      answer: "k = 0.0231 min⁻¹; about 100 minutes (a little over 3 half-lives).",
    },
    {
      type: "trap",
      messages: ["A student says: \"If half the reactant reacts in 30 minutes, all of it will have reacted after 60 minutes.\""],
      question: {
        kind: "mcq",
        id: "half-life.all",
        question: "For a first-order reaction, what's left after 60 minutes?",
        options: [
          { text: "A quarter of the original", correct: true, feedback: "Yes. Each half-life halves what remains: ½ → ¼." },
          { text: "Nothing", feedback: "That's the zero-order picture. First order halves what's left each time." },
          { text: "Half", feedback: "Half was left after 30 minutes; it halves again in the next 30." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "half-life.explain",
      prompt: "Show that the half-life of a first-order reaction is independent of the initial concentration, and show that 99.9% completion takes about ten half-lives.",
      modelAnswer:
        "For a first-order reaction, k = (2.303/t) log([R]₀/[R]). At the half-life [R] = [R]₀/2, so k = (2.303/t½) log 2 and t½ = 0.693/k. This contains no concentration term, so the half-life doesn't depend on [R]₀. For 99.9% completion, [R] = [R]₀/1000, so t = (2.303/k) log 1000 = 6.909/k. Dividing by t½ = 0.693/k gives about 10, so 99.9% completion takes about ten half-lives.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "half-life.exam-define",
          question: "Define the half-life of a reaction.",
          modelAnswer: "The time in which the concentration of a reactant is reduced to half of its initial concentration.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "half-life.exam-ar",
          question:
            "**Assertion (A):** The half-life of a zero-order reaction is independent of the initial concentration.\n**Reason (R):** For a zero-order reaction, t½ = [R]₀/2k.",
          options: ar(3, [
            "A is false: t½ ∝ [R]₀ for zero order.",
            "A is false.",
            "A is false, R is true.",
            "Correct. R itself shows t½ depends on [R]₀, so A is false.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "half-life.exam-k",
          question: "A first-order reaction has k = 6.93 × 10⁻³ s⁻¹. Find its half-life and the fraction left after 300 s.",
          modelAnswer: "t½ = 0.693 ÷ 6.93 × 10⁻³ = 100 s.\n300 s is three half-lives, so (½)³ = 1/8 of the reactant is left.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "half-life.exam-order",
          question: "Doubling the initial concentration halves the half-life of a reaction. The reaction is",
          options: [
            { text: "second order", correct: true, feedback: "Yes. For second order t½ ∝ 1/[R]₀." },
            { text: "first order", feedback: "First order t½ doesn't change with [R]₀." },
            { text: "zero order", feedback: "Zero order t½ would double." },
            { text: "third order", feedback: "For order n, t½ ∝ [R]₀^(1−n); halving with doubling means n = 2." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Half-life (t½)", meaning: "The time in which the concentration of a reactant falls to half its initial value." }],
      formulas: [
        { tex: "t_{1/2} = \\dfrac{[\\ce{R}]_0}{2k}", note: "Zero order: proportional to [R]₀." },
        { tex: "t_{1/2} = \\dfrac{0.693}{k}", note: "First order: independent of [R]₀." },
      ],
      points: [
        "First order: after n half-lives, (½)ⁿ remains; 99.9% complete ≈ 10 half-lives.",
        "Radioactive decay is first order, so each isotope has a fixed half-life.",
        "General: t½ ∝ [R]₀^(1−n).",
      ],
      mistakes: ["Two half-lives leave a quarter, not nothing.", "Zero-order t½ is not constant."],
      examTips: ["Count half-lives when the times are neat multiples; otherwise use the log formula."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "half-life.p-t-half-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The half-life of a first-order reaction is",
      "options": [
        {
          "text": "[R]₀/2k",
          "feedback": "That's zero order."
        },
        {
          "text": "k/0.693",
          "feedback": "Inverted."
        },
        {
          "text": "2.303/k",
          "feedback": "That's the time for 90% reaction."
        },
        {
          "text": "0.693/k",
          "correct": true,
          "feedback": "Independent of the initial concentration."
        }
      ]
    },
    {
      "id": "half-life.p-k-from-half",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "The half-life of a first-order reaction is 20 minutes. Calculate its rate constant.",
      "modelAnswer": "For a first-order reaction, k = 0.693/t½.\nk = 0.693 ÷ 20 = 0.0347 min⁻¹ (5.78 × 10⁻⁴ s⁻¹)."
    },
    {
      "id": "half-life.p-case-radio",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Iodine-131, used to treat thyroid disorders, decays by first-order kinetics with a half-life of about 8 days. A hospital receives a 40 mg sample. The figure shows how the mass of I-131 in the sample falls with time.",
      "parts": [
        {
          "kind": "mcq",
          "id": "half-life.p-case-radio-1",
          "question": "After 8 days, the mass of I-131 left is",
          "options": [
            {
              "text": "10 mg",
              "feedback": "That's after 16 days."
            },
            {
              "text": "32 mg",
              "feedback": "Half of 40 is 20."
            },
            {
              "text": "20 mg",
              "correct": true,
              "feedback": "One half-life."
            },
            {
              "text": "0 mg",
              "feedback": "Only half decays in one half-life."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "half-life.p-case-radio-2",
          "question": "After 24 days, it is",
          "options": [
            {
              "text": "0 mg",
              "feedback": "First-order decay never quite reaches zero."
            },
            {
              "text": "10 mg",
              "feedback": "24 days is three half-lives."
            },
            {
              "text": "13.3 mg",
              "feedback": "It halves each time, not drops by a third."
            },
            {
              "text": "5 mg",
              "correct": true,
              "feedback": "Three half-lives: 40 × 1/8."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "half-life.p-case-radio-3",
          "question": "The rate constant is about",
          "options": [
            {
              "text": "5.5 day⁻¹",
              "feedback": "k = 0.693/t½."
            },
            {
              "text": "11.5 day⁻¹",
              "feedback": "Divide 0.693 by 8, not 8 by 0.693."
            },
            {
              "text": "0.125 day⁻¹",
              "feedback": "Use 0.693, not 1."
            },
            {
              "text": "0.087 day⁻¹",
              "correct": true,
              "feedback": "0.693 ÷ 8."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "half-life.p-case-radio-4",
          "question": "If the hospital had received 80 mg instead, the half-life would be",
          "options": [
            {
              "text": "16 days",
              "feedback": "That's zero-order behaviour."
            },
            {
              "text": "still 8 days",
              "correct": true,
              "feedback": "First-order half-life doesn't depend on the amount."
            },
            {
              "text": "unknown",
              "feedback": "It's a fixed property of the isotope."
            },
            {
              "text": "4 days",
              "feedback": "The half-life is constant."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Mass of iodine-131 (mg) against time (days): a curve starting at 40 mg that falls to 20 mg at 8 days, 10 mg at 16 days, 5 mg at 24 days and 2.5 mg at 32 days. Dashed guide lines mark 20 mg at 8 days and 10 mg at 16 days.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "t (days)",
              "max": 32,
              "ticks": [
                0,
                8,
                16,
                24,
                32
              ]
            },
            "y": {
              "label": "mass (mg)",
              "max": 44,
              "ticks": [
                10,
                20,
                30,
                40
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    40.0
                  ],
                  [
                    2,
                    33.64
                  ],
                  [
                    4,
                    28.29
                  ],
                  [
                    6,
                    23.79
                  ],
                  [
                    8,
                    20.0
                  ],
                  [
                    10,
                    16.82
                  ],
                  [
                    12,
                    14.15
                  ],
                  [
                    14,
                    11.9
                  ],
                  [
                    16,
                    10.0
                  ],
                  [
                    18,
                    8.41
                  ],
                  [
                    20,
                    7.07
                  ],
                  [
                    22,
                    5.95
                  ],
                  [
                    24,
                    5.0
                  ],
                  [
                    26,
                    4.21
                  ],
                  [
                    28,
                    3.54
                  ],
                  [
                    30,
                    2.97
                  ],
                  [
                    32,
                    2.5
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    0,
                    20
                  ],
                  [
                    8,
                    20
                  ],
                  [
                    8,
                    0
                  ]
                ],
                "dashed": true
              },
              {
                "points": [
                  [
                    0,
                    10
                  ],
                  [
                    16,
                    10
                  ],
                  [
                    16,
                    0
                  ]
                ],
                "dashed": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "half-life.p-87",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A first-order reaction is 87.5% complete in 60 minutes. Its half-life is",
      "options": [
        {
          "text": "30 minutes",
          "feedback": "87.5% complete is three half-lives, not two."
        },
        {
          "text": "60 minutes",
          "feedback": "That's the time for 87.5%."
        },
        {
          "text": "20 minutes",
          "correct": true,
          "feedback": "12.5% left = (½)³: three half-lives in 60 min."
        },
        {
          "text": "15 minutes",
          "feedback": "That would be four half-lives (93.75%)."
        }
      ]
    },
    {
      "id": "half-life.p-ar-indep",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The half-life of a first-order reaction does not depend on the initial concentration.\n**Reason (R):** For a first-order reaction, t½ = 0.693/k.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. No concentration appears in 0.693/k."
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "half-life.p-ninety",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Show that for a first-order reaction the time for 90% completion is about 3.3 times its half-life.",
      "modelAnswer": "For 90% completion [R] = [R]₀/10, so t(90%) = (2.303/k) log 10 = 2.303/k.\nThe half-life is t½ = 0.693/k.\nSo t(90%)/t½ = 2.303 ÷ 0.693 ≈ 3.32."
    },
    {
      "id": "half-life.p-half-life-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive expressions for the half-lives of zero- and first-order reactions. How does each depend on the initial concentration? A first-order reaction has t½ = 6.0 hours: find k, the fraction left after 24 hours, and the time to reach 10% of the original.",
      "modelAnswer": "For zero order, [R] = [R]₀ − kt; putting [R] = [R]₀/2 gives t½ = [R]₀/2k, proportional to [R]₀.\nFor first order, k = (2.303/t) log([R]₀/[R]); at t½ the ratio is 2, so t½ = 0.693/k, independent of [R]₀.\nk = 0.693 ÷ 6.0 = 0.1155 h⁻¹.\n24 hours is four half-lives, so (½)⁴ = 1/16 of the reactant is left.\nFor 10% left, t = (2.303/0.1155) log 10 = 19.9 hours."
    },
    {
      "id": "half-life.p-sixteenth",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A first-order reaction has a half-life of 69.3 s. How long will it take for the concentration to fall to 1/16 of its initial value, and what is k?",
      "modelAnswer": "1/16 = (½)⁴, so it takes four half-lives: 4 × 69.3 = 277 s.\nk = 0.693 ÷ 69.3 = 0.010 s⁻¹."
    },
    {
      "id": "half-life.p-order-from-half",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "For a reaction, the half-life is 50 s when [R]₀ = 0.40 mol L⁻¹ and 25 s when [R]₀ = 0.20 mol L⁻¹. Find the order and the rate constant.",
      "modelAnswer": "The half-life is proportional to the initial concentration (halving [R]₀ halves t½).\nThat is the behaviour of a zero-order reaction, for which t½ = [R]₀/2k.\nk = [R]₀/2t½ = 0.40 ÷ (2 × 50) = 4.0 × 10⁻³ mol L⁻¹ s⁻¹."
    },
    {
      "id": "half-life.p-case-drug",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A drug is removed from the bloodstream by first-order kinetics with a half-life of 6.0 hours. A patient's blood concentration is 80 mg L⁻¹ just after a dose; the drug works only above 10 mg L⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "half-life.p-case-drug-1",
          "question": "The concentration after 12 hours is",
          "options": [
            {
              "text": "26.7 mg L⁻¹",
              "feedback": "It halves each half-life."
            },
            {
              "text": "40 mg L⁻¹",
              "feedback": "That's after 6 hours."
            },
            {
              "text": "0 mg L⁻¹",
              "feedback": "First-order decay never reaches zero."
            },
            {
              "text": "20 mg L⁻¹",
              "correct": true,
              "feedback": "Two half-lives: 80 → 40 → 20."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "half-life.p-case-drug-2",
          "question": "The drug stops working after",
          "options": [
            {
              "text": "12 hours",
              "feedback": "At 12 h it's still 20 mg L⁻¹."
            },
            {
              "text": "8 hours",
              "feedback": "Count the halvings: three."
            },
            {
              "text": "24 hours",
              "feedback": "It's below 10 mg L⁻¹ by then."
            },
            {
              "text": "18 hours",
              "correct": true,
              "feedback": "80 → 10 is three half-lives."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "half-life.p-case-drug-3",
          "question": "The elimination rate constant is about",
          "options": [
            {
              "text": "0.167 h⁻¹",
              "feedback": "Use 0.693, not 1."
            },
            {
              "text": "0.0693 h⁻¹",
              "feedback": "That would be t½ = 10 h."
            },
            {
              "text": "0.116 h⁻¹",
              "correct": true,
              "feedback": "0.693 ÷ 6.0."
            },
            {
              "text": "8.66 h⁻¹",
              "feedback": "Divide 0.693 by 6."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "half-life.p-case-drug-4",
          "question": "A double dose (160 mg L⁻¹) would stay effective for",
          "options": [
            {
              "text": "the same time",
              "feedback": "It starts higher, so it lasts one half-life longer."
            },
            {
              "text": "half as long",
              "feedback": "It lasts longer, not shorter."
            },
            {
              "text": "twice as long",
              "feedback": "Exponential decay: doubling adds only one half-life."
            },
            {
              "text": "6 hours longer: one extra half-life",
              "correct": true,
              "feedback": "Doubling the start adds one half-life."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
