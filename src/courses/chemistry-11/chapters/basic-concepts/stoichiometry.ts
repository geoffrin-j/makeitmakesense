import type { Topic } from "../../schema";
import { ar } from "../shared";

export const stoichiometry: Topic = {
  id: "stoichiometry",
  title: "Stoichiometry: calculating from equations",
  summary: "Burn 16 g of LPG's cousin, methane, and exactly 44 g of CO₂ comes out. The balanced equation tells you how.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Natural gas in city pipelines is mostly methane. Burning it: $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$.",
      ],
      question: {
        kind: "mcq",
        id: "stoichiometry.coefficients",
        question: "What do the numbers in front (1, 2, 1, 2) tell you?",
        options: [
          {
            text: "The ratio of moles (or molecules) that react and form",
            correct: true,
            feedback: "Yes. 1 mol $\\ce{CH4}$ reacts with 2 mol $\\ce{O2}$ to give 1 mol $\\ce{CO2}$ and 2 mol $\\ce{H2O}$.",
          },
          { text: "The ratio of masses", feedback: "Coefficients are numbers of particles, not grams. Masses come from multiplying by molar masses." },
          { text: "The number of atoms in each molecule", feedback: "That's what the subscripts show. Coefficients count whole molecules." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Stoichiometry",
      statement:
        "Stoichiometry is the calculation of the masses (and sometimes volumes) of reactants and products from a balanced chemical equation. The coefficients give the **mole ratios** in which substances react and form.",
    },
    {
      type: "chat",
      messages: [
        "First, balance the equation: the same number of each kind of atom on both sides, because atoms are neither created nor destroyed.",
        "Then the masses check out: 16 g $\\ce{CH4}$ + 64 g $\\ce{O2}$ = 44 g $\\ce{CO2}$ + 36 g $\\ce{H2O}$. Total 80 g on each side.",
      ],
    },
    {
      type: "predict",
      messages: ["You burn 32 g of methane (2 mol)."],
      question: {
        kind: "mcq",
        id: "stoichiometry.co2-mass",
        question: "What mass of $\\ce{CO2}$ forms?",
        options: [
          { text: "88 g", correct: true, feedback: "Yes. 2 mol CH₄ → 2 mol CO₂ = 2 × 44 g." },
          { text: "44 g", feedback: "That's from 1 mol of methane. You have 2 mol." },
          { text: "32 g", feedback: "Mass isn't carried over unchanged. Convert to moles, use the 1 : 1 ratio, then convert to CO₂'s mass." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For gases there's a fourth way to read an equation: by **volume**. At STP (273.15 K and 1 bar), one mole of any gas occupies about **22.7 L**.",
        "So $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$ also says: 22.7 L of methane needs 45.4 L of oxygen. That follows from Avogadro's law: equal volumes, equal numbers of molecules.",
      ],
    },
    {
      type: "trap",
      messages: ["$\\ce{2H2 + O2 -> 2H2O}$. You have 4 g of hydrogen."],
      question: {
        kind: "mcq",
        id: "stoichiometry.oxygen",
        question: "How many grams of oxygen does it need?",
        options: [
          { text: "2 g", feedback: "That treats the coefficients (2 : 1) as a mass ratio. They're mole ratios." },
          { text: "32 g", correct: true, feedback: "Yes. 4 g H₂ = 2 mol → needs 1 mol O₂ = 32 g." },
          { text: "16 g", feedback: "Oxygen is O₂ (32 g mol⁻¹), not O atoms." },
        ],
      },
      after: ["The route is always the same: **grams → moles → mole ratio → moles → grams**."],
    },
    {
      type: "worked",
      problem: "Limestone decomposes on strong heating: $\\ce{CaCO3 -> CaO + CO2}$. What mass of quicklime ($\\ce{CaO}$) and what volume of $\\ce{CO2}$ at STP are formed from 50 g of $\\ce{CaCO3}$? (Ca = 40, C = 12, O = 16)",
      steps: [
        "Molar masses: $\\ce{CaCO3}$ = 40 + 12 + 48 = 100 g mol⁻¹; $\\ce{CaO}$ = 56 g mol⁻¹.",
        "Moles of $\\ce{CaCO3}$ = 50 ÷ 100 = 0.50 mol.",
        "Mole ratio from the equation is 1 : 1 : 1, so 0.50 mol $\\ce{CaO}$ and 0.50 mol $\\ce{CO2}$ form.",
        "Mass of $\\ce{CaO}$ = 0.50 × 56 = 28 g. Volume of $\\ce{CO2}$ = 0.50 × 22.7 = 11.35 L.",
      ],
      answer: "28 g of CaO and about 11.4 L of CO₂ at STP. (Check: 28 g + 22 g of CO₂ = 50 g, so mass is conserved.)",
    },
    {
      type: "explain-it",
      id: "stoichiometry.explain-steps",
      prompt: "Describe the steps to find the mass of a product formed from a known mass of reactant.",
      modelAnswer:
        "Write and balance the chemical equation. Convert the reactant's mass to moles by dividing by its molar mass. Use the coefficients to find the moles of product from the mole ratio. Convert the moles of product to mass by multiplying by its molar mass.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "stoichiometry.exam-info",
          question: "What information does a balanced chemical equation give about the amounts of substances?",
          modelAnswer: "The ratio of moles (and molecules) of reactants and products; from this, their masses (and gas volumes) can be calculated.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "stoichiometry.exam-ar-balance",
          question:
            "**Assertion (A):** A chemical equation must be balanced before using it in calculations.\n**Reason (R):** Atoms are neither created nor destroyed in a chemical reaction.",
          options: ar(0, [
            "Correct. Balancing reflects conservation of atoms (mass).",
            "R is the reason for A.",
            "R is true: the law of conservation of mass.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "stoichiometry.exam-cao",
          question: "Calculate the mass of quicklime (CaO) obtained by heating 50 g of $\\ce{CaCO3}$. (Ca = 40, C = 12, O = 16)",
          modelAnswer: "$\\ce{CaCO3 -> CaO + CO2}$. 100 g CaCO₃ gives 56 g CaO.\n50 g CaCO₃ = 0.5 mol → 0.5 mol CaO = 0.5 × 56 = 28 g.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "stoichiometry.exam-ethane",
          question: "$\\ce{2C2H6 + 7O2 -> 4CO2 + 6H2O}$. Burning 0.5 mol of ethane gives what mass of $\\ce{CO2}$?",
          options: [
            { text: "44 g", correct: true, feedback: "Yes. 2 mol C₂H₆ → 4 mol CO₂, so 0.5 → 1 mol = 44 g." },
            { text: "88 g", feedback: "Check the ratio: 2 : 4 is 1 : 2. So 0.5 mol gives 1 mol CO₂." },
            { text: "22 g", feedback: "Each ethane gives 2 CO₂, not ½." },
            { text: "176 g", feedback: "That's 4 mol of CO₂, from 2 mol of ethane. You have 0.5 mol." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Stoichiometry", meaning: "Calculation of masses (and volumes) of reactants and products using a balanced equation." },
        { term: "Stoichiometric coefficients", meaning: "The numbers before formulas in a balanced equation; they give mole ratios." },
      ],
      points: [
        "Route: grams → moles → mole ratio → moles → grams.",
        "CH₄ + 2O₂ → CO₂ + 2H₂O: 16 g + 64 g → 44 g + 36 g.",
        "Coefficients are mole ratios, not mass ratios.",
        "Balance by atoms of each element; never change subscripts.",
      ],
      mistakes: [
        "Don't use an unbalanced equation.",
        "Don't use mass ratios where mole ratios are needed.",
        "Don't forget 22.7 L mol⁻¹ (STP, 1 bar) vs 22.4 L (0 °C, 1 atm): use the value given.",
      ],
      examTips: [
        "Always write the balanced equation first; it carries marks.",
        "Label every quantity with units and substance (e.g. '2 mol CO₂').",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "stoichiometry.p-ch4-burn",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Methane burns as $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$. For 16 g of methane, find (a) the moles of methane, (b) the mass of oxygen needed, (c) the mass of carbon dioxide formed, (d) the mass of water formed, (e) the volume of carbon dioxide at STP (22.7 L mol⁻¹). (C = 12, H = 1, O = 16)",
      "modelAnswer": "(a) The molar mass of methane is 16 g mol⁻¹, so 16 g is 1 mol.\n(b) One mole of methane needs 2 mol of oxygen, which is $2 \\times 32 = 64$ g.\n(c) It forms 1 mol of carbon dioxide, which is 44 g.\n(d) It forms 2 mol of water, which is $2 \\times 18 = 36$ g.\n(e) One mole of carbon dioxide at STP occupies 22.7 L, so 22.7 L of it is formed."
    },
    {
      "id": "stoichiometry.p-caco3",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Limestone decomposes on heating: $\\ce{CaCO3 -> CaO + CO2}$. For 50 g of $\\ce{CaCO3}$, find the mass of quicklime formed and the volume of carbon dioxide at STP (22.7 L mol⁻¹). (Ca = 40, C = 12, O = 16)",
      "modelAnswer": "The molar mass of calcium carbonate is 100 g mol⁻¹, so 50 g is 0.5 mol.\nEach mole gives one mole of CaO (56 g mol⁻¹), so the mass of quicklime is $0.5 \\times 56 = 28$ g.\nIt also gives 0.5 mol of carbon dioxide, which occupies $0.5 \\times 22.7 \\approx 11.4$ L at STP."
    },
    {
      "id": "stoichiometry.p-kclo3",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "How much oxygen is produced when 24.5 g of potassium chlorate is heated: $\\ce{2KClO3 -> 2KCl + 3O2}$? (K = 39, Cl = 35.5, O = 16)",
      "modelAnswer": "The molar mass of $\\ce{KClO3}$ is 122.5 g mol⁻¹, so 24.5 g is 0.2 mol.\nEvery 2 mol gives 3 mol of oxygen, so 0.2 mol gives 0.3 mol of oxygen, which is $0.3 \\times 32 = 9.6$ g."
    },
    {
      "id": "stoichiometry.p-iron-ore",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Iron is extracted by $\\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$. For 1.6 kg of $\\ce{Fe2O3}$, find (a) the mass of iron formed, (b) the mass of CO needed, (c) the volume of $\\ce{CO2}$ at STP (22.7 L mol⁻¹). (d) If only 600 g of CO is available, how much iron forms? (Fe = 56, C = 12, O = 16)",
      "modelAnswer": "(a) The molar mass of $\\ce{Fe2O3}$ is 160 g mol⁻¹, so 1.6 kg is 10 mol, which gives 20 mol of iron, i.e. 1120 g.\n(b) It needs 30 mol of CO, which is $30 \\times 28 = 840$ g.\n(c) It forms 30 mol of carbon dioxide, which occupies $30 \\times 22.7 = 681$ L at STP.\n(d) 600 g of CO is about 21.4 mol, less than the 30 mol needed, so CO is now the limiting reagent.\nIron formed is two-thirds of the moles of CO, about 14.3 mol, which is $14.3 \\times 56 \\approx 800$ g."
    },
  ],
  // practice-bank:end
};
