import type { Topic } from "../../schema";
import { ar } from "../shared";

export const boilingPointElevation: Topic = {
  id: "boiling-point-elevation",
  title: "Elevation of boiling point",
  summary: "Salted pasta water boils a little hotter. A solute lowers the vapour pressure, so you have to heat further before it reaches atmospheric pressure.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Water boils at 373.15 K at 1 atm because that's when its vapour pressure reaches 1.013 bar. Now dissolve some sugar in it."],
      question: {
        kind: "mcq",
        id: "boiling-point-elevation.why",
        question: "What happens to the boiling point?",
        options: [
          {
            text: "It rises: the solution's vapour pressure is lower, so it must be heated more to reach 1.013 bar",
            correct: true,
            feedback: "Yes. The solute has lowered the vapour pressure at every temperature, so the boiling point is reached later.",
          },
          { text: "It falls, because sugar breaks the hydrogen bonds", feedback: "The solute lowers the vapour pressure, which means you need a higher temperature to boil." },
          { text: "It doesn't change: sugar doesn't boil", feedback: "It's the water boiling, and sugar makes it harder for the water to escape." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A liquid boils when its vapour pressure equals the atmospheric pressure. A non-volatile solute lowers the vapour pressure of the solvent at every temperature, so the vapour pressure curve of the solution lies below the pure solvent's.",
        "To reach 1.013 bar, you have to go to a higher temperature $T_b$ than the pure solvent's $T_b^\\circ$. The rise $\\Delta T_b = T_b - T_b^\\circ$ is the **elevation of boiling point**.",
        "Experiments show that for dilute solutions, $\\Delta T_b$ is proportional to the **molality** of the solute. 1 mol of sucrose in 1 kg of water raises the boiling point by 0.52 K, and so does 1 mol of any other non-electrolyte.",
      ],
    },
    {
      type: "name-it",
      term: "Elevation of boiling point",
      statement:
        "For a dilute solution of a non-volatile solute, the elevation of boiling point is proportional to the molality: $\\Delta T_b = K_b\\,m$. $K_b$ is the **boiling point elevation constant** or **molal elevation constant (ebullioscopic constant)**: the elevation for a 1 molal solution. Its unit is K kg mol⁻¹, and it depends only on the solvent (water 0.52, benzene 2.53).",
    },
    {
      type: "derivation",
      title: "Molar mass from the elevation of boiling point",
      steps: [
        "Molality: $m = \\dfrac{n_2}{w_1/1000} = \\dfrac{w_2/M_2}{w_1/1000}$, with $w_1$ (solvent) in grams.",
        "So $\\Delta T_b = K_b \\times \\dfrac{1000\\,w_2}{M_2\\,w_1}$.",
        "Rearrange for the molar mass of the solute.",
      ],
      result: "M_2 = \\dfrac{1000 \\times K_b \\times w_2}{\\Delta T_b \\times w_1}",
    },
    {
      type: "predict",
      messages: ["The boiling point elevation constant of benzene (2.53 K kg mol⁻¹) is about five times that of water (0.52 K kg mol⁻¹)."],
      question: {
        kind: "mcq",
        id: "boiling-point-elevation.solvent",
        question: "For 0.1 molal solutions of the same solute, which shows the larger elevation?",
        options: [
          { text: "The benzene solution, about 0.25 K against 0.05 K", correct: true, feedback: "Yes. $\\Delta T_b = K_b m$, and only $K_b$ differs." },
          { text: "The water solution, because water boils at a higher temperature", feedback: "The elevation depends on $K_b$, not on the solvent's own boiling point." },
          { text: "They're equal, because colligative properties ignore the solvent", feedback: "Colligative properties ignore the nature of the solute, not the solvent. $K_b$ is the solvent's." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Dissolving 1.25 g of a non-electrolyte in 50 g of benzene raises its boiling point by 0.40 K. $K_b$ for benzene is 2.53 K kg mol⁻¹. Find the molar mass of the solute.",
      steps: [
        "Use $M_2 = \\dfrac{1000 \\times K_b \\times w_2}{\\Delta T_b \\times w_1}$.",
        "$M_2 = \\dfrac{1000 \\times 2.53 \\times 1.25}{0.40 \\times 50}$ $= \\dfrac{3162.5}{20}$.",
        "$M_2 \\approx 158$ g mol⁻¹.",
      ],
      answer: "About 158 g mol⁻¹.",
    },
    {
      type: "trap",
      messages: ["A student uses molarity instead of molality in $\\Delta T_b = K_b m$, saying \"for water they're the same\"."],
      question: {
        kind: "mcq",
        id: "boiling-point-elevation.molality",
        question: "Why do colligative formulas use molality rather than molarity?",
        options: [
          {
            text: "Molality doesn't change with temperature, and boiling-point measurements involve heating",
            correct: true,
            feedback: "Yes. A concentration that drifts as you heat would make $K_b$ meaningless.",
          },
          { text: "Molarity can't be measured for solutions", feedback: "It can. It just depends on temperature." },
          { text: "No reason: they're interchangeable", feedback: "Only nearly so for very dilute aqueous solutions, and never in principle." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "boiling-point-elevation.explain",
      prompt: "Explain why the boiling point of a solution of a non-volatile solute is higher than that of the pure solvent, and derive an expression for the molar mass of the solute.",
      modelAnswer:
        "A liquid boils when its vapour pressure equals the atmospheric pressure. A non-volatile solute lowers the vapour pressure of the solvent at every temperature, so the solution must be heated to a higher temperature before its vapour pressure reaches atmospheric pressure; its boiling point is therefore higher. For dilute solutions the elevation is proportional to molality: ΔTb = Kb m. Writing m = (w₂/M₂) × 1000/w₁ gives ΔTb = 1000 Kb w₂/(M₂ w₁), so M₂ = 1000 Kb w₂/(ΔTb w₁).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "boiling-point-elevation.exam-kb",
          question: "Define the molal elevation constant.",
          modelAnswer: "The elevation in boiling point produced when one mole of a non-volatile solute is dissolved in one kilogram of the solvent (a 1 molal solution).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "boiling-point-elevation.exam-ar",
          question:
            "**Assertion (A):** A 0.1 m solution of sucrose in water boils at a higher temperature than pure water.\n**Reason (R):** Sucrose is a volatile solute.",
          options: ar(2, [
            "R is false: sucrose is non-volatile.",
            "R is false.",
            "Correct. A is true, but sucrose is non-volatile; that's why it lowers the vapour pressure.",
            "A is true: the boiling point rises by about 0.052 K.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "boiling-point-elevation.exam-calc",
          question: "9.0 g of glucose (M = 180 g mol⁻¹) is dissolved in 250 g of water. Find the boiling point of the solution. ($K_b$ = 0.52 K kg mol⁻¹, water boils at 373.15 K.)",
          modelAnswer: "Molality = (9.0 ÷ 180) mol ÷ 0.250 kg = 0.20 mol kg⁻¹.\nΔTb = 0.52 × 0.20 = 0.104 K, so the boiling point = 373.15 + 0.104 ≈ 373.25 K.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "boiling-point-elevation.exam-ratio",
          question: "Solution X has 6 g of urea (M = 60) in 1 kg of water; solution Y has 18 g of glucose (M = 180) in 500 g of water. The ratio of their boiling point elevations, ΔTb(X) : ΔTb(Y), is",
          options: [
            { text: "1 : 2", correct: true, feedback: "Yes. X: 0.1 mol/1 kg = 0.1 m. Y: 0.1 mol/0.5 kg = 0.2 m." },
            { text: "1 : 1", feedback: "Both have 0.1 mol, but Y is in half the water, so its molality is double." },
            { text: "2 : 1", feedback: "It's Y that's more concentrated: same moles in half the water." },
            { text: "1 : 3", feedback: "Work out the moles: 6/60 and 18/180 are both 0.1." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Elevation of boiling point", meaning: "The rise in boiling point of a solvent when a non-volatile solute is dissolved in it: ΔTb = Tb − Tb°." },
        { term: "Molal elevation constant (Kb)", meaning: "The elevation of boiling point for a 1 molal solution; a property of the solvent (ebullioscopic constant)." },
      ],
      formulas: [
        { tex: "\\Delta T_b = K_b\\,m", note: "Dilute solution, non-volatile solute.", units: "K; K_b in K kg mol⁻¹" },
        { tex: "M_2 = \\dfrac{1000\\,K_b\\,w_2}{\\Delta T_b\\,w_1}", note: "w₁ = mass of solvent in grams." },
      ],
      points: [
        "Cause: lower vapour pressure, so a higher temperature is needed to reach atmospheric pressure.",
        "K_b: water 0.52, benzene 2.53 K kg mol⁻¹.",
        "Use molality because it doesn't depend on temperature.",
      ],
      mistakes: ["Use grams of solvent with the factor 1000 (or kilograms without it), not both.", "ΔTb is a temperature difference: the same in K and °C."],
      examTips: ["Show the units: K kg mol⁻¹ × mol kg⁻¹ = K."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "boiling-point-elevation.p-ar-kb",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The molal elevation constant of a solvent depends on the solute dissolved in it.\n**Reason (R):** The molal elevation constant is the elevation of boiling point of a 1 molal solution.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: K_b is a property of the solvent only."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false and R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false (K_b depends only on the solvent), R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "boiling-point-elevation.p-glucose-bp",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "18 g of glucose (M = 180 g mol⁻¹) is dissolved in 500 g of water. Find the boiling point of the solution at 1 atm. ($K_b$ = 0.52 K kg mol⁻¹)",
      "modelAnswer": "Moles of glucose = 18 ÷ 180 = 0.10 mol, so molality = 0.10 ÷ 0.500 = 0.20 mol kg⁻¹.\nΔTb = Kb × m = 0.52 × 0.20 = 0.104 K.\nBoiling point = 373.15 + 0.104 ≈ 373.25 K."
    },
    {
      "id": "boiling-point-elevation.p-bp-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain why the boiling point of a solvent rises when a non-volatile solute is added. Define the molal elevation constant and derive an expression for the molar mass of the solute.",
      "modelAnswer": "A liquid boils when its vapour pressure equals the atmospheric pressure.\nA non-volatile solute lowers the vapour pressure of the solvent, so the solution must be heated to a higher temperature to boil.\nFor dilute solutions ΔTb = Kb m, where Kb, the molal elevation constant, is the elevation of boiling point for a 1 molal solution.\nMolality m = (w₂/M₂) × 1000/w₁, where w₂ is the mass of solute and w₁ the mass of solvent in grams.\nSo ΔTb = 1000 Kb w₂/(M₂ w₁), giving M₂ = 1000 Kb w₂/(ΔTb w₁)."
    },
    {
      "id": "boiling-point-elevation.p-mm-bp",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "1.8 g of a non-volatile non-electrolyte in 40 g of water raises the boiling point by 0.13 K. Find the molar mass of the solute. ($K_b$ = 0.52 K kg mol⁻¹)",
      "modelAnswer": "Using M₂ = 1000 Kb w₂/(ΔTb w₁), with w₂ = 1.8 g and w₁ = 40 g.\nM₂ = (1000 × 0.52 × 1.8) ÷ (0.13 × 40) = 936 ÷ 5.2.\nSo the molar mass of the solute is 180 g mol⁻¹."
    },
    {
      "id": "boiling-point-elevation.p-case-pasta",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A cook adds 29.25 g of salt (NaCl, M = 58.5 g mol⁻¹) to 2.0 kg of water for boiling pasta. NaCl dissociates almost completely in water. For water, $K_b$ = 0.52 K kg mol⁻¹ and the normal boiling point is 373.15 K. The figure (a sketch, not to scale) shows vapour pressure against temperature for pure water and for a salt solution.",
      "parts": [
        {
          "kind": "mcq",
          "id": "boiling-point-elevation.p-case-pasta-1",
          "question": "The molality of NaCl in the water is",
          "options": [
            {
              "text": "1.0 mol kg⁻¹",
              "feedback": "29.25 g is 0.50 mol, in 2.0 kg."
            },
            {
              "text": "0.50 mol kg⁻¹",
              "feedback": "Divide by the 2.0 kg of water."
            },
            {
              "text": "0.25 mol kg⁻¹",
              "correct": true,
              "feedback": "0.50 mol ÷ 2.0 kg."
            },
            {
              "text": "14.6 mol kg⁻¹",
              "feedback": "Convert grams to moles first."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "boiling-point-elevation.p-case-pasta-2",
          "question": "Taking i = 2, the elevation of boiling point is",
          "options": [
            {
              "text": "0.13 K",
              "feedback": "That ignores dissociation (i = 2)."
            },
            {
              "text": "0.26 K",
              "correct": true,
              "feedback": "2 × 0.52 × 0.25."
            },
            {
              "text": "0.52 K",
              "feedback": "That's for 1 mol of particles per kg."
            },
            {
              "text": "1.04 K",
              "feedback": "Molality is 0.25, not 1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "boiling-point-elevation.p-case-pasta-3",
          "question": "The water now boils at about",
          "options": [
            {
              "text": "373.15 K",
              "feedback": "A solute raises the boiling point."
            },
            {
              "text": "372.89 K",
              "feedback": "The boiling point rises."
            },
            {
              "text": "374.19 K",
              "feedback": "ΔTb is 0.26 K, not 1.04 K."
            },
            {
              "text": "373.41 K",
              "correct": true,
              "feedback": "373.15 + 0.26."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "boiling-point-elevation.p-case-pasta-4",
          "question": "So adding salt",
          "options": [
            {
              "text": "lowers the boiling point",
              "feedback": "A non-volatile solute raises it."
            },
            {
              "text": "doubles the boiling point",
              "feedback": "The change is only 0.26 K."
            },
            {
              "text": "makes the water only very slightly hotter when boiling",
              "correct": true,
              "feedback": "A quarter of a degree: it's mostly for taste."
            },
            {
              "text": "makes the water boil much sooner",
              "feedback": "It slightly raises the boiling point, so boiling comes later, if anything."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Sketch, not to scale: vapour pressure against temperature for a pure solvent and for a solution of a non-volatile solute. The solution's curve lies below and to the right. A dashed horizontal line at 1.013 bar meets the solvent curve at 373 K and the solution curve at 377 K.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "T (K)",
              "max": 385,
              "ticks": [
                360,
                370,
                380
              ],
              "min": 355
            },
            "y": {
              "label": "p (bar)",
              "max": 1.3,
              "ticks": [
                0.5,
                1.0
              ],
              "min": 0.4
            },
            "lines": [
              {
                "points": [
                  [
                    360,
                    0.6
                  ],
                  [
                    366,
                    0.8
                  ],
                  [
                    373,
                    1.013
                  ],
                  [
                    378,
                    1.2
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    364,
                    0.6
                  ],
                  [
                    370,
                    0.8
                  ],
                  [
                    377,
                    1.013
                  ],
                  [
                    382,
                    1.2
                  ]
                ],
                "smooth": true,
                "accent": true
              },
              {
                "points": [
                  [
                    355,
                    1.013
                  ],
                  [
                    385,
                    1.013
                  ]
                ],
                "dashed": true
              }
            ],
            "labels": [
              {
                "at": [
                  357,
                  1.08
                ],
                "text": "1.013 bar"
              },
              {
                "at": [
                  363,
                  1.22
                ],
                "text": "solvent"
              },
              {
                "at": [
                  379,
                  0.75
                ],
                "text": "solution"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "boiling-point-elevation.p-urea-glucose-ratio",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Equal masses of urea (M = 60) and glucose (M = 180) are dissolved separately in equal masses of water. Find the ratio of their elevations of boiling point.",
      "modelAnswer": "ΔTb is proportional to molality, and for equal masses in equal water molality is inversely proportional to molar mass.\nSo ΔTb(urea) : ΔTb(glucose) = 180 : 60 = 3 : 1."
    },
    {
      "id": "boiling-point-elevation.p-combined",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "2.56 g of sulphur in 40 g of benzene raises its boiling point by 0.63 K ($K_b$ = 2.53 K kg mol⁻¹). (a) Find the molar mass of sulphur in benzene. (b) Deduce the molecular formula of sulphur (S = 32). (c) Explain why colligative formulas use molality rather than molarity, and why boiling point elevation is less suitable than osmotic pressure for proteins.",
      "modelAnswer": "(a) M₂ = 1000 Kb w₂/(ΔTb w₁) = (1000 × 2.53 × 2.56) ÷ (0.63 × 40).\nSo M₂ = 6477 ÷ 25.2 ≈ 257 g mol⁻¹.\n(b) 257 ÷ 32 ≈ 8 atoms per molecule, so sulphur exists as S₈ in benzene.\n(c) Molality depends only on masses, so it doesn't change on heating, while molarity would.\nProteins have high molar masses, so ΔTb would be too small to measure, and heating would denature them; osmotic pressure is larger and measured at room temperature."
    },
  ],
  // practice-bank:end
};
