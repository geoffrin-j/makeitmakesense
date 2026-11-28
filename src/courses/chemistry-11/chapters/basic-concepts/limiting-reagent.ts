import type { Topic } from "../../schema";
import { ar } from "../shared";

export const limitingReagent: Topic = {
  id: "limiting-reagent",
  title: "Limiting reagent",
  summary: "Ten pav and six vadas make six vada pavs, no matter how much pav is left over. Reactions work the same way.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "A vada pav stall needs one pav and one vada per order. This evening they have 10 pav and 6 vadas.",
      ],
      question: {
        kind: "mcq",
        id: "limiting-reagent.vada",
        question: "How many vada pavs can they sell?",
        options: [
          { text: "6", correct: true, feedback: "Yes. Vadas run out first; 4 pav are left over." },
          { text: "10", feedback: "They'd need 10 vadas for that. Only 6 are there." },
          { text: "16", feedback: "Each order uses one of each. The smaller supply decides." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The vadas run out first, so they decide the sales: 6 orders, with 4 pav left over. The pav are 'in excess'.",
        "Reactions work exactly the same way. The catch: you must compare amounts in **moles**, using the ratio in the balanced equation, not in grams.",
      ],
    },
    {
      type: "name-it",
      term: "Limiting reagent",
      statement:
        "The **limiting reagent** is the reactant that is completely used up in a reaction. It decides how much product forms. The other reactants are left over and are said to be **in excess**.",
    },
    {
      type: "visual",
      visual: "limiting-reagent",
      caption: "Change the number of H₂ and O₂ molecules. Water forms until one of them runs out; the other is left over.",
    },
    {
      type: "predict",
      messages: ["$\\ce{2H2 + O2 -> 2H2O}$ with 3 mol $\\ce{H2}$ and 2 mol $\\ce{O2}$."],
      question: {
        kind: "mcq",
        id: "limiting-reagent.h2-o2",
        question: "Which is limiting?",
        options: [
          { text: "$\\ce{H2}$", correct: true, feedback: "Yes. 3 mol H₂ needs only 1.5 mol O₂. H₂ runs out; 0.5 mol O₂ is left. 3 mol water forms." },
          { text: "$\\ce{O2}$", feedback: "2 mol O₂ could react with 4 mol H₂, but there's only 3 mol H₂. H₂ runs out first." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You mix 10 g of $\\ce{H2}$ with 64 g of $\\ce{O2}$. There's much less hydrogen by mass."],
      question: {
        kind: "mcq",
        id: "limiting-reagent.by-mass",
        question: "Which is the limiting reagent?",
        options: [
          { text: "$\\ce{H2}$, because there's less of it by mass", feedback: "Compare moles against the equation, not grams. 10 g H₂ is 5 mol!" },
          {
            text: "$\\ce{O2}$",
            correct: true,
            feedback: "Yes. 5 mol H₂ needs 2.5 mol O₂, but 64 g O₂ is only 2 mol. O₂ runs out first.",
          },
        ],
      },
      after: ["Method: convert each to moles, divide by its coefficient. The smallest result is the limiting reagent."],
    },
    {
      type: "worked",
      problem: "3.0 g of hydrogen reacts with 29.0 g of oxygen: $\\ce{2H2 + O2 -> 2H2O}$. Find the limiting reagent, the mass of water formed, and the mass of reactant left over. (H = 1, O = 16)",
      steps: [
        "Moles: $\\ce{H2}$ = 3.0 ÷ 2 = 1.5 mol; $\\ce{O2}$ = 29.0 ÷ 32 = 0.906 mol.",
        "Divide by coefficients: $\\ce{H2}$ 1.5 ÷ 2 = 0.75; $\\ce{O2}$ 0.906 ÷ 1 = 0.906. Hydrogen gives the smaller number, so **$\\ce{H2}$ is limiting**.",
        "Water: 1.5 mol $\\ce{H2}$ gives 1.5 mol $\\ce{H2O}$ (ratio 2 : 2) = 1.5 × 18 = 27 g.",
        "Oxygen used = 1.5 ÷ 2 = 0.75 mol = 24 g, so 29.0 − 24 = 5.0 g of oxygen is left.",
      ],
      answer: "$\\ce{H2}$ is limiting; 27 g of water forms; 5.0 g of O₂ is left over. (Check: 3.0 + 24 = 27 g.)",
    },
    {
      type: "explain-it",
      id: "limiting-reagent.explain-method",
      prompt: "How do you identify the limiting reagent in a reaction?",
      modelAnswer:
        "Convert the given amounts of each reactant into moles. Using the balanced equation, work out how much of the other reactant each one would need (or divide each by its coefficient). The reactant that would run out first, the one present in less than the required amount, is the limiting reagent. It determines the amount of product formed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "limiting-reagent.exam-define",
          question: "What is a limiting reagent?",
          modelAnswer: "The reactant that is completely consumed in a reaction and therefore limits the amount of product formed.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "limiting-reagent.exam-ar-o2",
          question:
            "**Assertion (A):** In $\\ce{2H2 + O2 -> 2H2O}$, starting with 4 mol $\\ce{H2}$ and 1 mol $\\ce{O2}$, $\\ce{O2}$ is the limiting reagent.\n**Reason (R):** 4 mol of $\\ce{H2}$ would need 2 mol of $\\ce{O2}$ to react completely.",
          options: ar(0, [
            "Correct. Only 1 mol O₂ is available, so it runs out first.",
            "R explains A.",
            "R is true: ratio 2 : 1.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "limiting-reagent.exam-nh3",
          question: "28 g of $\\ce{N2}$ reacts with 9 g of $\\ce{H2}$: $\\ce{N2 + 3H2 -> 2NH3}$. Find the limiting reagent, the mass of ammonia formed and the mass of reactant left over.",
          modelAnswer:
            "N₂ = 28 ÷ 28 = 1 mol; H₂ = 9 ÷ 2 = 4.5 mol.\n1 mol N₂ needs 3 mol H₂; 4.5 mol is available, so N₂ is limiting.\nNH₃ = 2 mol = 34 g. H₂ left = 1.5 mol = 3 g.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "limiting-reagent.exam-water",
          question: "2.0 g of $\\ce{H2}$ and 32 g of $\\ce{O2}$ react. What mass of water forms?",
          options: [
            { text: "18 g", correct: true, feedback: "Yes. 1 mol H₂ (limiting) needs 0.5 mol O₂ and gives 1 mol H₂O." },
            { text: "34 g", feedback: "That's all the mass added together; 0.5 mol O₂ is left unreacted (16 g)." },
            { text: "36 g", feedback: "That needs 2 mol H₂. You have only 1 mol." },
            { text: "9 g", feedback: "1 mol H₂ gives 1 mol (18 g) water." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Limiting reagent", meaning: "The reactant completely consumed in a reaction; it limits the amount of product." },
        { term: "Excess reagent", meaning: "A reactant left over after the limiting reagent is used up." },
      ],
      points: [
        "Compare moles ÷ coefficient for each reactant; the smallest is limiting.",
        "Never decide by mass alone.",
        "Product amount is calculated from the limiting reagent only.",
        "Leftover = amount present − amount used.",
      ],
      mistakes: [
        "Don't assume the reactant with the smaller mass is limiting; compare moles against the equation's ratio.",
        "Don't forget to use the limiting reagent's moles for product amounts.",
      ],
      examTips: [
        "State the limiting reagent explicitly before calculating product mass.",
        "Questions often also ask for the leftover mass of the excess reagent.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "limiting-reagent.p-n2-h2",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "28 g of nitrogen reacts with 3 g of hydrogen: $\\ce{N2 + 3H2 -> 2NH3}$. Which is the limiting reagent, and what mass of ammonia forms? (N = 14, H = 1)",
      "modelAnswer": "There is 1 mol of nitrogen and 1.5 mol of hydrogen; 1 mol of nitrogen would need 3 mol of hydrogen, so hydrogen is the limiting reagent.\nThe 1.5 mol of hydrogen forms 1 mol of ammonia, which is 17 g."
    },
    {
      "id": "limiting-reagent.p-zn-hcl",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) What is a limiting reagent? (b) 6.54 g of zinc reacts with 3.65 g of HCl: $\\ce{Zn + 2HCl -> ZnCl2 + H2}$. Find the limiting reagent, the mass of hydrogen formed and the mass of the reactant left over. (Zn = 65.4, H = 1, Cl = 35.5)",
      "modelAnswer": "(a) The limiting reagent is the reactant that is used up first, so it decides how much product forms.\n(b) There is $6.54/65.4 = 0.1$ mol of zinc and $3.65/36.5 = 0.1$ mol of HCl.\nZinc needs twice as many moles of HCl, so 0.1 mol of HCl reacts with only 0.05 mol of zinc: HCl is the limiting reagent.\nThe hydrogen formed is half the moles of HCl, 0.05 mol, which is 0.1 g.\nThe zinc left over is $0.1 - 0.05 = 0.05$ mol, which is about 3.27 g."
    },
    {
      "id": "limiting-reagent.p-ar-larger-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The reactant present in larger mass is always the excess reagent.\n**Reason (R):** The limiting reagent decides the amount of product formed.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: what matters is moles in the reaction's ratio, not mass."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "limiting-reagent.p-case-water",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Hydrogen burns in oxygen: $\\ce{2H2 + O2 -> 2H2O}$. In an experiment, 4 g of hydrogen is mixed with 40 g of oxygen and ignited. (H = 1, O = 16)",
      "parts": [
        {
          "kind": "mcq",
          "id": "limiting-reagent.p-case-water-1",
          "question": "The limiting reagent is",
          "options": [
            {
              "text": "neither",
              "feedback": "They aren't in the exact ratio."
            },
            {
              "text": "oxygen",
              "feedback": "There's more than enough oxygen."
            },
            {
              "text": "both",
              "feedback": "Only one runs out first."
            },
            {
              "text": "hydrogen",
              "correct": true,
              "feedback": "2 mol of H₂ need only 1 mol of O₂, and 1.25 mol is present."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "limiting-reagent.p-case-water-2",
          "question": "The mass of water formed is",
          "options": [
            {
              "text": "44 g",
              "feedback": "Some oxygen is left over."
            },
            {
              "text": "40 g",
              "feedback": "Use the limiting reagent."
            },
            {
              "text": "36 g",
              "correct": true,
              "feedback": "2 mol of water."
            },
            {
              "text": "18 g",
              "feedback": "2 mol of H₂ gives 2 mol of water."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "limiting-reagent.p-case-water-3",
          "question": "The mass of oxygen left over is",
          "options": [
            {
              "text": "8 g",
              "correct": true,
              "feedback": "1.25 − 1 = 0.25 mol."
            },
            {
              "text": "4 g",
              "feedback": "0.25 × 32 = 8 g."
            },
            {
              "text": "32 g",
              "feedback": "32 g is used; 8 g is left."
            },
            {
              "text": "0",
              "feedback": "Hydrogen runs out first."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "limiting-reagent.p-case-water-4",
          "question": "The total mass after the reaction is",
          "options": [
            {
              "text": "36 g",
              "feedback": "Include the leftover oxygen."
            },
            {
              "text": "48 g",
              "feedback": "No mass is created."
            },
            {
              "text": "44 g",
              "correct": true,
              "feedback": "36 g of water + 8 g of oxygen: mass is conserved."
            },
            {
              "text": "40 g",
              "feedback": "Mass is conserved: 4 + 40."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
