import type { Topic } from "../../schema";
import { ar } from "../shared";

export const freezingPointDepression: Topic = {
  id: "freezing-point-depression",
  title: "Depression of freezing point",
  summary: "Salt on icy roads and antifreeze in car radiators both work the same way: a solute lowers the temperature at which a solvent freezes.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["In Ladakh and Kashmir in winter, road crews spread salt on icy roads. The ice melts even though the air is below 0 °C."],
      question: {
        kind: "mcq",
        id: "freezing-point-depression.salt",
        question: "Why does salt melt the ice?",
        options: [
          {
            text: "Salt water freezes below 0 °C, so at, say, −3 °C the salty mixture stays liquid",
            correct: true,
            feedback: "Yes. The salt lowers the freezing point of water below the air temperature.",
          },
          { text: "Salt reacts with ice and gives out heat", feedback: "No reaction is needed. Dissolved salt simply lowers the freezing point." },
          { text: "Salt is warmer than ice", feedback: "The salt is at the same temperature as the road. It's the solution's freezing point that changes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At the freezing point, the solid and the liquid have the **same vapour pressure**: that's when they can sit together in equilibrium.",
        "Dissolve a non-volatile solute in the liquid and the liquid's vapour pressure drops, but the pure solid solvent's doesn't (the solute doesn't go into the ice). The two vapour pressures are now only equal at a **lower** temperature. So the solution freezes below the pure solvent's freezing point.",
        "As with boiling, the depression $\\Delta T_f = T_f^\\circ - T_f$ is proportional to the molality, for dilute solutions.",
      ],
    },
    {
      type: "name-it",
      term: "Depression of freezing point",
      statement:
        "For a dilute solution of a non-volatile solute, the depression of freezing point is proportional to the molality: $\\Delta T_f = K_f\\,m$. $K_f$ is the **freezing point depression constant** or **molal depression constant (cryoscopic constant)**: the depression for a 1 molal solution, in K kg mol⁻¹. Water 1.86, benzene 5.12.",
    },
    {
      type: "derivation",
      title: "Molar mass from the depression of freezing point",
      steps: [
        "Molality: $m = \\dfrac{w_2/M_2}{w_1/1000}$, with $w_1$ in grams.",
        "So $\\Delta T_f = K_f \\times \\dfrac{1000\\,w_2}{M_2\\,w_1}$.",
        "Rearrange for $M_2$.",
      ],
      result: "M_2 = \\dfrac{1000 \\times K_f \\times w_2}{\\Delta T_f \\times w_1}",
    },
    {
      type: "predict",
      messages: ["Ethylene glycol ($\\ce{C2H6O2}$, M = 62 g mol⁻¹) is the main antifreeze in car radiators. Suppose you add 62 g of it to 1 kg of water."],
      question: {
        kind: "mcq",
        id: "freezing-point-depression.antifreeze",
        question: "At what temperature will the coolant freeze?",
        options: [
          { text: "About −1.86 °C (271.3 K)", correct: true, feedback: "Yes. 1 mol in 1 kg is 1 molal: $\\Delta T_f = 1.86 \\times 1$ K." },
          { text: "About −0.52 °C", feedback: "0.52 is water's $K_b$, for boiling. For freezing, use $K_f = 1.86$." },
          { text: "About −62 °C", feedback: "You've used the mass rather than the molality. 62 g is 1 mol." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Dissolving 1.00 g of a non-electrolyte in 50.0 g of benzene lowers its freezing point by 0.40 K. $K_f$ for benzene is 5.12 K kg mol⁻¹. Find the molar mass of the solute.",
      steps: [
        "Use $M_2 = \\dfrac{1000 \\times K_f \\times w_2}{\\Delta T_f \\times w_1}$.",
        "$M_2 = \\dfrac{1000 \\times 5.12 \\times 1.00}{0.40 \\times 50.0}$ $= \\dfrac{5120}{20}$.",
        "$M_2 = 256$ g mol⁻¹.",
      ],
      answer: "256 g mol⁻¹.",
    },
    {
      type: "chat",
      messages: [
        "Notice $K_f$ is bigger than $K_b$ for both water (1.86 vs 0.52) and benzene (5.12 vs 2.53). So the freezing point is more sensitive, which is why it's the usual way to measure molar masses in the lab.",
        "Both constants come from the solvent's properties: $K_b = \\dfrac{R M_1 T_b^2}{1000\\,\\Delta_{\\text{vap}}H}$ and $K_f = \\dfrac{R M_1 T_f^2}{1000\\,\\Delta_{\\text{fus}}H}$, with $M_1$ in g mol⁻¹ and the enthalpies in J mol⁻¹. You don't need to derive them.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"When a salt solution starts to freeze, the ice that forms is salty.\""],
      question: {
        kind: "mcq",
        id: "freezing-point-depression.ice",
        question: "Is that right?",
        options: [
          {
            text: "No: the solid that separates is pure solvent; the solute stays in the liquid",
            correct: true,
            feedback: "Yes. That's the assumption behind the argument: the solid's vapour pressure isn't lowered.",
          },
          { text: "Yes: ice traps the salt evenly", feedback: "The ice crystal lattice excludes the solute. Sea ice is much less salty than sea water." },
          { text: "Yes, otherwise the freezing point couldn't change", feedback: "It changes precisely because only the solvent freezes out." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "freezing-point-depression.explain",
      prompt: "Explain why a solution freezes at a lower temperature than the pure solvent, and why ethylene glycol is added to car radiators in cold climates.",
      modelAnswer:
        "At the freezing point the solid and liquid phases have the same vapour pressure. A non-volatile solute lowers the vapour pressure of the liquid but not of the pure solid solvent that separates, so the two vapour pressures become equal only at a lower temperature: the freezing point is depressed. For dilute solutions ΔTf = Kf m. Ethylene glycol dissolved in radiator water lowers its freezing point, so the coolant stays liquid and doesn't expand and crack the engine in freezing weather.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "freezing-point-depression.exam-roads",
          question: "Why is common salt spread on roads in very cold weather?",
          modelAnswer: "It dissolves in the water on the road and depresses its freezing point, so ice melts and doesn't reform.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "freezing-point-depression.exam-ar",
          question:
            "**Assertion (A):** Depression of freezing point is a colligative property.\n**Reason (R):** For a dilute solution, ΔTf is proportional to the molality of the solute, whatever the solute is.",
          options: ar(0, [
            "Correct. It depends only on the number of solute particles.",
            "R is the definition of colligative applied here.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "freezing-point-depression.exam-calc",
          question: "Find the freezing point of a solution of 31 g of ethylene glycol (M = 62 g mol⁻¹) in 500 g of water. ($K_f$ = 1.86 K kg mol⁻¹, water freezes at 273.15 K.)",
          modelAnswer: "Molality = (31 ÷ 62) mol ÷ 0.500 kg = 1.0 mol kg⁻¹.\nΔTf = 1.86 × 1.0 = 1.86 K, so the freezing point = 273.15 − 1.86 = 271.29 K.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "freezing-point-depression.exam-kfkb",
          question: "An aqueous solution of a non-electrolyte freezes at −0.93 °C. At 1 atm it boils at about ($K_f$ = 1.86, $K_b$ = 0.52 K kg mol⁻¹)",
          options: [
            { text: "100.26 °C", correct: true, feedback: "Yes. m = 0.93 / 1.86 = 0.50; ΔTb = 0.52 × 0.50 = 0.26 K." },
            { text: "100.93 °C", feedback: "The two constants differ, so ΔTb ≠ ΔTf." },
            { text: "100.52 °C", feedback: "That's for a 1 molal solution. Find m from ΔTf first: 0.50." },
            { text: "99.74 °C", feedback: "The boiling point goes up, not down." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Freezing point", meaning: "The temperature at which the vapour pressure of the liquid equals that of the solid." },
        { term: "Molal depression constant (Kf)", meaning: "The depression of freezing point for a 1 molal solution; a property of the solvent (cryoscopic constant)." },
      ],
      formulas: [
        { tex: "\\Delta T_f = K_f\\,m", note: "Dilute solution, non-volatile solute.", units: "K; K_f in K kg mol⁻¹" },
        { tex: "M_2 = \\dfrac{1000\\,K_f\\,w_2}{\\Delta T_f\\,w_1}", note: "w₁ in grams." },
        { tex: "K_f = \\dfrac{R M_1 T_f^2}{1000\\,\\Delta_{\\text{fus}}H}", note: "Kb is the same with Tb and ΔvapH." },
      ],
      points: [
        "Cause: the solute lowers the liquid's vapour pressure but not the pure solid's, so they match at a lower temperature.",
        "K_f: water 1.86, benzene 5.12 K kg mol⁻¹.",
        "Uses: salt on icy roads, ethylene glycol antifreeze.",
      ],
      mistakes: ["Don't mix up K_f (1.86) and K_b (0.52) for water.", "Subtract ΔTf from the freezing point; add ΔTb to the boiling point."],
      examTips: ["When one colligative property is given, find the molality first, then use it for another."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "freezing-point-depression.p-kf-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI-based unit of the molal depression constant $K_f$ is",
      "options": [
        {
          "text": "mol kg⁻¹",
          "feedback": "That's the unit of molality."
        },
        {
          "text": "K kg mol⁻¹",
          "correct": true,
          "feedback": "ΔTf (K) = Kf × m (mol kg⁻¹), so Kf is K kg mol⁻¹."
        },
        {
          "text": "K mol kg⁻¹",
          "feedback": "Check: K ÷ (mol kg⁻¹) = K kg mol⁻¹."
        },
        {
          "text": "K L mol⁻¹",
          "feedback": "Colligative constants use molality, so kilograms, not litres."
        }
      ]
    },
    {
      "id": "freezing-point-depression.p-glycol-fp",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "12.4 g of ethylene glycol (M = 62 g mol⁻¹) is dissolved in 200 g of water. Find the freezing point of the solution. ($K_f$ = 1.86 K kg mol⁻¹)",
      "modelAnswer": "Molality = (12.4 ÷ 62) mol ÷ 0.200 kg = 1.0 mol kg⁻¹.\nΔTf = 1.86 × 1.0 = 1.86 K, so the solution freezes at 273.15 − 1.86 = 271.29 K."
    },
    {
      "id": "freezing-point-depression.p-case-roads",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In winter, road crews in hill towns spread salt (NaCl) on icy roads, and drivers add ethylene glycol to the water in their car radiators. Both lower the freezing point of water. For water, $K_f$ = 1.86 K kg mol⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "freezing-point-depression.p-case-roads-1",
          "question": "The freezing point of water falls because the solute",
          "options": [
            {
              "text": "dissolves in the ice",
              "feedback": "The ice that forms is pure water."
            },
            {
              "text": "reacts with ice",
              "feedback": "No reaction is needed."
            },
            {
              "text": "raises the vapour pressure of the liquid",
              "feedback": "A non-volatile solute lowers it."
            },
            {
              "text": "lowers the vapour pressure of the liquid",
              "correct": true,
              "feedback": "So the liquid and solid vapour pressures match at a lower temperature."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "freezing-point-depression.p-case-roads-2",
          "question": "The depression of freezing point of a 0.5 molal ethylene glycol solution is",
          "options": [
            {
              "text": "0.26 K",
              "feedback": "That uses Kb (0.52)."
            },
            {
              "text": "0.93 K",
              "correct": true,
              "feedback": "1.86 × 0.5."
            },
            {
              "text": "3.72 K",
              "feedback": "Multiply by 0.5, not 2."
            },
            {
              "text": "1.86 K",
              "feedback": "That's for 1 molal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "freezing-point-depression.p-case-roads-3",
          "question": "Mole for mole, NaCl lowers the freezing point about twice as much as ethylene glycol because",
          "options": [
            {
              "text": "it is a solid",
              "feedback": "The state before dissolving doesn't matter."
            },
            {
              "text": "it is more volatile",
              "feedback": "Both are non-volatile."
            },
            {
              "text": "it has a larger molar mass",
              "feedback": "NaCl (58.5) is lighter than glycol (62); mass doesn't matter anyway."
            },
            {
              "text": "it gives two ions per formula unit",
              "correct": true,
              "feedback": "Colligative properties count particles; i ≈ 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "freezing-point-depression.p-case-roads-4",
          "question": "Depression of freezing point is a colligative property, so it depends on",
          "options": [
            {
              "text": "the chemical nature of the solute",
              "feedback": "That's what colligative properties don't depend on."
            },
            {
              "text": "the volume of the container",
              "feedback": "It depends on molality."
            },
            {
              "text": "the number of solute particles",
              "correct": true,
              "feedback": "Not on their nature."
            },
            {
              "text": "the colour of the solute",
              "feedback": "Not relevant."
            }
          ]
        }
      ]
    },
    {
      "id": "freezing-point-depression.p-lowest-fp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which aqueous solution has the lowest freezing point? Assume complete dissociation.",
      "options": [
        {
          "text": "0.10 m NaCl",
          "feedback": "i·m = 2 × 0.10 = 0.20."
        },
        {
          "text": "0.08 m $\\ce{K2SO4}$",
          "feedback": "i·m = 3 × 0.08 = 0.24, just below 0.25."
        },
        {
          "text": "0.05 m $\\ce{K4[Fe(CN)6]}$",
          "correct": true,
          "feedback": "i = 5, so i·m = 0.25, the largest."
        },
        {
          "text": "0.10 m urea",
          "feedback": "i·m = 0.10, the smallest."
        }
      ]
    },
    {
      "id": "freezing-point-depression.p-kf-solvent",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 0.20 molal solution of a non-electrolyte in a solvent freezes 1.00 K below the solvent. Find $K_f$ for the solvent, and the depression for a 0.30 molal solution.",
      "modelAnswer": "Kf = ΔTf ÷ m = 1.00 ÷ 0.20 = 5.0 K kg mol⁻¹.\nFor 0.30 molal, ΔTf = 5.0 × 0.30 = 1.5 K."
    },
    {
      "id": "freezing-point-depression.p-fp-derive",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain why the freezing point of a solvent falls when a non-volatile solute is dissolved in it. Define the molal depression constant, derive an expression for the molar mass of the solute, and find the molar mass of a solute, 0.50 g of which in 25 g of benzene lowers the freezing point by 0.32 K ($K_f$ = 5.12 K kg mol⁻¹).",
      "modelAnswer": "At the freezing point the liquid and solid solvent have the same vapour pressure; a solute lowers the liquid's vapour pressure, so they become equal at a lower temperature.\nFor dilute solutions ΔTf = Kf m, where Kf, the molal depression constant, is the depression for a 1 molal solution.\nWriting m = (w₂/M₂) × 1000/w₁ gives M₂ = 1000 Kf w₂/(ΔTf w₁).\nHere M₂ = (1000 × 5.12 × 0.50) ÷ (0.32 × 25) = 2560 ÷ 8.0.\nSo the molar mass of the solute is 320 g mol⁻¹."
    },
    {
      "id": "freezing-point-depression.p-kf-water",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For water, $T_f$ = 273.15 K and $\\Delta_{\\text{fus}}H$ = 6.01 kJ mol⁻¹. Using $K_f = \\dfrac{R M_1 T_f^2}{1000\\,\\Delta_{\\text{fus}}H}$ with $M_1$ = 18 g mol⁻¹ and $R$ = 8.314 J mol⁻¹ K⁻¹, $K_f$ is",
      "options": [
        {
          "text": "0.0068 K kg mol⁻¹",
          "feedback": "T_f must be squared."
        },
        {
          "text": "0.52 K kg mol⁻¹",
          "feedback": "That's K_b, from T_b and Δvap H."
        },
        {
          "text": "1860 K kg mol⁻¹",
          "feedback": "Use ΔfusH in J mol⁻¹ (6010), and keep the 1000."
        },
        {
          "text": "1.86 K kg mol⁻¹",
          "correct": true,
          "feedback": "8.314 × 18 × 273.15² ÷ (1000 × 6010) ≈ 1.86."
        }
      ]
    },
    {
      "id": "freezing-point-depression.p-ar-kf-kb",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** For water, the molal depression constant is larger than the molal elevation constant.\n**Reason (R):** The enthalpy of fusion of water is much smaller than its enthalpy of vaporisation.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. K ∝ T²/ΔH; ΔfusH (6.0 kJ) is far smaller than ΔvapH (40.7 kJ), which outweighs the smaller T²."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R does explain A, through K = RM₁T²/(1000 ΔH)."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true: 1.86 > 0.52."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "freezing-point-depression.p-mixed-solutes",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "6.0 g of urea (M = 60) and 18 g of glucose (M = 180) are dissolved together in 500 g of water. Find the freezing point of the solution. ($K_f$ = 1.86 K kg mol⁻¹)",
      "modelAnswer": "Total moles of solute particles = 6.0/60 + 18/180 = 0.10 + 0.10 = 0.20 mol, because colligative properties count all particles.\nMolality = 0.20 ÷ 0.500 = 0.40 mol kg⁻¹, so ΔTf = 1.86 × 0.40 = 0.744 K.\nThe freezing point is 273.15 − 0.744 = 272.41 K."
    },
    {
      "id": "freezing-point-depression.p-case-kf",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A student measures the freezing point of pure camphor and of a solution of 0.0512 g of naphthalene ($\\ce{C10H8}$, M = 128 g mol⁻¹) in 1.00 g of camphor. Camphor's freezing point falls by 15.6 K. Camphor is used because its $K_f$ is very large.",
      "parts": [
        {
          "kind": "mcq",
          "id": "freezing-point-depression.p-case-kf-1",
          "question": "The molality of naphthalene in the camphor is",
          "options": [
            {
              "text": "0.0512 mol kg⁻¹",
              "feedback": "Convert grams to moles first."
            },
            {
              "text": "0.40 mol kg⁻¹",
              "correct": true,
              "feedback": "0.0512/128 = 4.0 × 10⁻⁴ mol in 1.00 × 10⁻³ kg."
            },
            {
              "text": "0.040 mol kg⁻¹",
              "feedback": "Check: 1.00 g = 0.001 kg."
            },
            {
              "text": "4.0 mol kg⁻¹",
              "feedback": "4.0 × 10⁻⁴ ÷ 10⁻³ = 0.40."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "freezing-point-depression.p-case-kf-2",
          "question": "$K_f$ of camphor is therefore about",
          "options": [
            {
              "text": "1.86 K kg mol⁻¹",
              "feedback": "That's water."
            },
            {
              "text": "390 K kg mol⁻¹",
              "feedback": "Molality is 0.40, not 0.040."
            },
            {
              "text": "6.2 K kg mol⁻¹",
              "feedback": "Divide ΔTf by molality: 15.6 ÷ 0.40."
            },
            {
              "text": "39 K kg mol⁻¹",
              "correct": true,
              "feedback": "15.6 ÷ 0.40."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "freezing-point-depression.p-case-kf-3",
          "question": "A large $K_f$ is useful because",
          "options": [
            {
              "text": "camphor dissolves anything",
              "feedback": "That's not why."
            },
            {
              "text": "the freezing point rises",
              "feedback": "It falls."
            },
            {
              "text": "even small amounts of solute give a measurable depression",
              "correct": true,
              "feedback": "So tiny samples can be used."
            },
            {
              "text": "molality is no longer needed",
              "feedback": "ΔTf = Kf m still applies."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "freezing-point-depression.p-case-kf-4",
          "question": "The same mass of an unknown compound gives a depression of 7.8 K in 1.00 g of camphor. Its molar mass is about",
          "options": [
            {
              "text": "64 g mol⁻¹",
              "feedback": "A smaller depression means fewer moles, so a larger molar mass."
            },
            {
              "text": "512 g mol⁻¹",
              "feedback": "Halving ΔTf doubles M, it doesn't quadruple it."
            },
            {
              "text": "128 g mol⁻¹",
              "feedback": "That would give the same 15.6 K."
            },
            {
              "text": "256 g mol⁻¹",
              "correct": true,
              "feedback": "Half the depression for the same mass: twice the molar mass of naphthalene."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
