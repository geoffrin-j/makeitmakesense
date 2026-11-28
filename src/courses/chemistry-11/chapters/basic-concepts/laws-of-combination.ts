import type { Topic } from "../../schema";
import { ar } from "../shared";

export const lawsOfCombination: Topic = {
  id: "laws-of-combination",
  title: "Laws of chemical combination",
  summary: "Burnt magnesium weighs more than the ribbon you started with. Mass wasn't created: here's where it came from.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Burn a magnesium ribbon in a school lab and it flares brilliant white, leaving white ash (magnesium oxide).",
        "Weigh it: the ash is **heavier** than the ribbon was.",
      ],
      question: {
        kind: "mcq",
        id: "laws-of-combination.mg",
        question: "Where did the extra mass come from?",
        options: [
          { text: "Burning creates new matter", feedback: "Matter can't be created in a chemical reaction. The extra mass came from somewhere." },
          {
            text: "Oxygen from the air combined with the magnesium",
            correct: true,
            feedback: "Yes. Mass of magnesium + mass of oxygen used = mass of magnesium oxide.",
          },
          { text: "The ash absorbed water", feedback: "It's oxygen, not water. Burning combines Mg with O₂ from the air." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "Five laws describe how elements combine.",
      term: "Laws of chemical combination",
      statement:
        "**Conservation of mass** (Lavoisier): matter is neither created nor destroyed. **Definite proportions** (Proust): a compound always contains the same elements in the same proportion by mass. **Multiple proportions** (Dalton): when two elements form more than one compound, the masses of one that combine with a fixed mass of the other are in a simple whole-number ratio. **Gaseous volumes** (Gay-Lussac): gases combine or are produced in simple whole-number ratios by volume (same T, p). **Avogadro's law:** equal volumes of all gases at the same T and p contain equal numbers of molecules.",
    },
    {
      type: "predict",
      messages: [
        "Carbon forms CO and $\\ce{CO2}$. With 12 g of carbon, CO contains 16 g of oxygen and $\\ce{CO2}$ contains 32 g.",
      ],
      question: {
        kind: "mcq",
        id: "laws-of-combination.multiple",
        question: "The ratio of oxygen masses is:",
        options: [
          { text: "1 : 2", correct: true, feedback: "Yes. A simple whole-number ratio: the law of multiple proportions." },
          { text: "1 : 1", feedback: "16 g and 32 g are not equal. Their ratio is 1 : 2." },
          { text: "3 : 4", feedback: "Compare the oxygen masses for the same 12 g of carbon: 16 : 32." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Definite proportions means copper carbonate has the same percentage of Cu, C and O whether it's dug from the ground or made in a lab.",
        "Gay-Lussac: 100 mL of hydrogen combines with 50 mL of oxygen to give 100 mL of water vapour: a 2 : 1 : 2 ratio.",
      ],
    },
    {
      type: "trap",
      messages: ["In that reaction, 100 mL + 50 mL of gas went in."],
      question: {
        kind: "mcq",
        id: "laws-of-combination.volumes",
        question: "Should the product be 150 mL, since volume is conserved?",
        options: [
          { text: "Yes, volumes always add up", feedback: "Mass is conserved; volume is not. The product is only 100 mL of water vapour." },
          {
            text: "No: mass is conserved, but volumes need not add up",
            correct: true,
            feedback: "Yes. Avogadro explained it: 2 molecules of H₂ and 1 of O₂ give just 2 molecules of water, so fewer molecules, smaller volume.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Avogadro explained Gay-Lussac's ratios in 1811: equal volumes of gases at the same temperature and pressure contain **equal numbers of molecules**. So 2 volumes of hydrogen + 1 volume of oxygen → 2 volumes of steam means 2 molecules + 1 molecule → 2 molecules.",
        "That only works if oxygen exists as $\\ce{O2}$ molecules that split between two water molecules. Dalton's indivisible single atoms couldn't explain it, which is why Avogadro's idea of molecules mattered.",
      ],
    },
    {
      type: "worked",
      problem: "Nitrogen forms two oxides. Oxide A contains 63.6% nitrogen by mass and oxide B contains 46.7% nitrogen. Show that these figures follow the law of multiple proportions.",
      steps: [
        "Take 100 g of each. Oxide A: 63.6 g N and 100 − 63.6 = 36.4 g O. Oxide B: 46.7 g N and 53.3 g O.",
        "Fix the mass of one element, say 1 g of nitrogen. In A, oxygen per gram of N = 36.4 ÷ 63.6 = 0.572 g.",
        "In B, oxygen per gram of N = 53.3 ÷ 46.7 = 1.141 g.",
        "Ratio of oxygen masses = 1.141 : 0.572 = 1.99 : 1, which is 2 : 1, a simple whole-number ratio.",
      ],
      answer: "The masses of oxygen combining with a fixed mass of nitrogen are in the ratio 2 : 1, so the law of multiple proportions holds. (A is $\\ce{N2O}$ and B is $\\ce{NO}$.)",
    },
    {
      type: "explain-it",
      id: "laws-of-combination.explain-definite",
      prompt: "State the law of definite proportions and explain it using water as an example.",
      modelAnswer:
        "A given compound always contains exactly the same elements in the same proportion by mass, whatever its source. Water, from rain, a river or a laboratory, always contains hydrogen and oxygen in the ratio 1 : 8 by mass.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "laws-of-combination.exam-avogadro",
          question: "State Avogadro's law.",
          modelAnswer: "Equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "laws-of-combination.exam-ar-multiple",
          question:
            "**Assertion (A):** In $\\ce{H2O}$ and $\\ce{H2O2}$, the masses of oxygen combining with a fixed mass of hydrogen are in the ratio 1 : 2.\n**Reason (R):** When two elements form more than one compound, the masses of one element that combine with a fixed mass of the other are in a simple whole-number ratio.",
          options: ar(0, [
            "Correct. A illustrates the law stated in R.",
            "R is the law that explains A.",
            "R is true: it's the law of multiple proportions.",
            "A is true: 16 g and 32 g of O per 2 g of H.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "laws-of-combination.exam-co",
          question: "CO contains 42.9% carbon and $\\ce{CO2}$ contains 27.3% carbon by mass. Show that these data follow the law of multiple proportions.",
          modelAnswer:
            "Per 1 g of carbon: in CO, oxygen = 57.1 ÷ 42.9 = 1.33 g; in CO₂, oxygen = 72.7 ÷ 27.3 = 2.66 g.\nRatio 1.33 : 2.66 = 1 : 2, a simple whole-number ratio.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "laws-of-combination.exam-gay-lussac",
          question: "6 volumes of hydrogen react completely with 3 volumes of oxygen. How many volumes of water vapour form (same T, p)?",
          options: [
            { text: "6", correct: true, feedback: "Yes. 2 : 1 : 2, so 6 : 3 : 6." },
            { text: "9", feedback: "Volumes aren't conserved. Use the 2 : 1 : 2 ratio." },
            { text: "3", feedback: "Water vapour matches the hydrogen volume, not the oxygen volume." },
            { text: "12", feedback: "The ratio is 2 H₂ : 2 H₂O, so the same as the hydrogen volume." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Law of conservation of mass", meaning: "Matter can neither be created nor destroyed (Lavoisier, 1789)." },
        { term: "Law of definite proportions", meaning: "A compound always contains exactly the same proportion of elements by mass (Proust)." },
        { term: "Law of multiple proportions", meaning: "When two elements form two or more compounds, the masses of one combining with a fixed mass of the other bear a simple whole-number ratio (Dalton, 1803)." },
        { term: "Gay-Lussac's law of gaseous volumes", meaning: "When gases combine or are produced, they do so in a simple ratio by volume, at the same temperature and pressure (1808)." },
        { term: "Avogadro's law", meaning: "Equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules (1811)." },
      ],
      points: [
        "H₂ + O₂ → H₂O: 2 : 1 : 2 by volume.",
        "Multiple proportions: CO/CO₂ (1 : 2 oxygen), H₂O/H₂O₂ (1 : 2 oxygen).",
        "Water: H : O = 1 : 8 by mass, whatever its source.",
        "Mass is conserved in reactions; gas volumes are not.",
      ],
      mistakes: [
        "Don't apply Gay-Lussac's law to solids or liquids; it's for gases at the same T and P.",
      ],
      examTips: [
        "For multiple proportions, always fix the mass of one element first (per 1 g or per 12 g).",
        "State the conditions for gas laws: same temperature and pressure.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "laws-of-combination.p-ar-definite",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** In water, hydrogen and oxygen are always combined in the ratio 1 : 8 by mass, whatever its source.\n**Reason (R):** A compound always contains the same elements combined in the same proportion by mass.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. That's the law of definite proportions."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the law that explains A."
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
      "id": "laws-of-combination.p-five-laws",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "State the five laws of chemical combination, giving an example of the law of multiple proportions.",
      "modelAnswer": "Law of conservation of mass: matter can neither be created nor destroyed, so the total mass is the same before and after a reaction.\nLaw of definite proportions: a given compound always contains exactly the same proportion of elements by mass, whatever its source.\nLaw of multiple proportions: when two elements form more than one compound, the masses of one that combine with a fixed mass of the other are in a simple whole-number ratio; for example, 12 g of carbon combines with 16 g of oxygen in CO and 32 g in CO₂, a ratio of 1 : 2.\nGay-Lussac's law of gaseous volumes: gases combine or are produced in a simple ratio by volume, at the same temperature and pressure.\nAvogadro's law: equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules."
    },
    {
      "id": "laws-of-combination.p-multiple",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "3 g of carbon combines with 4 g of oxygen in one oxide and with 8 g of oxygen in another. Which law does this illustrate? Name the two oxides.",
      "modelAnswer": "With the mass of carbon fixed at 3 g, the masses of oxygen are in the ratio 4 : 8, a simple whole-number ratio of 1 : 2.\nThis illustrates the law of multiple proportions.\nCarbon and oxygen here are in the mass ratios 3 : 4 (12 : 16) and 3 : 8 (12 : 32), which are carbon monoxide (CO) and carbon dioxide (CO₂)."
    },
  ],
  // practice-bank:end
};
