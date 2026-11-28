import type { Topic } from "../../schema";
import { ar } from "../shared";

export const concentration: Topic = {
  id: "concentration",
  title: "Concentration of solutions",
  summary: "Two spoons of sugar make chai sweet in a cup but barely noticeable in a jug. Concentration is about the ratio, not the amount.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Two spoons of sugar in one cup of chai: very sweet. The same two spoons in a whole jug: barely sweet.",
      ],
      question: {
        kind: "mcq",
        id: "concentration.chai",
        question: "What decides how sweet it tastes?",
        options: [
          { text: "The amount of sugar per amount of chai", correct: true, feedback: "Yes. That ratio is the concentration." },
          { text: "The total amount of sugar", feedback: "The amount is the same in both. What differs is how much liquid it's spread through." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Sweetness depends on how much sugar there is **compared with** the chai, not on the sugar alone. That comparison is the concentration.",
        "Chemists have several ways to state it. Each suits a different job: mass percent for labels, molarity for lab work, molality and mole fraction when temperature changes.",
      ],
    },
    {
      type: "name-it",
      intro: "In a solution, the substance in smaller amount is the **solute**, and the one in larger amount is the **solvent**.",
      term: "Concentration terms",
      statement:
        "**Mass percent** = mass of solute ÷ mass of solution × 100. **Mole fraction** of A, $x_A$ = moles of A ÷ total moles. **Molarity** (M) = moles of solute per litre of solution. **Molality** (m) = moles of solute per kilogram of solvent.",
      formula: "M = \\dfrac{n_{\\text{solute}}}{V_{\\text{solution}}\\,(\\text{L})}, \\qquad m = \\dfrac{n_{\\text{solute}}}{\\text{mass of solvent (kg)}}",
    },
    {
      type: "predict",
      messages: ["You dissolve 4 g of NaOH (0.1 mol) and make the solution up to 250 mL."],
      question: {
        kind: "mcq",
        id: "concentration.naoh",
        question: "What is its molarity?",
        options: [
          { text: "0.4 M", correct: true, feedback: "Yes. 0.1 mol ÷ 0.250 L = 0.4 mol L⁻¹." },
          { text: "0.025 M", feedback: "That multiplies by 0.25 L. Divide moles by litres." },
          { text: "16 M", feedback: "That uses grams. Convert to moles first: 4 g NaOH = 0.1 mol." },
        ],
      },
    },
    {
      type: "worked",
      problem: "5.85 g of sodium chloride is dissolved in 500 g of water. Find (a) the molality of the solution and (b) the mole fraction of NaCl. (NaCl = 58.5 g mol⁻¹, H₂O = 18 g mol⁻¹)",
      steps: [
        "Moles of NaCl = 5.85 ÷ 58.5 = 0.100 mol.",
        "(a) Molality uses kilograms of **solvent**: 500 g = 0.500 kg, so m = 0.100 ÷ 0.500 = 0.200 mol kg⁻¹.",
        "(b) Moles of water = 500 ÷ 18 = 27.78 mol. Total moles = 27.78 + 0.100 = 27.88 mol.",
        "Mole fraction of NaCl = 0.100 ÷ 27.88 = 0.00359.",
      ],
      answer: "(a) 0.200 mol kg⁻¹ (0.200 m); (b) $x_{\\text{NaCl}}$ = 0.00359.",
    },
    {
      type: "trap",
      messages: ["You warm a solution: it expands slightly, but no solute or solvent is added or lost."],
      question: {
        kind: "mcq",
        id: "concentration.temperature",
        question: "Which concentration changes?",
        options: [
          { text: "Molarity", correct: true, feedback: "Yes. Molarity uses the solution's volume, which changes with temperature." },
          { text: "Molality", feedback: "Molality uses the mass of solvent, which doesn't change when heated. It stays the same." },
          { text: "Both", feedback: "Only molarity depends on volume. Masses and moles don't change with temperature." },
        ],
      },
      after: ["That's why molality and mole fraction are preferred when temperature varies."],
    },
    {
      type: "chat",
      messages: [
        "Diluting a solution adds solvent but no solute, so the moles of solute stay the same: $M_1V_1 = M_2V_2$.",
      ],
    },
    {
      type: "worked",
      problem: "How much water must be added to 50 mL of 2.0 M HCl to dilute it to 0.50 M?",
      steps: [
        "Dilution keeps the moles of solute fixed: $M_1V_1 = M_2V_2$.",
        "2.0 × 50 = 0.50 × $V_2$, so $V_2$ = 100 ÷ 0.50 = 200 mL.",
        "The final volume is 200 mL, so the water added = 200 − 50 = 150 mL.",
      ],
      answer: "Add 150 mL of water (final volume 200 mL).",
    },
    {
      type: "derivation",
      title: "Molarity from mass percent and density",
      steps: [
        "Take exactly 1 L (1000 mL) of solution with density $d$ g mL⁻¹ and $w$% solute by mass.",
        "Mass of solution = 1000 × $d$ g.",
        "Mass of solute = 1000 $d$ × $w$ ÷ 100 = 10 $d w$ g.",
        "Moles of solute = 10 $d w$ ÷ $M_B$, where $M_B$ is the solute's molar mass. Since this is in 1 L, it is the molarity.",
      ],
      result: "\\text{Molarity} = \\dfrac{10\\,d\\,w}{M_B}",
    },
    {
      type: "worked",
      problem: "Concentrated sulphuric acid is 98% $\\ce{H2SO4}$ by mass and has a density of 1.84 g mL⁻¹. Find its molarity. ($\\ce{H2SO4}$ = 98 g mol⁻¹)",
      steps: [
        "Take 1 L = 1000 mL of the acid. Its mass = 1000 × 1.84 = 1840 g.",
        "Mass of $\\ce{H2SO4}$ in it = 98% of 1840 = 0.98 × 1840 = 1803 g.",
        "Moles = 1803 ÷ 98 = 18.4 mol, all in 1 L.",
      ],
      answer: "Molarity = 18.4 M. (The formula gives the same: 10 × 1.84 × 98 ÷ 98 = 18.4.)",
    },
    {
      type: "explain-it",
      id: "concentration.explain-0-5",
      prompt: "How are 0.50 mol of Na₂CO₃ and a 0.50 M Na₂CO₃ solution different?",
      modelAnswer:
        "0.50 mol is an amount: 0.50 × 106 = 53 g of sodium carbonate, however much water it's in. 0.50 M is a concentration: 0.50 mol of Na₂CO₃ dissolved in each litre of solution. A 0.50 M solution contains 0.50 mol only if you take 1 L of it.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "concentration.exam-preferred",
          question: "Why is molality preferred over molarity for accurate work?",
          modelAnswer: "Molality depends on mass of solvent, which does not change with temperature; molarity depends on volume, which does.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "concentration.exam-ar-molality",
          question:
            "**Assertion (A):** Molality of a solution does not change with temperature.\n**Reason (R):** Mass does not change with temperature, while volume does.",
          options: ar(0, [
            "Correct. Molality is based on mass only.",
            "R is the reason for A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "concentration.exam-glucose",
          question: "18 g of glucose (180 g mol⁻¹) is dissolved in 180 g of water (18 g mol⁻¹). Find (a) the mole fraction of glucose and (b) the molality.",
          modelAnswer:
            "Glucose = 18 ÷ 180 = 0.1 mol; water = 180 ÷ 18 = 10 mol.\n(a) x(glucose) = 0.1 ÷ 10.1 = 0.0099.\n(b) Molality = 0.1 mol ÷ 0.180 kg = 0.556 mol kg⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "concentration.exam-dilute",
          question: "50 mL of 2.0 M HCl is diluted with water to 250 mL. The new molarity is:",
          options: [
            { text: "0.40 M", correct: true, feedback: "Yes. M₂ = (2.0 × 50) ÷ 250." },
            { text: "10 M", feedback: "Diluting makes a solution weaker, not stronger." },
            { text: "0.50 M", feedback: "The final volume is 250 mL, not 200 mL. (2.0 × 50) ÷ 250 = 0.40." },
            { text: "2.0 M", feedback: "Adding water lowers the concentration." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Mass percent", meaning: "Mass of solute ÷ mass of solution × 100." },
        { term: "Mole fraction", meaning: "Moles of a component ÷ total moles of all components (no unit; all add up to 1)." },
        { term: "Molarity (M)", meaning: "Moles of solute per litre of solution (mol L⁻¹)." },
        { term: "Molality (m)", meaning: "Moles of solute per kilogram of solvent (mol kg⁻¹)." },
      ],
      formulas: [
        { tex: "M = \\dfrac{n_{\\text{solute}}}{V\\,(\\text{L})}", note: "Molarity: depends on temperature.", units: "mol L⁻¹ (M)" },
        { tex: "m = \\dfrac{n_{\\text{solute}}}{\\text{mass of solvent (kg)}}", note: "Molality: independent of temperature.", units: "mol kg⁻¹ (m)" },
        { tex: "x_A = \\dfrac{n_A}{n_A + n_B}", note: "Mole fraction.", units: "no unit" },
        { tex: "M_1V_1 = M_2V_2", note: "Dilution.", units: "same units both sides" },
      ],
      points: [
        "Molarity uses volume of **solution**; molality uses mass of **solvent**.",
        "Mole fractions of all components add to 1.",
        "0.50 mol is an amount; 0.50 M is a concentration.",
      ],
      mistakes: [
        "Don't divide by volume of solvent for molarity; use volume of solution.",
        "Don't think molarity is unaffected by temperature; volume changes, molality doesn't.",
      ],
      examTips: [
        "Convert mL to L (÷ 1000) and g to kg before using the formulas.",
        "For molality, subtract the solute's mass if you're given the solution's mass.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "concentration.p-molarity-def",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define molarity and give its unit. Does it depend on temperature?",
      "modelAnswer": "Molarity is the number of moles of solute dissolved in one litre of solution; its unit is mol L⁻¹ (M).\nIt depends on temperature, because the volume of the solution changes when the temperature changes."
    },
    {
      "id": "concentration.p-temp-indep",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which way of expressing concentration does **not** change with temperature?",
      "options": [
        {
          "text": "Molarity",
          "feedback": "It uses the volume of solution, which changes with temperature."
        },
        {
          "text": "Grams per litre of solution",
          "feedback": "Volume changes with temperature."
        },
        {
          "text": "Molality",
          "correct": true,
          "feedback": "It uses the mass of solvent, which doesn't change with temperature."
        },
        {
          "text": "Mass by volume percentage",
          "feedback": "It also depends on volume."
        }
      ]
    },
    {
      "id": "concentration.p-ar-molality",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Molality is preferred to molarity for work over a range of temperatures.\n**Reason (R):** Molality is defined using the mass of the solvent, which does not change with temperature.",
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
      "id": "concentration.p-naoh-molality",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "4 g of sodium hydroxide is dissolved in 250 g of water. Find (a) the moles of NaOH, (b) the molality, (c) the mole fraction of NaOH. (Na = 23, O = 16, H = 1)",
      "modelAnswer": "(a) The molar mass of NaOH is 40 g mol⁻¹, so 4 g is 0.1 mol.\n(b) The molality is moles of solute per kg of solvent: $0.1/0.250 = 0.4$ mol kg⁻¹.\n(c) Water is $250/18 \\approx 13.9$ mol, so the mole fraction of NaOH is $0.1/(0.1 + 13.9) \\approx 0.0071$."
    },
    {
      "id": "concentration.p-case-conc",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Concentration can be expressed as mass percentage, mole fraction, molarity (mol per litre of solution) or molality (mol per kg of solvent). Take Na = 23, Cl = 35.5.",
      "parts": [
        {
          "kind": "mcq",
          "id": "concentration.p-case-conc-1",
          "question": "5.85 g of NaCl dissolved to make 500 mL of solution has a molarity of",
          "options": [
            {
              "text": "0.02 M",
              "feedback": "0.1 ÷ 0.5 = 0.2."
            },
            {
              "text": "0.2 M",
              "correct": true,
              "feedback": "0.1 mol in 0.5 L."
            },
            {
              "text": "11.7 M",
              "feedback": "Convert grams to moles first."
            },
            {
              "text": "0.1 M",
              "feedback": "Divide by 0.5 L, not 1 L."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "concentration.p-case-conc-2",
          "question": "10 g of sugar dissolved in 90 g of water is",
          "options": [
            {
              "text": "11.1% by mass",
              "feedback": "Divide by the mass of solution, not of water."
            },
            {
              "text": "10% by mass",
              "correct": true,
              "feedback": "10 g out of 100 g of solution."
            },
            {
              "text": "1% by mass",
              "feedback": "10/100 × 100 = 10%."
            },
            {
              "text": "90% by mass",
              "feedback": "That's the water."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "concentration.p-case-conc-3",
          "question": "0.5 mol of solute in 2 kg of water has a molality of",
          "options": [
            {
              "text": "4 mol kg⁻¹",
              "feedback": "Moles ÷ kg of solvent."
            },
            {
              "text": "1 mol kg⁻¹",
              "feedback": "Divide by 2 kg."
            },
            {
              "text": "0.5 mol kg⁻¹",
              "feedback": "Use the 2 kg of water."
            },
            {
              "text": "0.25 mol kg⁻¹",
              "correct": true,
              "feedback": "0.5 ÷ 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "concentration.p-case-conc-4",
          "question": "Which of these changes with temperature?",
          "options": [
            {
              "text": "Molality",
              "feedback": "It uses mass of solvent."
            },
            {
              "text": "Mole fraction",
              "feedback": "It uses moles only."
            },
            {
              "text": "Molarity",
              "correct": true,
              "feedback": "Volume changes with temperature."
            },
            {
              "text": "Mass percentage",
              "feedback": "It uses masses only."
            }
          ]
        }
      ]
    },
    {
      "id": "concentration.p-dilution",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "100 mL of a 0.5 M solution is diluted to 250 mL. The new molarity is",
      "options": [
        {
          "text": "0.2 M",
          "correct": true,
          "feedback": "$M_1V_1 = M_2V_2$: 0.5 × 100 = M₂ × 250."
        },
        {
          "text": "0.05 M",
          "feedback": "50 ÷ 250 = 0.2."
        },
        {
          "text": "1.25 M",
          "feedback": "Diluting lowers the molarity."
        },
        {
          "text": "0.5 M",
          "feedback": "The same moles in more volume."
        }
      ]
    },
    {
      "id": "concentration.p-h2so4-molarity",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the molarity of a sulphuric acid solution that is 98% by mass and has a density of 1.84 g mL⁻¹. (Molar mass 98 g mol⁻¹)",
      "modelAnswer": "One litre of solution has a mass of 1840 g, of which 98% is acid: $0.98 \\times 1840 \\approx 1803$ g.\nThat is $1803/98 \\approx 18.4$ mol in one litre, so the molarity is about 18.4 M."
    },
    {
      "id": "concentration.p-hcl-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Concentrated hydrochloric acid is 36.5% HCl by mass with a density of 1.18 g mL⁻¹. (a) Derive an expression for molarity from mass percentage and density. (b) Find the molarity. (c) What volume is needed to make 1 L of 1 M HCl? (d) Find the molality of the concentrated acid. (H = 1, Cl = 35.5)",
      "modelAnswer": "(a) One litre of solution has mass $1000d$ grams, of which a fraction $w$ is solute, so the moles of solute per litre are $M = \\dfrac{1000\\,d\\,w}{\\text{molar mass}}$.\n(b) Substituting the values for this acid gives $M = \\dfrac{1000 \\times 1.18 \\times 0.365}{36.5} \\approx 11.8$ M.\n(c) By $M_1V_1 = M_2V_2$, the volume needed is $1 \\times 1000/11.8 \\approx 85$ mL, made up to 1 L with water.\n(d) 100 g of the acid has 36.5 g of HCl (1 mol) in 63.5 g of water.\nSo the molality is $1/0.0635 \\approx 15.7$ mol kg⁻¹."
    },
  ],
  // practice-bank:end
};
