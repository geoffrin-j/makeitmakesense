import type { Topic } from "../../schema";
import { ar } from "../shared";

export const kohlrauschLaw: Topic = {
  id: "kohlrausch-law",
  title: "Conductivity and concentration: Kohlrausch's law",
  summary: "Dilute KCl and its molar conductivity creeps up in a straight line; dilute acetic acid and it shoots up. Kohlrausch's law turns that difference into a way to measure how much a weak acid ionises.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Molar conductivity rises on dilution for every electrolyte. For KCl it rises a little, from about 112 to 150 S cm² mol⁻¹ over a wide range. For ethanoic acid it rises more than tenfold."],
      question: {
        kind: "mcq",
        id: "kohlrausch-law.why-different",
        question: "Why the big difference?",
        options: [
          {
            text: "KCl is already fully ionised; ethanoic acid ionises much more as it's diluted",
            correct: true,
            feedback: "Yes. For a strong electrolyte only interionic attraction changes. For a weak one, the number of ions itself grows.",
          },
          { text: "Ethanoic acid molecules are smaller", feedback: "Size isn't the reason. The fraction ionised is." },
          { text: "KCl stops conducting when dilute", feedback: "Its molar conductivity rises on dilution too, just gently." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Strong electrolytes (KCl, NaCl, HCl) are fully ionised at all concentrations. On dilution, the ions are further apart, attract each other less, and move more freely, so $\\Lambda_m$ rises slowly.",
        "Plotted against $\\sqrt{c}$, it's a straight line: $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$. The intercept $\\Lambda_m^\\circ$ is the **limiting molar conductivity**, its value at infinite dilution (as $c \\to 0$). $A$ depends on the type of electrolyte (1-1, 2-1, 2-2…).",
        "Weak electrolytes (ethanoic acid, ammonium hydroxide) ionise only partly. Diluting them shifts the ionisation equilibrium to the right, so the number of ions grows sharply at low concentration. The curve shoots upward near $c = 0$ and can't be extrapolated.",
      ],
    },
    {
      type: "visual",
      visual: "molar-conductivity",
      caption: "Molar conductivity against √c. The strong electrolyte gives a straight line you can extrapolate to Λ°m; the weak one rises steeply near zero and can't be extrapolated.",
    },
    {
      type: "chat",
      messages: [
        "So how do you get $\\Lambda_m^\\circ$ for a weak electrolyte? Kohlrausch noticed that at infinite dilution, each ion contributes a fixed amount, whatever its partner. The difference $\\Lambda^\\circ$(KCl) − $\\Lambda^\\circ$(NaCl) is the same as $\\Lambda^\\circ$(KBr) − $\\Lambda^\\circ$(NaBr): about 23.4 S cm² mol⁻¹, the difference between K⁺ and Na⁺.",
      ],
    },
    {
      type: "name-it",
      term: "Kohlrausch's law of independent migration of ions",
      statement:
        "The limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cation and anion: $\\Lambda_m^\\circ = \\nu_+\\lambda_+^\\circ + \\nu_-\\lambda_-^\\circ$, where $\\nu_+$ and $\\nu_-$ are the numbers of cations and anions per formula unit. E.g. $\\Lambda^\\circ(\\ce{NaCl}) = \\lambda^\\circ(\\ce{Na+}) + \\lambda^\\circ(\\ce{Cl-})$.",
    },
    {
      type: "predict",
      messages: ["$\\lambda^\\circ$ values (S cm² mol⁻¹): H⁺ 349.6, CH₃COO⁻ 40.9."],
      question: {
        kind: "mcq",
        id: "kohlrausch-law.acetic",
        question: "$\\Lambda_m^\\circ$ for ethanoic acid is",
        options: [
          { text: "390.5 S cm² mol⁻¹", correct: true, feedback: "Yes. 349.6 + 40.9, even though you could never measure it directly." },
          { text: "308.7 S cm² mol⁻¹", feedback: "Add the ionic values; don't subtract." },
          { text: "40.9 S cm² mol⁻¹", feedback: "Include the H⁺ contribution too." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Degree of dissociation and Ka of a weak acid from Λm",
      steps: [
        "At concentration c, only a fraction α of the acid is ionised. Λm is proportional to the ions present, so $\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}$.",
        "For $\\ce{CH3COOH <=> CH3COO- + H+}$: at equilibrium, $[\\ce{CH3COOH}] = c(1 - \\alpha)$, and each ion is $c\\alpha$.",
        "$K_a = \\dfrac{c\\alpha \\cdot c\\alpha}{c(1 - \\alpha)}$ $= \\dfrac{c\\alpha^2}{1 - \\alpha}$.",
        "Substitute α: $K_a = \\dfrac{c\\,\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}$.",
      ],
      result: "\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}, \\quad K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}",
    },
    {
      type: "worked",
      problem: "The molar conductivity of 0.010 M ethanoic acid is 16.5 S cm² mol⁻¹ at 298 K. Using $\\lambda^\\circ$(H⁺) = 349.6 and $\\lambda^\\circ$(CH₃COO⁻) = 40.9 S cm² mol⁻¹, find its degree of dissociation and $K_a$.",
      steps: [
        "$\\Lambda_m^\\circ = 349.6 + 40.9$ $= 390.5$ S cm² mol⁻¹.",
        "$\\alpha = \\dfrac{16.5}{390.5}$ $= 0.0423$.",
        "$K_a = \\dfrac{c\\alpha^2}{1 - \\alpha} = \\dfrac{0.010 \\times (0.0423)^2}{1 - 0.0423}$ $= 1.87 \\times 10^{-5}$ mol L⁻¹.",
      ],
      answer: "About 4.2% dissociated; $K_a \\approx 1.9 \\times 10^{-5}$.",
    },
    {
      type: "trap",
      messages: ["A student tries to find $\\Lambda_m^\\circ$ for ethanoic acid by measuring $\\Lambda_m$ at several concentrations and extending the straight line to $c = 0$."],
      question: {
        kind: "mcq",
        id: "kohlrausch-law.extrapolate",
        question: "Why won't that work?",
        options: [
          {
            text: "For a weak electrolyte Λm rises steeply near zero concentration, so there's no straight line to extend",
            correct: true,
            feedback: "Yes. Use Kohlrausch's law instead, from the λ° of its ions or from strong electrolytes.",
          },
          { text: "It would work fine", feedback: "The curve is far from linear at low concentration." },
          { text: "Ethanoic acid doesn't conduct at all", feedback: "It conducts weakly, and more so when dilute." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "kohlrausch-law.explain",
      prompt: "State Kohlrausch's law of independent migration of ions and give two of its applications.",
      modelAnswer:
        "Kohlrausch's law: the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cations and anions, Λ°m = ν₊λ°₊ + ν₋λ°₋. One application is finding Λ°m for a weak electrolyte, which can't be found by extrapolation, for example Λ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl). Another is finding the degree of dissociation of a weak electrolyte, α = Λm/Λ°m, and from it the dissociation constant Ka = cα²/(1 − α).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "kohlrausch-law.exam-limiting",
          question: "What is limiting molar conductivity?",
          modelAnswer: "The molar conductivity of an electrolyte at infinite dilution, as its concentration approaches zero.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "kohlrausch-law.exam-ar",
          question:
            "**Assertion (A):** Λ°m of a weak electrolyte cannot be found by extrapolating a graph of Λm against √c.\n**Reason (R):** For a weak electrolyte, Λm increases steeply at low concentration.",
          options: ar(0, [
            "Correct. The steep rise means no straight line to extrapolate.",
            "R does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "kohlrausch-law.exam-combine",
          question: "Λ°m values (S cm² mol⁻¹): HCl 426.2, NaCl 126.4, CH₃COONa 91.0. Find Λ°m for CH₃COOH.",
          modelAnswer: "Λ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl), since Na⁺ and Cl⁻ cancel.\nΛ°(CH₃COOH) = 91.0 + 426.2 − 126.4 = 390.8 S cm² mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "kohlrausch-law.exam-cacl2",
          question: "With λ°(Ca²⁺) = 119.0 and λ°(Cl⁻) = 76.3 S cm² mol⁻¹, Λ°m for CaCl₂ is",
          options: [
            { text: "271.6 S cm² mol⁻¹", correct: true, feedback: "Yes. 119.0 + 2 × 76.3." },
            { text: "195.3 S cm² mol⁻¹", feedback: "There are two Cl⁻ per CaCl₂." },
            { text: "314.3 S cm² mol⁻¹", feedback: "Only Cl⁻ is doubled, not Ca²⁺." },
            { text: "42.7 S cm² mol⁻¹", feedback: "Add the contributions." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Limiting molar conductivity (Λ°m)", meaning: "Molar conductivity at infinite dilution (c → 0)." },
        { term: "Kohlrausch's law", meaning: "Λ°m of an electrolyte = sum of the limiting molar conductivities of its cations and anions." },
      ],
      formulas: [
        { tex: "\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}", note: "Strong electrolytes." },
        { tex: "\\Lambda_m^\\circ = \\nu_+\\lambda_+^\\circ + \\nu_-\\lambda_-^\\circ", note: "Kohlrausch." },
        { tex: "\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^\\circ},\\ \\ K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}", note: "Weak electrolytes." },
      ],
      points: [
        "Strong: Λm rises slowly on dilution (less interionic attraction); straight line against √c.",
        "Weak: Λm rises steeply at low c (more ionisation); find Λ°m from Kohlrausch's law.",
        "λ° (S cm² mol⁻¹): H⁺ 349.6, OH⁻ 199.1, Na⁺ 50.1, K⁺ 73.5, Cl⁻ 76.3, CH₃COO⁻ 40.9.",
      ],
      mistakes: ["Multiply λ° by the number of each ion (CaCl₂: 2 × Cl⁻).", "Never extrapolate a weak electrolyte's curve."],
      examTips: ["For Λ°(weak acid), add and subtract strong electrolytes so unwanted ions cancel."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "kohlrausch-law.p-state-kohl",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State Kohlrausch's law of independent migration of ions. Give an example and one application.",
      "modelAnswer": "The limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cation and anion.\nFor example, Λ°(NaCl) = λ°(Na⁺) + λ°(Cl⁻).\nIt is used to find Λ°m of weak electrolytes, such as ethanoic acid, which can't be found by extrapolation."
    },
    {
      "id": "kohlrausch-law.p-mgcl2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "With λ°(Mg²⁺) = 106.0 and λ°(Cl⁻) = 76.3 S cm² mol⁻¹, Λ°m of MgCl₂ is",
      "options": [
        {
          "text": "288.6 S cm² mol⁻¹",
          "feedback": "Only Cl⁻ is doubled."
        },
        {
          "text": "182.3 S cm² mol⁻¹",
          "feedback": "Two chloride ions per MgCl₂."
        },
        {
          "text": "29.7 S cm² mol⁻¹",
          "feedback": "Add, don't subtract."
        },
        {
          "text": "258.6 S cm² mol⁻¹",
          "correct": true,
          "feedback": "106.0 + 2 × 76.3."
        }
      ]
    },
    {
      "id": "kohlrausch-law.p-ar-weak-steep",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The molar conductivity of a weak electrolyte rises steeply on dilution at low concentration.\n**Reason (R):** The degree of ionisation of a weak electrolyte increases on dilution.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. More ions per mole as it's diluted."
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
      "id": "kohlrausch-law.p-alpha",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The molar conductivity of a 0.050 M weak acid HA is 25 S cm² mol⁻¹, and its limiting molar conductivity is 400 S cm² mol⁻¹. Find its degree of dissociation.",
      "modelAnswer": "Degree of dissociation α = Λm/Λ°m = 25 ÷ 400.\nα = 0.0625, so the acid is about 6.3% dissociated."
    },
    {
      "id": "kohlrausch-law.p-ka",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "The molar conductivity of 0.050 M methanoic acid is 24.3 S cm² mol⁻¹. Given λ°(H⁺) = 349.6 and λ°(HCOO⁻) = 54.6 S cm² mol⁻¹, find its degree of dissociation and dissociation constant.",
      "modelAnswer": "Λ°m(HCOOH) = 349.6 + 54.6 = 404.2 S cm² mol⁻¹.\nα = Λm/Λ°m = 24.3 ÷ 404.2 = 0.0601.\nKa = cα²/(1 − α) = 0.050 × (0.0601)² ÷ 0.940 = 1.92 × 10⁻⁴."
    },
    {
      "id": "kohlrausch-law.p-case-kohl-table",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Limiting molar conductivities at 298 K (S cm² mol⁻¹): HCl 426.2, NaCl 126.4, NaOH 248.1, CH₃COONa 91.0, KCl 149.9, KNO₃ 145.0. The figure shows measured Λm values for KCl plotted against √c.",
      "parts": [
        {
          "kind": "mcq",
          "id": "kohlrausch-law.p-case-kohl-table-1",
          "question": "Λ°m of CH₃COOH is",
          "options": [
            {
              "text": "217.0 S cm² mol⁻¹",
              "feedback": "Use HCl, not NaOH."
            },
            {
              "text": "91.0 S cm² mol⁻¹",
              "feedback": "That's sodium ethanoate."
            },
            {
              "text": "390.8 S cm² mol⁻¹",
              "correct": true,
              "feedback": "CH₃COONa + HCl − NaCl."
            },
            {
              "text": "643.6 S cm² mol⁻¹",
              "feedback": "Subtract NaCl, don't add."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kohlrausch-law.p-case-kohl-table-2",
          "question": "In the figure, the dashed line for KCl meets the Λm axis at about 150 S cm² mol⁻¹. That value is",
          "options": [
            {
              "text": "λ°(K⁺) alone",
              "feedback": "The intercept is for the whole salt, K⁺ plus Cl⁻."
            },
            {
              "text": "Λ°m of KCl, found by extrapolating to zero concentration",
              "correct": true,
              "feedback": "A strong electrolyte's Λm–√c line is straight, so it can be extended to c = 0."
            },
            {
              "text": "Λm of KCl at 1 M",
              "feedback": "The intercept is at √c = 0, infinite dilution."
            },
            {
              "text": "the conductivity κ of KCl",
              "feedback": "The axis is molar conductivity, not κ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kohlrausch-law.p-case-kohl-table-3",
          "question": "This calculation is possible because of",
          "options": [
            {
              "text": "Raoult's law",
              "feedback": "That's about vapour pressure."
            },
            {
              "text": "Kohlrausch's law of independent migration of ions",
              "correct": true,
              "feedback": "Each ion contributes independently."
            },
            {
              "text": "Faraday's second law",
              "feedback": "That's about electrolysis."
            },
            {
              "text": "the Nernst equation",
              "feedback": "That's about electrode potentials."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kohlrausch-law.p-case-kohl-table-4",
          "question": "Λ°m of CH₃COOH must be found this way because",
          "options": [
            {
              "text": "it is a strong electrolyte",
              "feedback": "It's weak."
            },
            {
              "text": "its Λm can't be extrapolated to zero concentration",
              "correct": true,
              "feedback": "It rises steeply at low c."
            },
            {
              "text": "it has no ions",
              "feedback": "It ionises partly."
            },
            {
              "text": "it doesn't conduct",
              "feedback": "It conducts weakly."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Molar conductivity of a strong electrolyte against √c: measured points lie on a straight line falling from about 145 at √c = 0.05 to about 122 at √c = 0.3; a dashed extension of the line meets the y-axis (√c = 0) at about 150 S cm² mol⁻¹.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "√c",
              "max": 0.32,
              "ticks": [
                0,
                0.1,
                0.2,
                0.3
              ]
            },
            "y": {
              "label": "Λm (S cm² mol⁻¹)",
              "max": 160,
              "ticks": [
                110,
                130,
                150
              ],
              "min": 100
            },
            "lines": [
              {
                "points": [
                  [
                    0.05,
                    145.3
                  ],
                  [
                    0.1,
                    140.7
                  ],
                  [
                    0.15,
                    136.1
                  ],
                  [
                    0.2,
                    131.5
                  ],
                  [
                    0.25,
                    126.9
                  ],
                  [
                    0.3,
                    122.3
                  ]
                ]
              },
              {
                "points": [
                  [
                    0,
                    150
                  ],
                  [
                    0.05,
                    145.3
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
      "id": "kohlrausch-law.p-strong-weak",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain how molar conductivity varies with concentration for strong and for weak electrolytes, with reasons. State Kohlrausch's law and show how it gives Λ°m for ethanoic acid from the values for HCl (426.2), NaCl (126.4) and CH₃COONa (91.0 S cm² mol⁻¹).",
      "modelAnswer": "For strong electrolytes Λm rises slowly on dilution, because interionic attractions weaken as the ions move apart; Λm = Λ°m − A√c, a straight line against √c.\nFor weak electrolytes Λm rises steeply at low concentration, because dilution greatly increases the degree of ionisation, so the curve can't be extrapolated.\nKohlrausch's law: the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cations and anions.\nΛ°(CH₃COOH) = λ°(H⁺) + λ°(CH₃COO⁻) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl), since Na⁺ and Cl⁻ cancel.\nΛ°(CH₃COOH) = 91.0 + 426.2 − 126.4 = 390.8 S cm² mol⁻¹."
    },
    {
      "id": "kohlrausch-law.p-nh4oh",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Λ°m (S cm² mol⁻¹): NH₄Cl 149.7, NaOH 248.1, NaCl 126.4. Λ°m for NH₄OH is",
      "options": [
        {
          "text": "27.6",
          "feedback": "Add NH₄Cl and NaOH first."
        },
        {
          "text": "271.4",
          "correct": true,
          "feedback": "NH₄Cl + NaOH − NaCl."
        },
        {
          "text": "225.4",
          "feedback": "Add NaOH; subtract NaCl."
        },
        {
          "text": "524.2",
          "feedback": "Subtract NaCl."
        }
      ]
    },
    {
      "id": "kohlrausch-law.p-ar-h-plus",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The limiting molar conductivity of H⁺ is much larger than that of Na⁺.\n**Reason (R):** By Kohlrausch's law, Λ°m of an electrolyte is the sum of the contributions of its ions.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: H⁺ conducts unusually well because protons hop between water molecules."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; R doesn't explain why H⁺ is so high."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true: 349.6 against 50.1."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "kohlrausch-law.p-water",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Using λ°(H⁺) = 349.6 and λ°(OH⁻) = 199.1 S cm² mol⁻¹, find Λ°m of water. Why can't this value be found by extrapolation?",
      "modelAnswer": "By Kohlrausch's law, Λ°m(H₂O) = λ°(H⁺) + λ°(OH⁻) = 349.6 + 199.1 = 548.7 S cm² mol⁻¹.\nWater is an extremely weak electrolyte, so its Λm can't be measured at a series of concentrations and extrapolated to zero."
    },
    {
      "id": "kohlrausch-law.p-nh4oh-kb",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The molar conductivity of 0.010 M NH₄OH is 11.3 S cm² mol⁻¹, and its Λ°m is 271.4 S cm² mol⁻¹. Find its degree of dissociation and Kb.",
      "modelAnswer": "α = Λm/Λ°m = 11.3 ÷ 271.4 = 0.0416.\nKb = cα²/(1 − α) = 0.010 × (0.0416)² ÷ (1 − 0.0416).\nKb = 1.73 × 10⁻⁵ ÷ 0.958 ≈ 1.8 × 10⁻⁵."
    },
    {
      "id": "kohlrausch-law.p-case-ka-acid",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Molar conductivities of ethanoic acid at 298 K: 0.10 M, 5.2; 0.010 M, 16.5; 0.0010 M, 48.5 S cm² mol⁻¹. For KCl the values change only from 129 to 147 over the same range. Λ°m(CH₃COOH) = 390.5 S cm² mol⁻¹. The figure shows four sketches of Λm against √c.",
      "parts": [
        {
          "kind": "mcq",
          "id": "kohlrausch-law.p-case-ka-acid-1",
          "question": "The degree of dissociation of 0.0010 M ethanoic acid is about",
          "options": [
            {
              "text": "8.05",
              "feedback": "Divide Λm by Λ°m."
            },
            {
              "text": "0.0042",
              "feedback": "That uses 1.65 instead of 48.5."
            },
            {
              "text": "0.124",
              "correct": true,
              "feedback": "48.5 ÷ 390.5."
            },
            {
              "text": "0.485",
              "feedback": "Λ°m is 390.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kohlrausch-law.p-case-ka-acid-2",
          "question": "Ka from the 0.0010 M data is about",
          "options": [
            {
              "text": "1.2 × 10⁻¹",
              "feedback": "That's α."
            },
            {
              "text": "1.8 × 10⁻³",
              "feedback": "Square α."
            },
            {
              "text": "1.8 × 10⁻⁵",
              "correct": true,
              "feedback": "cα²/(1 − α) = 0.0010 × 0.0154 / 0.876."
            },
            {
              "text": "1.5 × 10⁻⁴",
              "feedback": "Remember the factor c = 0.0010."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kohlrausch-law.p-case-ka-acid-3",
          "question": "Which sketch in the figure has the shape of ethanoic acid's Λm–√c graph?",
          "options": [
            {
              "text": "(a)",
              "feedback": "A gently falling straight line is a strong electrolyte like KCl."
            },
            {
              "text": "(c)",
              "feedback": "Λm does change with concentration."
            },
            {
              "text": "(d)",
              "feedback": "Λm rises on dilution (as √c falls), not with concentration."
            },
            {
              "text": "(b)",
              "correct": true,
              "feedback": "A weak electrolyte: Λm shoots up steeply as c approaches zero."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kohlrausch-law.p-case-ka-acid-4",
          "question": "For KCl, Λm changes little because KCl",
          "options": [
            {
              "text": "doesn't conduct",
              "feedback": "It conducts well."
            },
            {
              "text": "is fully ionised at all these concentrations",
              "correct": true,
              "feedback": "Only ion–ion attraction changes."
            },
            {
              "text": "is a weak electrolyte",
              "feedback": "It's strong."
            },
            {
              "text": "forms dimers",
              "feedback": "It's an ionic salt."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Four graphs of molar conductivity (y-axis, 0 to 400) against the square root of concentration (x-axis, 0 to 0.3). (a) A nearly flat straight line falling gently from about 148 to 122. (b) A curve that falls very steeply near zero concentration, from about 134, and then flattens out below 20. (c) A horizontal line. (d) A straight line rising from 50 to 300.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "√c",
              "max": 0.3
            },
            "y": {
              "label": "Λm",
              "max": 400
            },
            "lines": [
              {
                "points": [
                  [
                    0.02,
                    148.1
                  ],
                  [
                    0.3,
                    122.3
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "√c",
              "max": 0.3
            },
            "y": {
              "label": "Λm",
              "max": 400
            },
            "lines": [
              {
                "points": [
                  [
                    0.01,
                    134.2
                  ],
                  [
                    0.02,
                    74.5
                  ],
                  [
                    0.03,
                    51.5
                  ],
                  [
                    0.04,
                    39.3
                  ],
                  [
                    0.05,
                    31.8
                  ],
                  [
                    0.06,
                    26.7
                  ],
                  [
                    0.07,
                    23.0
                  ],
                  [
                    0.08,
                    20.2
                  ],
                  [
                    0.09,
                    18.0
                  ],
                  [
                    0.1,
                    16.2
                  ],
                  [
                    0.11,
                    14.8
                  ],
                  [
                    0.12,
                    13.6
                  ],
                  [
                    0.13,
                    12.5
                  ],
                  [
                    0.14,
                    11.7
                  ],
                  [
                    0.15,
                    10.9
                  ],
                  [
                    0.16,
                    10.2
                  ],
                  [
                    0.17,
                    9.6
                  ],
                  [
                    0.18,
                    9.1
                  ],
                  [
                    0.19,
                    8.6
                  ],
                  [
                    0.2,
                    8.2
                  ],
                  [
                    0.21,
                    7.8
                  ],
                  [
                    0.22,
                    7.5
                  ],
                  [
                    0.23,
                    7.1
                  ],
                  [
                    0.24,
                    6.8
                  ],
                  [
                    0.25,
                    6.6
                  ],
                  [
                    0.26,
                    6.3
                  ],
                  [
                    0.27,
                    6.1
                  ],
                  [
                    0.28,
                    5.9
                  ],
                  [
                    0.29,
                    5.7
                  ],
                  [
                    0.3,
                    5.5
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "√c",
              "max": 0.3
            },
            "y": {
              "label": "Λm",
              "max": 400
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    200
                  ],
                  [
                    0.3,
                    200
                  ]
                ]
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "√c",
              "max": 0.3
            },
            "y": {
              "label": "Λm",
              "max": 400
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    50
                  ],
                  [
                    0.3,
                    300
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "kohlrausch-law.p-kohl-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "State Kohlrausch's law. Using Λ°m values HCl 426.2, NaCl 126.4 and CH₃COONa 91.0 S cm² mol⁻¹, find Λ°m of ethanoic acid. If 0.0010 M ethanoic acid has Λm = 48.5 S cm² mol⁻¹, find α and Ka, and explain why α is much larger than in a 0.10 M solution.",
      "modelAnswer": "Kohlrausch's law: the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cation and anion.\nΛ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl) = 91.0 + 426.2 − 126.4 = 390.8 S cm² mol⁻¹.\nα = Λm/Λ°m = 48.5 ÷ 390.8 = 0.124.\nKa = cα²/(1 − α) = 0.0010 × (0.124)² ÷ 0.876 = 1.76 × 10⁻⁵.\nBy Ostwald's dilution law α ≈ √(Ka/c), so diluting from 0.10 M to 0.0010 M increases α about tenfold."
    },
  ],
  // practice-bank:end
};
