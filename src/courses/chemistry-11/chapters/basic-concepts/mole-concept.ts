import type { Topic } from "../../schema";
import { ar } from "../shared";

export const moleConcept: Topic = {
  id: "mole-concept",
  title: "The mole and molar mass",
  summary: "One sip of water holds more molecules than there are grains of sand on every beach. Chemists count them in moles.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Shopkeepers count eggs in dozens and paper in reams. Chemists need a counting unit for atoms and molecules, which are unimaginably small.",
        "18 g of water (one big sip) is exactly one such unit of water molecules.",
      ],
      question: {
        kind: "mcq",
        id: "mole-concept.sip",
        question: "Roughly how many molecules is that?",
        options: [
          { text: "About 6 × 10²³", correct: true, feedback: "Yes. 602 thousand billion billion molecules in one sip." },
          { text: "About 6 million", feedback: "Far too few. Molecules are so small that a sip holds about 6 × 10²³." },
          { text: "About 18", feedback: "18 is the mass in grams. The number of molecules is about 6 × 10²³." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why such an odd number? It was chosen as the number of atoms in exactly 12 g of carbon-12. That choice makes the mass of one mole in grams equal to the atomic mass in u.",
        "So one mole of carbon atoms is 12 g, one mole of oxygen atoms is 16 g, and one mole of sodium atoms is 23 g. Same count of atoms each time, different masses, because the atoms weigh different amounts.",
      ],
    },
    {
      type: "name-it",
      term: "Mole",
      statement:
        "The mole is the SI unit of amount of substance. One mole contains exactly $6.02214076 \\times 10^{23}$ elementary entities (atoms, molecules, ions or formula units). This number is the **Avogadro constant**, $N_A$.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "mole-concept.mg-mass",
        question: "One mole of carbon atoms weighs 12 g. Magnesium's atomic mass is 24 u. What does one mole of magnesium atoms weigh?",
        options: [
          { text: "24 g", correct: true, feedback: "Yes. Each Mg atom is twice as heavy as a C atom, and a mole has the same number of each, so 24 g." },
          { text: "12 g", feedback: "A mole always has the same number of atoms, but Mg atoms are twice as heavy as C atoms. So it's 24 g." },
          { text: "6.022 × 10²³ g", feedback: "That's the number of atoms in a mole, not its mass. The mass in grams equals the atomic mass: 24 g." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **molar mass** is the mass of one mole of a substance in grams. Conveniently, it's numerically equal to the atomic, molecular or formula mass in u.",
        "Water: 18.02 u per molecule, so 18.02 g mol⁻¹. NaCl: 58.5 g mol⁻¹. $\\ce{CO2}$: 44 g mol⁻¹.",
      ],
    },
    {
      type: "predict",
      messages: ["Moles = mass ÷ molar mass."],
      question: {
        kind: "mcq",
        id: "mole-concept.co2",
        question: "How many moles are in 88 g of $\\ce{CO2}$ (molar mass 44 g mol⁻¹)?",
        options: [
          { text: "2 mol", correct: true, feedback: "Yes. 88 ÷ 44 = 2 mol, or 2 × 6.022 × 10²³ molecules." },
          { text: "0.5 mol", feedback: "That's 44 ÷ 88. Divide the mass by the molar mass." },
          { text: "88 mol", feedback: "88 is the mass in grams. Divide by 44 g mol⁻¹." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Three quantities link together: **mass**, **moles** and **number of particles**. Mass ÷ molar mass gives moles; moles × $N_A$ gives particles.",
        "Moles are the bridge. Never jump straight from grams to particles: go through moles every time.",
      ],
    },
    {
      type: "visual",
      visual: "mole-bridge",
      caption: "Pick a substance and change the mass. Grams become moles by dividing by the molar mass; moles become particles by multiplying by the Avogadro constant.",
    },
    {
      type: "trap",
      messages: ["Careful with what you're counting: molecules or atoms."],
      question: {
        kind: "mcq",
        id: "mole-concept.atoms",
        question: "How many oxygen **atoms** are in 0.5 mol of $\\ce{O2}$?",
        options: [
          { text: "3.011 × 10²³", feedback: "That's the number of O₂ **molecules**. Each molecule has 2 atoms." },
          { text: "6.022 × 10²³", correct: true, feedback: "Yes. 0.5 mol molecules × 2 atoms each = 1 mol of atoms." },
          { text: "1.204 × 10²⁴", feedback: "That would be 1 mol of O₂. You have 0.5 mol." },
        ],
      },
    },
    {
      type: "worked",
      problem: "For 9.0 g of water ($\\ce{H2O}$, molar mass 18 g mol⁻¹), find (a) the number of molecules, (b) the total number of atoms, and (c) the mass of one water molecule.",
      steps: [
        "Moles first: n = 9.0 ÷ 18 = 0.50 mol.",
        "(a) Molecules = 0.50 × 6.022 × 10²³ = 3.011 × 10²³.",
        "(b) Each molecule has 3 atoms (2 H + 1 O): 3 × 3.011 × 10²³ = 9.033 × 10²³ atoms.",
        "(c) One mole (6.022 × 10²³ molecules) weighs 18 g, so one molecule weighs 18 ÷ (6.022 × 10²³) = 2.99 × 10⁻²³ g.",
      ],
      answer: "(a) 3.011 × 10²³ molecules; (b) 9.033 × 10²³ atoms; (c) 2.99 × 10⁻²³ g per molecule.",
    },
    {
      type: "worked",
      problem: "What mass of glucose ($\\ce{C6H12O6}$, molar mass 180 g mol⁻¹) contains 1.2044 × 10²⁴ carbon atoms?",
      steps: [
        "Moles of carbon atoms = 1.2044 × 10²⁴ ÷ 6.022 × 10²³ = 2.0 mol.",
        "Each glucose molecule has 6 carbon atoms, so moles of glucose = 2.0 ÷ 6 = 0.333 mol.",
        "Mass = moles × molar mass = 0.333 × 180 = 60 g.",
      ],
      answer: "60 g of glucose.",
    },
    {
      type: "explain-it",
      id: "mole-concept.explain-molar-mass",
      prompt: "Explain how the molar mass of a substance relates to its molecular mass, using water as an example.",
      modelAnswer:
        "The molar mass in grams per mole is numerically equal to the molecular mass in atomic mass units. One water molecule has a mass of 18.02 u, so one mole of water (6.022 × 10²³ molecules) has a mass of 18.02 g; its molar mass is 18.02 g mol⁻¹.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "mole-concept.exam-define",
          question: "Define one mole.",
          modelAnswer: "The amount of substance that contains exactly 6.02214076 × 10²³ elementary entities (atoms, molecules, ions etc.).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "mole-concept.exam-ar-same",
          question:
            "**Assertion (A):** One mole of $\\ce{H2O}$ and one mole of $\\ce{CO2}$ contain the same number of molecules.\n**Reason (R):** One mole of any substance contains $6.022 \\times 10^{23}$ elementary entities.",
          options: ar(0, [
            "Correct. A mole is a fixed number, whatever the substance.",
            "R explains A.",
            "R is true.",
            "A is true, even though their masses differ (18 g vs 44 g).",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "mole-concept.exam-water",
          question: "How many water molecules are present in 3.6 g of water? (molar mass 18 g mol⁻¹)",
          modelAnswer: "Moles = 3.6 ÷ 18 = 0.2 mol.\nMolecules = 0.2 × 6.022 × 10²³ = 1.204 × 10²³.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "mole-concept.exam-most-atoms",
          question: "Which contains the largest number of atoms: 1 g of $\\ce{H2}$, 1 g of He, 1 g of $\\ce{O2}$, or 1 g of C?",
          options: [
            { text: "1 g of $\\ce{H2}$", correct: true, feedback: "Yes. 0.5 mol of H₂ molecules = 1 mol of H atoms." },
            { text: "1 g of He", feedback: "He: 1 ÷ 4 = 0.25 mol of atoms. H₂ gives 1 mol of atoms." },
            { text: "1 g of $\\ce{O2}$", feedback: "O₂: (1 ÷ 32) × 2 = 0.0625 mol of atoms." },
            { text: "1 g of C", feedback: "C: 1 ÷ 12 = 0.083 mol of atoms." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Mole", meaning: "Amount of substance containing exactly 6.02214076 × 10²³ elementary entities." },
        { term: "Avogadro constant ($N_A$)", meaning: "6.022 × 10²³ mol⁻¹." },
        { term: "Molar mass", meaning: "Mass of one mole of a substance, in g mol⁻¹; numerically equal to its atomic/molecular/formula mass in u." },
      ],
      formulas: [
        { tex: "n = \\dfrac{m}{M}", note: "Moles = mass ÷ molar mass.", units: "$n$: mol; $M$: g mol⁻¹" },
        { tex: "N = n \\times N_A", note: "Number of particles.", units: "$N_A = 6.022 \\times 10^{23}$ mol⁻¹" },
      ],
      points: [
        "H₂O 18 g mol⁻¹; CO₂ 44; NaCl 58.5; CH₄ 16; glucose 180.",
        "1 mol of O₂ contains 2 mol of O atoms.",
        "Equal moles of any substances contain equal numbers of particles.",
      ],
      mistakes: [
        "Don't confuse number of molecules with number of atoms (1 mol O₂ has $2N_A$ atoms).",
        "Don't use molar mass in kg mol⁻¹ with mass in g.",
      ],
      examTips: [
        "State clearly whether you're counting molecules or atoms.",
        "Write units at every step: g → mol → number of particles.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "mole-concept.p-moles-co2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many moles are there in 22 g of $\\ce{CO2}$? (C = 12, O = 16)",
      "options": [
        {
          "text": "0.25 mol",
          "feedback": "22 ÷ 44 = 0.5."
        },
        {
          "text": "2 mol",
          "feedback": "That's 44 ÷ 22; divide the mass by the molar mass."
        },
        {
          "text": "1 mol",
          "feedback": "1 mol of CO₂ has a mass of 44 g."
        },
        {
          "text": "0.5 mol",
          "correct": true,
          "feedback": "Molar mass 44 g mol⁻¹, and 22 ÷ 44 = 0.5."
        }
      ]
    },
    {
      "id": "mole-concept.p-h2so4",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Find the molar mass of sulphuric acid, $\\ce{H2SO4}$, and the number of moles in 49 g of it. (H = 1, S = 32, O = 16)",
      "modelAnswer": "The molar mass of sulphuric acid is $2 \\times 1 + 32 + 4 \\times 16 = 98$ g mol⁻¹.\nSo 49 g of it contains $49/98 = 0.5$ mol."
    },
    {
      "id": "mole-concept.p-case-mole",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The mole is the SI unit of amount of substance. One mole contains $6.022 \\times 10^{23}$ particles (Avogadro's number), and the mass of one mole in grams is the molar mass. Take H = 1, N = 14, O = 16.",
      "parts": [
        {
          "kind": "mcq",
          "id": "mole-concept.p-case-mole-1",
          "question": "The number of molecules in 1 mol of water is",
          "options": [
            {
              "text": "$6.022 \\times 10^{22}$",
              "feedback": "Check the power of ten."
            },
            {
              "text": "$18$",
              "feedback": "18 g is the molar mass."
            },
            {
              "text": "$6.022 \\times 10^{23}$",
              "correct": true,
              "feedback": "One mole of anything has Avogadro's number of particles."
            },
            {
              "text": "$3 \\times 6.022 \\times 10^{23}$",
              "feedback": "That's the number of atoms."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mole-concept.p-case-mole-2",
          "question": "The mass of 0.5 mol of $\\ce{O2}$ is",
          "options": [
            {
              "text": "8 g",
              "feedback": "O₂ has a molar mass of 32, not 16."
            },
            {
              "text": "32 g",
              "feedback": "That's 1 mol."
            },
            {
              "text": "16 g",
              "correct": true,
              "feedback": "0.5 × 32."
            },
            {
              "text": "64 g",
              "feedback": "0.5 × 32 = 16."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mole-concept.p-case-mole-3",
          "question": "The number of moles of atoms in 1 mol of $\\ce{NH3}$ is",
          "options": [
            {
              "text": "17 mol",
              "feedback": "17 is the molar mass in g."
            },
            {
              "text": "3 mol",
              "feedback": "Include the nitrogen atom."
            },
            {
              "text": "1 mol",
              "feedback": "Count the atoms in each molecule."
            },
            {
              "text": "4 mol",
              "correct": true,
              "feedback": "1 N + 3 H in each molecule."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mole-concept.p-case-mole-4",
          "question": "The number of molecules in 9 g of water is",
          "options": [
            {
              "text": "$6.022 \\times 10^{23}$",
              "feedback": "That's 18 g."
            },
            {
              "text": "$3.011 \\times 10^{23}$",
              "correct": true,
              "feedback": "9 g is 0.5 mol."
            },
            {
              "text": "$1.5 \\times 10^{23}$",
              "feedback": "0.5 × 6.022 × 10²³ = 3.011 × 10²³."
            },
            {
              "text": "$9 \\times 6.022 \\times 10^{23}$",
              "feedback": "Convert grams to moles first."
            }
          ]
        }
      ]
    },
    {
      "id": "mole-concept.p-ar-same-number",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** One mole of oxygen and one mole of nitrogen contain the same number of molecules.\n**Reason (R):** The molar mass of oxygen is greater than that of nitrogen.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but molar mass doesn't explain why the number of molecules is the same."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true; A holds because one mole of anything has Avogadro's number of particles."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: 32 > 28."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "mole-concept.p-mole-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Define mole, Avogadro's number and molar mass. (b) How many atoms are there in 4.6 g of sodium? (c) What is the mass of $3.011 \\times 10^{23}$ molecules of $\\ce{CO2}$? (d) How many moles of a gas occupy 11.35 L at STP (22.7 L mol⁻¹)? (Na = 23, C = 12, O = 16)",
      "modelAnswer": "(a) A mole is the amount of a substance that contains as many particles as there are atoms in exactly 12 g of carbon-12.\nThat number, $6.022 \\times 10^{23}$, is Avogadro's number, and the molar mass is the mass of one mole in grams.\n(b) 4.6 g of sodium is $4.6/23 = 0.2$ mol, so it contains $0.2 \\times 6.022 \\times 10^{23} \\approx 1.2 \\times 10^{23}$ atoms.\n(c) $3.011 \\times 10^{23}$ molecules is 0.5 mol, so the mass of carbon dioxide is $0.5 \\times 44 = 22$ g.\n(d) At STP, 11.35 L of a gas is $11.35/22.7 = 0.5$ mol."
    },
    {
      "id": "mole-concept.p-most-atoms",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which of these contains the largest number of atoms? (H = 1, He = 4, C = 12, O = 16)",
      "options": [
        {
          "text": "1 g of $\\ce{CH4}$",
          "feedback": "1/16 mol × 5 atoms ≈ 0.31 mol of atoms."
        },
        {
          "text": "1 g of $\\ce{H2}$",
          "correct": true,
          "feedback": "1 g of H₂ is 0.5 mol of molecules, so 1 mol of atoms."
        },
        {
          "text": "1 g of $\\ce{O2}$",
          "feedback": "Only 0.0625 mol of atoms."
        },
        {
          "text": "1 g of $\\ce{He}$",
          "feedback": "Only 0.25 mol of atoms."
        }
      ]
    },
  ],
  // practice-bank:end
};
