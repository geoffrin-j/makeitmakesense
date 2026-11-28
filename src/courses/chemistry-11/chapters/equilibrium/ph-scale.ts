import type { Topic } from "../../schema";
import { ar } from "../shared";

export const phScale: Topic = {
  id: "ph-scale",
  title: "Ionic product of water and pH",
  summary: "Lemon juice and black coffee are only three pH units apart, yet one is a thousand times more acidic.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Soft drinks have a pH of about 3. Black coffee is about 5."],
      question: {
        kind: "mcq",
        id: "ph-scale.ratio",
        question: "How many times more H₃O⁺ do soft drinks have?",
        options: [
          { text: "100 times", correct: true, feedback: "Yes. Each pH unit is a factor of 10, so 2 units is 10²." },
          { text: "2 times", feedback: "pH is logarithmic. A difference of 2 means 10 × 10 = 100." },
          { text: "1.67 times", feedback: "That compares 5 and 3 directly. pH is a log scale: 10² = 100." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Even pure water ionises very slightly: $\\ce{2H2O <=> H3O+ + OH-}$.",
        "Its **ionic product** $K_w = [\\ce{H3O+}][\\ce{OH-}] = 1.0 \\times 10^{-14}$ at 298 K. In pure water both ions are $10^{-7}$ M. $K_w$ increases with temperature.",
      ],
    },
    {
      type: "name-it",
      term: "pH",
      statement:
        "The pH of a solution is the negative logarithm (base 10) of its hydronium ion concentration (in mol L⁻¹). Similarly, pOH = −log[OH⁻]. At 298 K, pH + pOH = 14. Below 7 is acidic, 7 is neutral, above 7 is basic.",
      formula: "\\text{pH} = -\\log[\\ce{H3O+}]",
    },
    {
      type: "visual",
      visual: "ph-scale",
      caption: "Slide through the pH scale. The examples are NCERT's list of common substances.",
    },
    {
      type: "predict",
      messages: ["HCl is a strong acid, fully ionised."],
      question: {
        kind: "mcq",
        id: "ph-scale.hcl",
        question: "What is the pH of 0.001 M HCl?",
        options: [
          { text: "3", correct: true, feedback: "Yes. [H₃O⁺] = 10⁻³ M, so pH = 3." },
          { text: "0.001", feedback: "That's the concentration. pH = −log(10⁻³) = 3." },
          { text: "11", feedback: "11 would be a base. An acid has pH below 7." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Now a very dilute acid: $1.0 \\times 10^{-8}$ M HCl."],
      question: {
        kind: "mcq",
        id: "ph-scale.dilute",
        question: "Its pH is about:",
        options: [
          { text: "8", feedback: "An acid can't give a basic pH. Water itself already contributes 10⁻⁷ M H₃O⁺, which is bigger than 10⁻⁸." },
          { text: "6.98", correct: true, feedback: "Yes. Total [H₃O⁺] ≈ 1.05 × 10⁻⁷ M once water's own ionisation is included." },
          { text: "7 exactly", feedback: "The acid adds a little H₃O⁺, so the pH is just below 7: about 6.98." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why not pH 8? At 10⁻⁸ M, the acid adds far less $\\ce{H3O+}$ than water already supplies by itself (10⁻⁷ M). The acid also holds back water's own ionisation slightly, and the total comes to about 1.05 × 10⁻⁷ M: pH 6.98, just on the acidic side, as any acid solution must be.",
        "In the lab, pH is read with indicator paper (to about half a unit) or a pH meter (to 0.001). Every whole unit is a factor of 10 in $[\\ce{H3O+}]$.",
      ],
    },
    {
      type: "worked",
      problem: "Find the pH of (a) 0.010 M NaOH and (b) 0.0050 M $\\ce{Ba(OH)2}$. (c) A lemon juice has pH 2.5. What is its $[\\ce{H3O+}]$?",
      steps: [
        "(a) NaOH is a strong base: $[\\ce{OH-}]$ = 0.010 M = 10⁻² M. pOH = 2, so pH = 14 − 2 = 12.",
        "(b) Each $\\ce{Ba(OH)2}$ gives **two** $\\ce{OH-}$: $[\\ce{OH-}]$ = 2 × 0.0050 = 0.010 M. Again pOH = 2, pH = 12.",
        "(c) $[\\ce{H3O+}] = 10^{-\\text{pH}}$ = 10⁻²·⁵ = 3.2 × 10⁻³ M.",
      ],
      answer: "(a) pH 12; (b) pH 12; (c) 3.2 × 10⁻³ M.",
    },
    {
      type: "explain-it",
      id: "ph-scale.explain-neutral",
      prompt: "At 310 K, Kw is 2.7 × 10⁻¹⁴. Is neutral water at this temperature at pH 7? Explain.",
      modelAnswer:
        "No. In neutral water [H₃O⁺] = [OH⁻] = √Kw = √(2.7 × 10⁻¹⁴) ≈ 1.64 × 10⁻⁷ M, so pH ≈ 6.78. The water is still neutral because [H₃O⁺] equals [OH⁻]; pH 7 is neutral only at 298 K.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ph-scale.exam-kw",
          question: "What is the value of $K_w$ at 298 K, and how is it defined?",
          modelAnswer: "$K_w = [\\ce{H3O+}][\\ce{OH-}] = 1.0 \\times 10^{-14}$ at 298 K.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ph-scale.exam-ar-temp",
          question:
            "**Assertion (A):** The pH of pure water at 310 K is less than 7.\n**Reason (R):** $K_w$ increases with temperature.",
          options: ar(0, [
            "Correct. Larger Kw means more H₃O⁺ (and OH⁻), so pH falls below 7, yet the water stays neutral.",
            "R explains A.",
            "R is true: ionisation is endothermic.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "ph-scale.exam-baoh",
          question: "Calculate the pH of 0.005 M $\\ce{Ba(OH)2}$ (assume complete dissociation).",
          modelAnswer: "[OH⁻] = 2 × 0.005 = 0.01 M. pOH = 2. pH = 14 − 2 = 12.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ph-scale.exam-h",
          question: "A solution has pH 4.6. Its $[\\ce{H3O+}]$ is about:",
          options: [
            { text: "2.5 × 10⁻⁵ M", correct: true, feedback: "Yes. 10⁻⁴·⁶ = 2.5 × 10⁻⁵." },
            { text: "4.6 × 10⁻⁵ M", feedback: "Take the antilog of −4.6, don't just copy the digits." },
            { text: "4.0 × 10⁻¹⁰ M", feedback: "That's [OH⁻] (10⁻⁹·⁴)." },
            { text: "10⁻⁴ M", feedback: "That's pH 4. pH 4.6 is a bit lower in [H₃O⁺]." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Ionic product of water (Kw)", meaning: "[H₃O⁺][OH⁻] in water; 1.0 × 10⁻¹⁴ at 298 K; increases with temperature." },
        { term: "pH", meaning: "Negative logarithm of the hydronium ion concentration: pH = −log[H₃O⁺]." },
      ],
      formulas: [
        { tex: "K_w = [\\ce{H3O+}][\\ce{OH-}] = 1.0 \\times 10^{-14}", note: "At 298 K.", units: "mol² L⁻² (at 298 K)" },
        { tex: "\\text{pH} + \\text{pOH} = \\text{p}K_w = 14", note: "At 298 K.", units: "no unit" },
      ],
      points: [
        "Pure water at 298 K: [H₃O⁺] = [OH⁻] = 10⁻⁷ M, pH 7.",
        "1 pH unit = 10× change in [H₃O⁺].",
        "Common pH: gastric juice 1.2, lemon 2.2, coffee 5.0, milk 6.8, blood 7.4, lime water 10.5.",
        "Very dilute acids (≤10⁻⁷ M): include water's 10⁻⁷ M H₃O⁺.",
        "At higher temperature, neutral water has pH < 7.",
      ],
      mistakes: [
        "Don't use pH + pOH = 14 at temperatures other than 298 K.",
        "Don't forget [OH⁻] doubles for Ba(OH)₂.",
      ],
      examTips: [
        "For bases, find pOH first, then pH = 14 − pOH.",
        "For Ba(OH)₂, Ca(OH)₂, H₂SO₄ (strong), multiply by 2 for the ion concentration.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ph-scale.p-hcl",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The pH of 0.01 M HCl is",
      "options": [
        {
          "text": "12",
          "feedback": "That's the pH of 0.01 M NaOH."
        },
        {
          "text": "1",
          "feedback": "−log(10⁻²) = 2."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "[H⁺] = 10⁻² M."
        },
        {
          "text": "0.01",
          "feedback": "pH is −log[H⁺]."
        }
      ]
    },
    {
      "id": "ph-scale.p-naoh",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Find the pH of 0.001 M NaOH at 25 °C.",
      "modelAnswer": "NaOH is a strong base and ionises fully, so $[\\ce{OH-}] = 10^{-3}$ M and the pOH is 3.\nAt 25 °C, pH + pOH = 14, so the pH of the solution is $14 - 3 = 11$."
    },
    {
      "id": "ph-scale.p-case-kw",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Water ionises slightly: $\\ce{2H2O <=> H3O+ + OH-}$. At 298 K the ionic product $K_w = [\\ce{H3O+}][\\ce{OH-}] = 1.0 \\times 10^{-14}$. We define pH = −log[H₃O⁺], so pH + pOH = 14 at 298 K.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ph-scale.p-case-kw-1",
          "question": "In pure water at 298 K, $[\\ce{H3O+}]$ is",
          "options": [
            {
              "text": "$1.0 \\times 10^{-14}$ M",
              "feedback": "That's Kw, the product."
            },
            {
              "text": "0 M",
              "feedback": "Water ionises slightly."
            },
            {
              "text": "$1.0 \\times 10^{-7}$ M",
              "correct": true,
              "feedback": "Square root of Kw."
            },
            {
              "text": "7 M",
              "feedback": "pH is 7, not the concentration."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ph-scale.p-case-kw-2",
          "question": "A solution with pH 3 is",
          "options": [
            {
              "text": "neutral",
              "feedback": "Neutral is 7."
            },
            {
              "text": "impossible",
              "feedback": "It's acidic."
            },
            {
              "text": "acidic",
              "correct": true,
              "feedback": "pH below 7."
            },
            {
              "text": "basic",
              "feedback": "Basic is above 7."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ph-scale.p-case-kw-3",
          "question": "Going from pH 4 to pH 2, $[\\ce{H3O+}]$ becomes",
          "options": [
            {
              "text": "100 times smaller",
              "feedback": "Lower pH means more H₃O⁺."
            },
            {
              "text": "2 times larger",
              "feedback": "The scale is logarithmic."
            },
            {
              "text": "half",
              "feedback": "It's 100 times larger."
            },
            {
              "text": "100 times larger",
              "correct": true,
              "feedback": "Each pH unit is a factor of 10."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "ph-scale.p-case-kw-4",
          "question": "A solution with pOH 5 has pH",
          "options": [
            {
              "text": "19",
              "feedback": "Subtract from 14."
            },
            {
              "text": "−5",
              "feedback": "pH = 14 − 5 = 9."
            },
            {
              "text": "9",
              "correct": true,
              "feedback": "14 − 5."
            },
            {
              "text": "5",
              "feedback": "pH + pOH = 14."
            }
          ]
        }
      ]
    },
    {
      "id": "ph-scale.p-oh",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "At 25 °C, a solution has $[\\ce{OH-}] = 10^{-4}$ M. Its pH is",
      "options": [
        {
          "text": "7",
          "feedback": "It's basic: pH 10."
        },
        {
          "text": "10",
          "correct": true,
          "feedback": "pOH = 4, so pH = 14 − 4."
        },
        {
          "text": "4",
          "feedback": "That's the pOH."
        },
        {
          "text": "−4",
          "feedback": "pH = 14 − pOH."
        }
      ]
    },
    {
      "id": "ph-scale.p-mix",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Equal volumes of two HCl solutions, of pH 2 and pH 4, are mixed. Find the pH of the mixture.",
      "modelAnswer": "The two solutions have $[\\ce{H+}] = 10^{-2}$ and $10^{-4}$ M; mixing equal volumes halves each, so $[\\ce{H+}] = (0.01 + 0.0001)/2 = 5.05 \\times 10^{-3}$ M.\nThe pH of the mixture is therefore $-\\log(5.05 \\times 10^{-3})$, which is about 2.30."
    },
    {
      "id": "ph-scale.p-kw-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) What is the ionic product of water? (b) Define pH and show that pH + pOH = 14 at 298 K. (c) Find the pH of (i) 0.005 M $\\ce{H2SO4}$ and (ii) 0.002 M $\\ce{Ba(OH)2}$, assuming full ionisation. (log 4 = 0.60)",
      "modelAnswer": "(a) The ionic product of water is $K_w = [\\ce{H3O+}][\\ce{OH-}]$, which is $1.0 \\times 10^{-14}$ at 298 K.\n(b) The pH is defined as $-\\log[\\ce{H3O+}]$; taking −log of both sides of the Kw expression gives pH + pOH = 14 at 298 K.\n(c)(i) Each $\\ce{H2SO4}$ gives two $\\ce{H+}$, so $[\\ce{H+}] = 0.01$ M and the pH is 2.\n(ii) Each $\\ce{Ba(OH)2}$ gives two $\\ce{OH-}$, so $[\\ce{OH-}] = 0.004$ M and the pOH is $3 - 0.60 = 2.40$.\nSo the pH of the barium hydroxide solution is $14 - 2.40 = 11.60$."
    },
    {
      "id": "ph-scale.p-neutralise",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "50 mL of 0.1 M HCl is mixed with 50 mL of 0.08 M NaOH. Find the pH of the mixture.",
      "modelAnswer": "The acid supplies 5.0 mmol of $\\ce{H+}$ and the base 4.0 mmol of $\\ce{OH-}$, so 1.0 mmol of $\\ce{H+}$ is left over in 100 mL.\nSo $[\\ce{H+}] = 1.0/100 = 0.01$ M and the pH of the mixture is 2."
    },
  ],
  // practice-bank:end
};
