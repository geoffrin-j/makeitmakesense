import type { Topic } from "../../schema";
import { ar } from "../shared";

export const relativeLowering: Topic = {
  id: "relative-lowering",
  title: "Relative lowering of vapour pressure",
  summary: "The first colligative property: how much a solute lowers vapour pressure depends only on how many solute particles there are, not what they are.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You dissolve 0.1 mol of glucose in 1 kg of water. Separately, you dissolve 0.1 mol of urea in another 1 kg of water."],
      question: {
        kind: "mcq",
        id: "relative-lowering.same",
        question: "Which solution has the lower vapour pressure?",
        options: [
          {
            text: "Neither: they're the same, because they contain the same number of solute particles",
            correct: true,
            feedback: "Yes. For non-volatile, non-dissociating solutes, only the number of particles matters, not their identity.",
          },
          { text: "Glucose, because its molecules are heavier", feedback: "The size or mass of the particles doesn't matter here, only how many there are." },
          { text: "Urea, because it's more soluble", feedback: "Both are fully dissolved. Same moles, same effect." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Some properties of dilute solutions depend only on the **number** of solute particles relative to solvent particles, not on what the solute is. They're called **colligative** properties (from Latin: \"bound together\").",
        "There are four: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point, and osmotic pressure. All four start from the same fact: a non-volatile solute lowers the vapour pressure of the solvent.",
      ],
    },
    {
      type: "name-it",
      term: "Colligative properties",
      statement:
        "**Colligative properties** of a dilute solution depend on the number of solute particles in a given amount of solvent, irrespective of their nature. They are: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point, and osmotic pressure.",
    },
    {
      type: "chat",
      messages: [
        "From Raoult's law, a solution of non-volatile solute has $p_1 = p_1^\\circ x_1$. The **lowering** is $\\Delta p_1 = p_1^\\circ - p_1$. Dividing by $p_1^\\circ$ gives the **relative lowering**, and it turns out to equal just the mole fraction of the solute.",
      ],
    },
    {
      type: "derivation",
      title: "Relative lowering equals the solute's mole fraction, and the molar mass from it",
      steps: [
        "Raoult's law for the solvent: $p_1 = p_1^\\circ x_1 = p_1^\\circ (1 - x_2)$.",
        "So $\\Delta p_1 = p_1^\\circ - p_1 = p_1^\\circ x_2$, and $\\dfrac{p_1^\\circ - p_1}{p_1^\\circ} = x_2 = \\dfrac{n_2}{n_1 + n_2}$.",
        "In a dilute solution $n_2 \\ll n_1$, so $x_2 \\approx \\dfrac{n_2}{n_1}$.",
        "With $n_2 = w_2/M_2$ and $n_1 = w_1/M_1$: $\\dfrac{p_1^\\circ - p_1}{p_1^\\circ} = \\dfrac{w_2 M_1}{M_2 w_1}$.",
      ],
      result: "M_2 = \\dfrac{w_2\\,M_1\\,p_1^\\circ}{w_1\\,(p_1^\\circ - p_1)}",
    },
    {
      type: "predict",
      messages: ["The relative lowering of vapour pressure of a solution is 0.02."],
      question: {
        kind: "mcq",
        id: "relative-lowering.x2",
        question: "What is the mole fraction of the solute?",
        options: [
          { text: "0.02", correct: true, feedback: "Yes. Relative lowering equals $x_2$ directly." },
          { text: "0.98", feedback: "That's the solvent's mole fraction." },
          { text: "It depends on the solute", feedback: "Colligative: it depends only on the number of particles, so $x_2 = 0.02$ whatever the solute." },
        ],
      },
    },
    {
      type: "worked",
      problem: "The vapour pressure of pure water at 298 K is 23.8 mm Hg. Dissolving 18 g of a non-volatile, non-electrolyte solute in 180 g of water lowers it to 23.4 mm Hg. Find the molar mass of the solute.",
      steps: [
        "Relative lowering $= \\dfrac{23.8 - 23.4}{23.8}$ $= \\dfrac{0.4}{23.8}$ $= 0.0168$.",
        "Moles of water $= 180 / 18 = 10.0$ mol. In the dilute approximation, $\\dfrac{n_2}{n_1} = 0.0168$, so $n_2 = 0.168$ mol.",
        "$M_2 = \\dfrac{18}{0.168}$ $\\approx 107$ g mol⁻¹. (The formula $M_2 = \\dfrac{w_2 M_1 p_1^\\circ}{w_1 \\Delta p}$ gives $\\dfrac{18 \\times 18 \\times 23.8}{180 \\times 0.4}$ $= 107$.)",
      ],
      answer: "About 107 g mol⁻¹.",
    },
    {
      type: "trap",
      messages: ["A student says: \"Relative lowering of vapour pressure depends on temperature, because vapour pressure does.\""],
      question: {
        kind: "mcq",
        id: "relative-lowering.temp",
        question: "Is that right?",
        options: [
          {
            text: "No: $p_1^\\circ$ and $p_1$ both change with temperature, but their ratio equals $x_2$, which doesn't",
            correct: true,
            feedback: "Yes. The lowering itself changes with temperature, but the relative lowering stays equal to $x_2$.",
          },
          { text: "Yes: hotter means more vapour, so more lowering", feedback: "The absolute lowering grows, but divided by the larger $p^\\circ$ it gives the same ratio." },
          { text: "Yes: it doubles for every 10 K rise", feedback: "You may be thinking of reaction rates. Relative lowering equals $x_2$." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "relative-lowering.explain",
      prompt: "What is meant by relative lowering of vapour pressure? Show that it is a colligative property.",
      modelAnswer:
        "When a non-volatile solute is dissolved in a solvent, the vapour pressure falls from p₁° to p₁; the ratio (p₁° − p₁)/p₁° is the relative lowering of vapour pressure. By Raoult's law p₁ = p₁° x₁ = p₁°(1 − x₂), so (p₁° − p₁)/p₁° = x₂. The relative lowering therefore equals the mole fraction of the solute, which depends only on the number of solute particles relative to solvent particles and not on the nature of the solute. Hence it is a colligative property.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "relative-lowering.exam-define",
          question: "What are colligative properties?",
          modelAnswer: "Properties of dilute solutions that depend only on the number of solute particles relative to the solvent, not on the nature of the solute.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "relative-lowering.exam-ar",
          question:
            "**Assertion (A):** Equimolal aqueous solutions of glucose and urea show the same relative lowering of vapour pressure.\n**Reason (R):** Relative lowering of vapour pressure equals the mole fraction of the solute.",
          options: ar(0, [
            "Correct. Same moles of solute per kg of water gives the same $x_2$.",
            "R does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "relative-lowering.exam-p",
          question: "The vapour pressure of pure benzene is 640 mm Hg. Find the vapour pressure of a solution in which the mole fraction of a non-volatile solute is 0.050.",
          modelAnswer: "By Raoult's law, p = p° × x(benzene) = 640 × (1 − 0.050).\np = 640 × 0.950 = 608 mm Hg.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "relative-lowering.exam-m",
          question: "2.0 g of a non-volatile solute in 39 g of benzene ($M = 78$ g mol⁻¹) gives a relative lowering of vapour pressure of 0.020. The molar mass of the solute is about",
          options: [
            { text: "200 g mol⁻¹", correct: true, feedback: "Yes. $n_1 = 0.5$ mol, so $n_2 = 0.020 \\times 0.5 = 0.010$ mol; 2.0 / 0.010 = 200." },
            { text: "100 g mol⁻¹", feedback: "Check $n_2$: 0.020 × 0.5 mol = 0.010 mol." },
            { text: "78 g mol⁻¹", feedback: "That's benzene's molar mass." },
            { text: "400 g mol⁻¹", feedback: "Benzene: 39 / 78 = 0.5 mol, not 0.25 mol." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Colligative property", meaning: "A property of a dilute solution that depends only on the number of solute particles, not their nature." },
        { term: "Relative lowering of vapour pressure", meaning: "(p₁° − p₁)/p₁°: the lowering of the solvent's vapour pressure divided by the pure solvent's vapour pressure." },
      ],
      formulas: [
        { tex: "\\dfrac{p_1^\\circ - p_1}{p_1^\\circ} = x_2", note: "Raoult's law for a non-volatile solute." },
        { tex: "M_2 = \\dfrac{w_2 M_1 p_1^\\circ}{w_1 (p_1^\\circ - p_1)}", note: "Dilute solution (n₂ ≪ n₁)." },
      ],
      points: [
        "Four colligative properties: relative lowering of vapour pressure, ΔTb, ΔTf, osmotic pressure.",
        "Relative lowering doesn't depend on temperature or on the nature of the solute.",
      ],
      mistakes: ["Relative lowering is x₂ (solute), not x₁.", "Don't forget the dilute approximation when using n₂/n₁."],
      examTips: ["Write the derivation from p₁ = p₁°(1 − x₂); it's a common 2–3 mark question."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "relative-lowering.p-colligative-list",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What are colligative properties? Name the four colligative properties.",
      "modelAnswer": "Colligative properties are properties of dilute solutions that depend only on the number of solute particles, not on their nature.\nThey are relative lowering of vapour pressure and elevation of boiling point.\nThe other two are depression of freezing point and osmotic pressure."
    },
    {
      "id": "relative-lowering.p-ar-temp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Relative lowering of vapour pressure is a colligative property.\n**Reason (R):** The vapour pressure of a liquid increases with temperature.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: A is true because the relative lowering equals x₂."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R is unrelated to why it's colligative."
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
      "id": "relative-lowering.p-rlvp-calc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "9.0 g of glucose (M = 180 g mol⁻¹) is dissolved in 21.6 g of water. The vapour pressure of pure water at this temperature is 17.5 mm Hg. Find the vapour pressure of the solution.",
      "modelAnswer": "Moles of glucose = 0.050 and moles of water = 1.20, so x(water) = 1.20 ÷ 1.25 = 0.96.\nBy Raoult's law, p = 17.5 × 0.96 = 16.8 mm Hg."
    },
    {
      "id": "relative-lowering.p-case-mm",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "To find the molar mass of a new non-volatile compound, a student dissolves 2.0 g of it in 100 g of water at 303 K. The vapour pressure of pure water is 31.8 mm Hg, and that of the solution is 31.42 mm Hg.",
      "parts": [
        {
          "kind": "mcq",
          "id": "relative-lowering.p-case-mm-1",
          "question": "The relative lowering of vapour pressure is about",
          "options": [
            {
              "text": "0.988",
              "feedback": "That's p/p°, the solvent's mole fraction."
            },
            {
              "text": "0.012",
              "correct": true,
              "feedback": "0.38 ÷ 31.8."
            },
            {
              "text": "31.42",
              "feedback": "That's the vapour pressure of the solution."
            },
            {
              "text": "0.38",
              "feedback": "That's the lowering itself; divide by p°."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "relative-lowering.p-case-mm-2",
          "question": "The relative lowering is equal to",
          "options": [
            {
              "text": "the mole fraction of the solute",
              "correct": true,
              "feedback": "(p° − p)/p° = x₂."
            },
            {
              "text": "the mole fraction of the solvent",
              "feedback": "That's p/p°."
            },
            {
              "text": "the molality of the solute",
              "feedback": "It equals a mole fraction, not a molality."
            },
            {
              "text": "the molar mass of the solute",
              "feedback": "The molar mass is found from it."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "relative-lowering.p-case-mm-3",
          "question": "Taking $x_2 \\approx n_2/n_1$, the molar mass of the compound is about",
          "options": [
            {
              "text": "3.0 g mol⁻¹",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "300 g mol⁻¹",
              "feedback": "Recompute: 1144.8 ÷ 38 ≈ 30."
            },
            {
              "text": "18 g mol⁻¹",
              "feedback": "That's water."
            },
            {
              "text": "30 g mol⁻¹",
              "correct": true,
              "feedback": "M₂ = w₂ M₁ p°/(w₁ Δp) = 2.0 × 18 × 31.8/(100 × 0.38) ≈ 30."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "relative-lowering.p-case-mm-4",
          "question": "If the student had used 4.0 g of the compound instead, the lowering would",
          "options": [
            {
              "text": "become zero",
              "feedback": "The solution still has a lower vapour pressure."
            },
            {
              "text": "stay the same",
              "feedback": "It depends on the amount of solute."
            },
            {
              "text": "roughly double",
              "correct": true,
              "feedback": "Twice the moles of solute in the same water."
            },
            {
              "text": "halve",
              "feedback": "More solute lowers the vapour pressure more."
            }
          ]
        }
      ]
    },
    {
      "id": "relative-lowering.p-derive-rlvp",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Show that the relative lowering of vapour pressure equals the mole fraction of the solute, and derive an expression for the molar mass of the solute. Use it to find the molar mass of a solute, 6.0 g of which in 90 g of water lowers the vapour pressure from 23.76 to 23.48 mm Hg.",
      "modelAnswer": "By Raoult's law the vapour pressure of the solution is p₁ = p₁° x₁ = p₁°(1 − x₂), so (p₁° − p₁)/p₁° = x₂.\nFor a dilute solution x₂ ≈ n₂/n₁ = (w₂/M₂)/(w₁/M₁), so (p₁° − p₁)/p₁° = w₂M₁/(M₂w₁).\nRearranging gives M₂ = w₂ M₁ p₁°/(w₁ (p₁° − p₁)).\nHere Δp = 0.28 mm Hg, so M₂ = (6.0 × 18 × 23.76) ÷ (90 × 0.28).\nM₂ = 2566 ÷ 25.2 ≈ 102 g mol⁻¹."
    },
    {
      "id": "relative-lowering.p-rlvp-benzene",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "5.0 g of a non-volatile solute in 100 g of benzene ($\\ce{C6H6}$) lowers the vapour pressure from 12.6 kPa to 12.4 kPa. Find the molar mass of the solute, using the dilute-solution approximation.",
      "modelAnswer": "Relative lowering = (12.6 − 12.4) ÷ 12.6 = 0.0159, which ≈ n₂/n₁.\nMoles of benzene = 100 ÷ 78 = 1.28, so n₂ = 0.0159 × 1.28 = 0.0204 mol.\nM₂ = 5.0 ÷ 0.0204 ≈ 246 g mol⁻¹."
    },
  ],
  // practice-bank:end
};
