import type { Topic } from "../../schema";
import { ar } from "../shared";

export const buffers: Topic = {
  id: "buffers",
  title: "Buffer solutions",
  summary: "Your blood stays at pH 7.4 whatever you eat. A buffer soaks up added acid and base.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "Your blood's pH stays close to 7.4, whether you eat sour pickles or drink an antacid. A change of even 0.4 units can be life-threatening.",
      ],
      question: {
        kind: "mcq",
        id: "buffers.blood",
        question: "What keeps blood pH so steady?",
        options: [
          {
            text: "A mixture of a weak acid and its conjugate base that absorbs added H⁺ or OH⁻",
            correct: true,
            feedback: "Yes. That's a buffer (mainly H₂CO₃/HCO₃⁻ in blood).",
          },
          { text: "Blood contains no water", feedback: "Blood is mostly water. Its pH is held steady by a buffer system." },
          { text: "The kidneys remove all acids instantly", feedback: "Kidneys help slowly. The instant protection comes from buffers." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Buffer solution",
      statement:
        "A solution that resists a change in pH when a small amount of acid or base is added, or on dilution. **Acidic buffer:** a weak acid + its salt with a strong base ($\\ce{CH3COOH}$ + $\\ce{CH3COONa}$). **Basic buffer:** a weak base + its salt with a strong acid ($\\ce{NH4OH}$ + $\\ce{NH4Cl}$). The **Henderson–Hasselbalch equation** gives its pH:",
      formula: "\\text{pH} = \\text{p}K_a + \\log\\dfrac{[\\text{conjugate base}]}{[\\text{acid}]}",
    },
    {
      type: "derivation",
      title: "The Henderson–Hasselbalch equation",
      steps: [
        "For a weak acid, $K_a = \\dfrac{[\\ce{H3O+}][\\ce{A-}]}{[\\ce{HA}]}$, so $[\\ce{H3O+}] = K_a\\,\\dfrac{[\\ce{HA}]}{[\\ce{A-}]}$.",
        "Take −log of both sides: $-\\log[\\ce{H3O+}] = -\\log K_a - \\log\\dfrac{[\\ce{HA}]}{[\\ce{A-}]}$.",
        "That is $\\text{pH} = \\text{p}K_a + \\log\\dfrac{[\\ce{A-}]}{[\\ce{HA}]}$.",
        "In a buffer the acid is barely ionised and the salt supplies nearly all the $\\ce{A-}$, so use the concentrations you mixed: [conjugate base] = [salt], [acid] = [acid].",
      ],
      result: "\\text{pH} = \\text{p}K_a + \\log\\dfrac{[\\text{salt}]}{[\\text{acid}]}",
    },
    {
      type: "chat",
      messages: [
        "How it works: add $\\ce{H+}$, and the acetate ions mop it up: $\\ce{CH3COO- + H+ -> CH3COOH}$. Add $\\ce{OH-}$, and acetic acid neutralises it: $\\ce{CH3COOH + OH- -> CH3COO- + H2O}$.",
        "The ratio of base to acid barely changes, so the pH barely changes.",
      ],
    },
    {
      type: "predict",
      messages: ["A buffer has equal concentrations of acetic acid and sodium acetate."],
      question: {
        kind: "mcq",
        id: "buffers.equal",
        question: "What is its pH?",
        options: [
          { text: "Equal to the pKa (4.76)", correct: true, feedback: "Yes. log 1 = 0, so pH = pKa." },
          { text: "7", feedback: "It's an acidic buffer. With equal amounts, pH = pKa = 4.76." },
          { text: "Zero", feedback: "log 1 = 0, so pH = pKa + 0 = 4.76." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student mixes HCl and NaCl, hoping to make a buffer."],
      question: {
        kind: "mcq",
        id: "buffers.hcl",
        question: "Will it work?",
        options: [
          { text: "Yes, it has an acid and its salt", feedback: "HCl is a strong acid, and Cl⁻ is too weak a base to absorb added H⁺. A buffer needs a **weak** acid or base." },
          { text: "No", correct: true, feedback: "Yes, it won't. Cl⁻ can't neutralise added acid, so the pH swings freely." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the pH of (a) a buffer that is 0.10 M acetic acid and 0.20 M sodium acetate (p$K_a$ 4.76), and (b) a buffer that is 0.10 M ammonia and 0.10 M ammonium chloride (p$K_b$ 4.75).",
      steps: [
        "(a) pH = p$K_a$ + log([salt]/[acid]) = 4.76 + log(0.20/0.10) = 4.76 + 0.30 = 5.06.",
        "(b) For a basic buffer: pOH = p$K_b$ + log([salt]/[base]) = 4.75 + log 1 = 4.75.",
        "pH = 14 − 4.75 = 9.25.",
      ],
      answer: "(a) pH 5.06; (b) pH 9.25. Choose an acid whose p$K_a$ is close to the pH you want.",
    },
    {
      type: "explain-it",
      id: "buffers.explain-action",
      prompt: "Explain how a mixture of NH₄OH and NH₄Cl acts as a buffer.",
      modelAnswer:
        "It contains a weak base (NH₄OH) and its conjugate acid (NH₄⁺ from NH₄Cl). If a little acid is added, the H⁺ reacts with NH₄OH to form NH₄⁺ and water. If a little base is added, the OH⁻ reacts with NH₄⁺ to form NH₄OH. In both cases the added ion is used up and the ratio [NH₄⁺]/[NH₄OH] changes only slightly, so the pH stays almost constant.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "buffers.exam-define",
          question: "What is a buffer solution? Give one example.",
          modelAnswer: "A solution that resists change in pH on adding a small amount of acid or base or on dilution, e.g. CH₃COOH + CH₃COONa.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "buffers.exam-ar-acetate",
          question:
            "**Assertion (A):** A mixture of $\\ce{CH3COOH}$ and $\\ce{CH3COONa}$ acts as a buffer.\n**Reason (R):** It contains a weak acid and its conjugate base.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "buffers.exam-ph",
          question: "Calculate the pH of a buffer containing 0.1 M $\\ce{CH3COOH}$ and 0.2 M $\\ce{CH3COONa}$. ($\\text{p}K_a$ = 4.76)",
          modelAnswer: "pH = 4.76 + log(0.2/0.1) = 4.76 + log 2 = 4.76 + 0.30 = 5.06.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "buffers.exam-basic",
          question: "A buffer of equal concentrations of $\\ce{NH3}$ and $\\ce{NH4Cl}$ ($\\text{p}K_b$ = 4.75) has pH:",
          options: [
            { text: "9.25", correct: true, feedback: "Yes. pOH = pKb = 4.75, so pH = 14 − 4.75 = 9.25." },
            { text: "4.75", feedback: "That's the pOH. Subtract from 14 for pH." },
            { text: "7", feedback: "It's a basic buffer: pH above 7." },
            { text: "4.76", feedback: "That's acetic acid's pKa, a different buffer." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Buffer solution", meaning: "A solution that resists change in pH on dilution or on adding small amounts of acid or base." },
      ],
      formulas: [
        { tex: "\\text{pH} = \\text{p}K_a + \\log\\dfrac{[\\text{salt}]}{[\\text{acid}]}", note: "Acidic buffer (Henderson–Hasselbalch)." },
        { tex: "\\text{pOH} = \\text{p}K_b + \\log\\dfrac{[\\text{salt}]}{[\\text{base}]}", note: "Basic buffer." },
      ],
      points: [
        "Acidic buffer: weak acid + its salt (CH₃COOH/CH₃COONa).",
        "Basic buffer: weak base + its salt (NH₄OH/NH₄Cl).",
        "Equal amounts: pH = pKa (or pOH = pKb).",
        "Blood is buffered at pH ~7.4.",
        "Strong acid + its salt (HCl/NaCl) is NOT a buffer.",
      ],
      mistakes: [
        "Don't think a buffer can absorb unlimited acid or base.",
        "Don't put the ratio upside down: [salt]/[acid] for acidic buffers.",
      ],
      examTips: [
        "Write the reactions showing how added H⁺ and OH⁻ are removed.",
        "For basic buffers, find pOH first, then pH = 14 − pOH.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "buffers.p-henderson",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Find the pH of a buffer that is 0.1 M in acetic acid and 0.2 M in sodium acetate. ($pK_a$ of acetic acid = 4.74, log 2 = 0.30)",
      "modelAnswer": "For an acidic buffer, the Henderson–Hasselbalch equation gives $\\text{pH} = pK_a + \\log\\dfrac{[\\text{salt}]}{[\\text{acid}]}$.\nHere the ratio of salt to acid is $0.2/0.1 = 2$, so $\\text{pH} = 4.74 + \\log 2$.\nSo the pH of the buffer is $4.74 + 0.30 = 5.04$."
    },
    {
      "id": "buffers.p-ar-dilute",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Diluting a buffer solution with water hardly changes its pH.\n**Reason (R):** The pH of a buffer depends on the ratio [salt]/[acid], which dilution leaves unchanged.",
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "buffers.p-how-buffer",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how a buffer of acetic acid and sodium acetate keeps its pH almost constant when a little (i) HCl or (ii) NaOH is added.",
      "modelAnswer": "The buffer contains a large reserve of both acetic acid molecules and acetate ions.\n(i) Added $\\ce{H+}$ ions combine with acetate ions to form weakly ionised acetic acid: $\\ce{CH3COO- + H+ -> CH3COOH}$, so the pH hardly falls.\n(ii) Added $\\ce{OH-}$ ions react with acetic acid to form acetate and water: $\\ce{CH3COOH + OH- -> CH3COO- + H2O}$, so the pH hardly rises."
    },
    {
      "id": "buffers.p-case-titration",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "25 mL of 0.1 M acetic acid is titrated with 0.1 M NaOH, and the pH is recorded, as shown. Half-way to the equivalence point, half the acid has become acetate.",
      "parts": [
        {
          "kind": "mcq",
          "id": "buffers.p-case-titration-1",
          "question": "At the half-way point (12.5 mL), pH = 4.76. This equals",
          "options": [
            {
              "text": "the $pK_b$ of acetate",
              "feedback": "pKb is 14 − 4.76."
            },
            {
              "text": "the starting pH",
              "feedback": "That was about 2.9."
            },
            {
              "text": "the $pK_a$ of acetic acid",
              "correct": true,
              "feedback": "[salt] = [acid], so pH = pKa."
            },
            {
              "text": "the pH of pure water",
              "feedback": "That's 7."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "buffers.p-case-titration-2",
          "question": "So $K_a$ of acetic acid is about",
          "options": [
            {
              "text": "$1.7 \\times 10^{-3}$",
              "feedback": "10⁻⁴·⁷⁶ ≈ 1.7 × 10⁻⁵."
            },
            {
              "text": "$10^{-7}$",
              "feedback": "Ka = 10^(−pKa)."
            },
            {
              "text": "$4.76$",
              "feedback": "That's pKa, not Ka."
            },
            {
              "text": "$1.7 \\times 10^{-5}$",
              "correct": true,
              "feedback": "10⁻⁴·⁷⁶."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "buffers.p-case-titration-3",
          "question": "The pH at the equivalence point (25 mL) is above 7 because",
          "options": [
            {
              "text": "acetic acid is a strong acid",
              "feedback": "It's weak."
            },
            {
              "text": "the acetate ions formed hydrolyse to give OH⁻",
              "correct": true,
              "feedback": "Salt of a weak acid and strong base."
            },
            {
              "text": "excess NaOH is present",
              "feedback": "At equivalence there is no excess."
            },
            {
              "text": "water ionises more",
              "feedback": "It's acetate hydrolysis."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "buffers.p-case-titration-4",
          "question": "Between about 5 and 20 mL, the curve is fairly flat because",
          "options": [
            {
              "text": "the acid is used up",
              "feedback": "Acid remains until 25 mL."
            },
            {
              "text": "the solution is a buffer of acetic acid and acetate",
              "correct": true,
              "feedback": "It resists pH change."
            },
            {
              "text": "no reaction is taking place",
              "feedback": "NaOH reacts all the time."
            },
            {
              "text": "pH can't change below 7",
              "feedback": "It's the buffer action."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Titration curve: pH against volume of 0.1 M NaOH added to 25 mL of 0.1 M acetic acid. pH starts near 2.9, rises slowly through a flat buffer region (pH 4.76 at 12.5 mL, marked), then jumps steeply from about 6 to about 11 at 25 mL, and levels off near 12.4 by 40 mL.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V of NaOH (mL)",
              "max": 42,
              "ticks": [
                0,
                10,
                20,
                30,
                40
              ]
            },
            "y": {
              "label": "pH",
              "max": 14,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10,
                12,
                14
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    2.9
                  ],
                  [
                    2.5,
                    3.8
                  ],
                  [
                    5,
                    4.15
                  ],
                  [
                    10,
                    4.58
                  ],
                  [
                    12.5,
                    4.76
                  ],
                  [
                    15,
                    4.94
                  ],
                  [
                    20,
                    5.36
                  ],
                  [
                    24,
                    6.1
                  ],
                  [
                    24.5,
                    6.5
                  ],
                  [
                    25,
                    8.7
                  ],
                  [
                    25.5,
                    10.9
                  ],
                  [
                    26,
                    11.3
                  ],
                  [
                    30,
                    12.0
                  ],
                  [
                    40,
                    12.4
                  ]
                ],
                "smooth": true
              }
            ],
            "labels": [
              {
                "at": [
                  12.5,
                  4.76
                ],
                "text": "half-way",
                "dot": true
              },
              {
                "at": [
                  25,
                  8.7
                ],
                "text": "equivalence",
                "dot": true
              }
            ],
            "guides": [
              [
                12.5,
                4.76
              ]
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
