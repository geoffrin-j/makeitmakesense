import type { Topic } from "../../schema";
import { ar } from "../shared";

export const redoxTitrations: Topic = {
  id: "redox-titrations",
  title: "Redox titrations",
  summary: "Potassium permanganate signals its own endpoint with a faint pink colour. No indicator needed.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: [
        "In the lab, you add purple $\\ce{KMnO4}$ from a burette to an acidified $\\ce{Fe^2+}$ solution. Each drop turns colourless instantly.",
        "Then suddenly one drop leaves a faint, lasting pink.",
      ],
      question: {
        kind: "mcq",
        id: "redox-titrations.pink",
        question: "What does the pink tell you?",
        options: [
          {
            text: "All the Fe²⁺ has reacted, so extra MnO₄⁻ is left unreduced",
            correct: true,
            feedback: "Yes. KMnO₄ acts as its own indicator: a **self-indicator**.",
          },
          { text: "The indicator has changed colour", feedback: "No indicator was added. The colour comes from KMnO₄ itself." },
          { text: "The solution has become basic", feedback: "It's still acidic. Pink means unreacted MnO₄⁻ is now present." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Redox titration",
      statement:
        "A titration in which the reaction between the analyte and titrant is a redox reaction. The endpoint is found by a colour change: of the reagent itself (MnO₄⁻, purple → colourless; endpoint faint pink), of an added indicator, or of starch with iodine (deep blue).",
    },
    {
      type: "chat",
      messages: [
        "**Dichromate** ($\\ce{Cr2O7^2-}$, orange → green $\\ce{Cr^3+}$) has no sharp colour change of its own, so an indicator such as **diphenylamine** is used: it turns intense blue at the endpoint.",
        "**Iodometry:** $\\ce{Cu^2+}$ (or another oxidant) releases $\\ce{I2}$ from iodide. The iodine is then titrated with thiosulphate: $\\ce{I2 + 2S2O3^2- -> 2I- + S4O6^2-}$. Starch shows the blue colour until all $\\ce{I2}$ is gone.",
      ],
    },
    {
      type: "trap",
      messages: ["A student adds phenolphthalein to a KMnO₄ titration 'to be safe'."],
      question: {
        kind: "mcq",
        id: "redox-titrations.indicator",
        question: "Is that useful?",
        options: [
          { text: "Yes, it shows the endpoint more clearly", feedback: "Phenolphthalein responds to pH, not to redox changes. KMnO₄ already shows the endpoint." },
          { text: "No: KMnO₄ is a self-indicator", correct: true, feedback: "Yes. The first lasting pink marks the endpoint." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "One limitation of oxidation numbers: in $\\ce{S4O6^2-}$ (tetrathionate), S averages +2.5. In reality two S atoms are +5 and two are 0. An average oxidation number doesn't describe the actual atoms.",
      ],
    },
    {
      type: "worked",
      problem: "25.0 mL of an acidified $\\ce{Fe^2+}$ solution needs 20.0 mL of 0.020 M $\\ce{KMnO4}$ to reach the faint pink endpoint. Find the concentration of $\\ce{Fe^2+}$.",
      steps: [
        "Balanced equation: $\\ce{MnO4- + 5Fe^2+ + 8H+ -> Mn^2+ + 5Fe^3+ + 4H2O}$, so 1 mol $\\ce{MnO4-}$ reacts with 5 mol $\\ce{Fe^2+}$.",
        "Moles of $\\ce{MnO4-}$ = 0.020 mol L⁻¹ × 0.0200 L = 4.0 × 10⁻⁴ mol.",
        "Moles of $\\ce{Fe^2+}$ = 5 × 4.0 × 10⁻⁴ = 2.0 × 10⁻³ mol.",
        "Concentration = 2.0 × 10⁻³ mol ÷ 0.0250 L = 0.080 M.",
      ],
      answer: "$[\\ce{Fe^2+}]$ = 0.080 M. The 1 : 5 ratio from the balanced equation is the step most often forgotten.",
    },
    {
      type: "explain-it",
      id: "redox-titrations.explain-self",
      prompt: "Explain why no indicator is needed when titrating Fe²⁺ with KMnO₄ in acid.",
      modelAnswer:
        "KMnO₄ is intensely purple, while its reduced form, Mn²⁺, is almost colourless. As long as Fe²⁺ remains, each drop of MnO₄⁻ is reduced and decolourised. Once all Fe²⁺ has reacted, the next drop stays unreduced and gives a faint permanent pink. So KMnO₄ acts as a self-indicator.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "redox-titrations.exam-indicator",
          question: "Which indicator is used in dichromate titrations, and what colour does it give at the endpoint?",
          modelAnswer: "Diphenylamine; it gives an intense blue colour at the endpoint.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "redox-titrations.exam-ar-kmno4",
          question:
            "**Assertion (A):** No external indicator is needed in KMnO₄ titrations.\n**Reason (R):** MnO₄⁻ is deep purple, while Mn²⁺ is nearly colourless.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "redox-titrations.exam-iodometry",
          question: "Write the reaction between iodine and thiosulphate used in iodometric titrations, and name the indicator.",
          modelAnswer: "I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻. Indicator: starch (blue with I₂; colour disappears at the endpoint).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "redox-titrations.exam-s4o6",
          question: "The average oxidation number of S in $\\ce{S4O6^2-}$ is:",
          options: [
            { text: "+2.5", correct: true, feedback: "Yes. 4x − 12 = −2 → x = 2.5 (an average of +5, +5, 0, 0)." },
            { text: "+2", feedback: "That's in thiosulphate, S₂O₃²⁻." },
            { text: "+6", feedback: "That's sulphate. Solve 4x + 6(−2) = −2." },
            { text: "+3", feedback: "Solve 4x = 10: x = 2.5." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Redox titration", meaning: "A titration based on a redox reaction between titrant and analyte." },
        { term: "Self-indicator", meaning: "A titrant whose own colour change marks the endpoint (KMnO₄)." },
      ],
      points: [
        "KMnO₄: purple → colourless (Mn²⁺); endpoint first permanent faint pink.",
        "K₂Cr₂O₇: orange → green (Cr³⁺); indicator diphenylamine (intense blue).",
        "Iodometry: I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻; starch indicator.",
        "Average ON can be misleading (S₄O₆²⁻: average +2.5, actual +5 and 0).",
      ],
      mistakes: [
        "Don't add an indicator for KMnO₄ titrations; it is self-indicating.",
        "Don't titrate KMnO₄ with HCl; it gets oxidised.",
      ],
      examTips: [
        "Name the indicator and the colour change at the endpoint.",
        "Redox titrations are done in acidic medium (dilute H₂SO₄) for KMnO₄.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "redox-titrations.p-self-ind",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In titrations with potassium permanganate, the end point is shown by",
      "options": [
        {
          "text": "phenolphthalein turning pink",
          "feedback": "That's acid–base."
        },
        {
          "text": "the first permanent pale pink colour of excess $\\ce{MnO4-}$",
          "correct": true,
          "feedback": "KMnO₄ is its own indicator."
        },
        {
          "text": "starch turning blue",
          "feedback": "That's for iodine."
        },
        {
          "text": "a white precipitate",
          "feedback": "It's the pink colour."
        }
      ]
    },
    {
      "id": "redox-titrations.p-ar-hcl",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Hydrochloric acid is not used to acidify permanganate titrations.\n**Reason (R):** Permanganate oxidises chloride ions to chlorine.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct: some KMnO₄ would be used up on Cl⁻."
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
      "id": "redox-titrations.p-kmno4-why",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "In permanganate titrations, (i) why is no separate indicator needed, (ii) why is dilute sulfuric acid used, and (iii) what is seen at the end point?",
      "modelAnswer": "(i) Permanganate is deep purple and its product, $\\ce{Mn^2+}$, is almost colourless, so permanganate acts as its own indicator.\n(ii) Dilute sulfuric acid supplies the $\\ce{H+}$ ions needed and is not oxidised itself, unlike hydrochloric acid.\n(iii) At the end point, the first drop of excess permanganate gives the solution a permanent pale pink colour."
    },
    {
      "id": "redox-titrations.p-oxalic",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "25.0 mL of oxalic acid solution needs 20.0 mL of 0.020 M $\\ce{KMnO4}$ for complete reaction in acid. (a) Write the balanced ionic equation. (b) Find the molarity of the oxalic acid. (c) Why is the solution warmed to about 60 °C?",
      "modelAnswer": "(a) The balanced equation is $\\ce{2MnO4- + 5C2O4^2- + 16H+ -> 2Mn^2+ + 10CO2 + 8H2O}$.\n(b) Moles of permanganate used are $0.020 \\times 0.0200 = 4.0 \\times 10^{-4}$ mol.\nFrom the 2 : 5 ratio, the oxalate present is $\\tfrac{5}{2} \\times 4.0 \\times 10^{-4} = 1.0 \\times 10^{-3}$ mol.\nSo the molarity of the oxalic acid is $1.0 \\times 10^{-3}/0.0250 = 0.040$ M.\n(c) The reaction with oxalate is slow at room temperature, so the solution is warmed to make it fast enough for a sharp end point."
    },
    {
      "id": "redox-titrations.p-iodometry",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how the copper content of a solution of $\\ce{Cu^2+}$ ions can be found by iodometric titration.",
      "modelAnswer": "Excess potassium iodide is added, and the copper(II) ions oxidise iodide to iodine: $\\ce{2Cu^2+ + 4I- -> 2CuI + I2}$.\nThe iodine set free is titrated with standard sodium thiosulfate solution, which reduces it back to iodide.\nStarch is added near the end; the end point is when the blue starch–iodine colour disappears, and the thiosulfate used gives the amount of copper."
    },
    {
      "id": "redox-titrations.p-case-mohr",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "25.0 mL of a solution of iron(II) ions is titrated with 0.020 M $\\ce{K2Cr2O7}$ in acid; 20.0 mL is needed. The reaction is $\\ce{Cr2O7^2- + 14H+ + 6Fe^2+ -> 2Cr^3+ + 6Fe^3+ + 7H2O}$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "redox-titrations.p-case-mohr-1",
          "question": "The moles of dichromate used are",
          "options": [
            {
              "text": "$4.0 \\times 10^{-2}$",
              "feedback": "Convert mL to L."
            },
            {
              "text": "$4.0 \\times 10^{-4}$",
              "correct": true,
              "feedback": "0.020 × 0.020."
            },
            {
              "text": "$2.4 \\times 10^{-3}$",
              "feedback": "That's the iron."
            },
            {
              "text": "$5.0 \\times 10^{-4}$",
              "feedback": "0.020 × 0.0200 L."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "redox-titrations.p-case-mohr-2",
          "question": "The moles of $\\ce{Fe^2+}$ in the sample are",
          "options": [
            {
              "text": "$1.2 \\times 10^{-3}$",
              "feedback": "The ratio is 6, not 3."
            },
            {
              "text": "$2.4 \\times 10^{-3}$",
              "correct": true,
              "feedback": "Six Fe²⁺ per dichromate."
            },
            {
              "text": "$6.7 \\times 10^{-5}$",
              "feedback": "Multiply, don't divide."
            },
            {
              "text": "$4.0 \\times 10^{-4}$",
              "feedback": "Multiply by 6."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "redox-titrations.p-case-mohr-3",
          "question": "The molarity of the iron(II) solution is",
          "options": [
            {
              "text": "0.12 M",
              "feedback": "2.4 × 10⁻³ / 0.025 = 0.096."
            },
            {
              "text": "0.096 M",
              "correct": true,
              "feedback": "2.4 × 10⁻³ / 0.025."
            },
            {
              "text": "0.020 M",
              "feedback": "That's the dichromate."
            },
            {
              "text": "0.060 M",
              "feedback": "Divide by 0.025 L."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "redox-titrations.p-case-mohr-4",
          "question": "In this titration, chromium is",
          "options": [
            {
              "text": "reduced from +7 to +2",
              "feedback": "That's manganese in permanganate."
            },
            {
              "text": "oxidised from +3 to +6",
              "feedback": "It's reduced."
            },
            {
              "text": "unchanged",
              "feedback": "It goes from +6 to +3."
            },
            {
              "text": "reduced from +6 to +3",
              "correct": true,
              "feedback": "Dichromate is the oxidising agent."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
