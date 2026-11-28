import type { Topic } from "../../schema";
import { ar } from "../shared";

export const diazoniumSalts: Topic = {
  id: "diazonium-salts",
  title: "Diazonium salts",
  summary: "Aniline plus nitrous acid in ice gives benzenediazonium chloride: unstable, made fresh, and one of the most useful intermediates in aromatic chemistry.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Benzenediazonium chloride is made in an ice bath and used immediately. Methyldiazonium salts can't be made at all: they decompose as they form."],
      question: {
        kind: "mcq",
        id: "diazonium-salts.stability",
        question: "Why are arenediazonium salts more stable than alkyldiazonium salts?",
        options: [
          {
            text: "The positive charge of –N₂⁺ is delocalised over the benzene ring by resonance",
            correct: true,
            feedback: "Yes. Alkyl diazonium ions have no such stabilisation and lose N₂ at once.",
          },
          { text: "Benzene is heavier", feedback: "Mass isn't the reason." },
          { text: "Arenediazonium salts are covalent", feedback: "They're ionic salts; resonance stabilises the cation." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Diazonium salts",
      statement:
        "Diazonium salts have the general formula $\\ce{RN2+X-}$, where X⁻ is an anion such as Cl⁻, Br⁻ or HSO₄⁻; the –N₂⁺ group is the **diazonium group**. Names are made by adding **'diazonium'** to the parent hydrocarbon, then the anion: $\\ce{C6H5N2+Cl-}$ is **benzenediazonium chloride**; $\\ce{C6H5N2+HSO4-}$ is benzenediazonium hydrogensulphate.",
    },
    {
      type: "chat",
      messages: [
        "**Preparation (diazotisation)**: aniline is treated with **sodium nitrite and hydrochloric acid at 273–278 K**: $\\ce{C6H5NH2 + NaNO2 + 2HCl}$ $\\ce{-> C6H5N2+Cl- + NaCl + 2H2O}$. Nitrous acid is generated in the mixture. Because of its instability, the salt is not stored but **used immediately**.",
        "**Physical properties**: benzenediazonium chloride is a **colourless crystalline solid**, readily **soluble in water**, stable in the cold but reacts with water when warmed, and **decomposes easily when dry**. Benzenediazonium **fluoroborate** is **insoluble in water and stable at room temperature**.",
      ],
    },
    {
      type: "predict",
      messages: ["A solution of benzenediazonium chloride is allowed to warm to room temperature."],
      question: {
        kind: "mcq",
        id: "diazonium-salts.warm",
        question: "What happens?",
        options: [
          { text: "It reacts with water, giving phenol and nitrogen gas", correct: true, feedback: "That's why it's kept at 273–278 K." },
          { text: "Nothing: it's stable", feedback: "It's stable only in the cold." },
          { text: "It turns back into aniline", feedback: "It hydrolyses to phenol." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student tries to store solid, dry benzenediazonium chloride for next week's practical."],
      question: {
        kind: "mcq",
        id: "diazonium-salts.dry",
        question: "Why is that a bad idea?",
        options: [
          {
            text: "Dry diazonium salts decompose easily, sometimes explosively; they're used fresh in cold solution",
            correct: true,
            feedback: "Yes. The fluoroborate is the stable exception.",
          },
          { text: "It will absorb CO₂", feedback: "The danger is decomposition." },
          { text: "It's fine to store", feedback: "It decomposes." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Name the diazonium salts formed from (a) aniline with NaNO₂/HCl, (b) p-toluidine with NaNO₂/HCl, (c) aniline with NaNO₂/H₂SO₄.",
      steps: [
        "(a) C₆H₅N₂⁺Cl⁻: benzenediazonium chloride.",
        "(b) CH₃C₆H₄N₂⁺Cl⁻: 4-methylbenzenediazonium chloride.",
        "(c) C₆H₅N₂⁺HSO₄⁻: benzenediazonium hydrogensulphate.",
      ],
      answer: "Benzenediazonium chloride; 4-methylbenzenediazonium chloride; benzenediazonium hydrogensulphate.",
    },
    {
      type: "explain-it",
      id: "diazonium-salts.explain",
      prompt: "How is benzenediazonium chloride prepared? Why must the temperature be kept low, and why are arenediazonium salts more stable than alkyldiazonium salts?",
      modelAnswer:
        "Benzenediazonium chloride is prepared by diazotisation: aniline is treated with sodium nitrite and hydrochloric acid at 273–278 K, so that nitrous acid formed in situ converts the –NH₂ group into the –N₂⁺ group: C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O. The temperature is kept low because the diazonium salt is unstable: on warming it reacts with water to give phenol and nitrogen, so it is made in the cold and used at once. Arenediazonium salts are more stable than alkyldiazonium salts because the positive charge of the diazonium group is delocalised over the benzene ring by resonance; alkyldiazonium ions lack this stabilisation and decompose immediately.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "diazonium-salts.exam-temp",
          question: "At what temperature is diazotisation carried out?",
          modelAnswer: "273–278 K (0–5 °C).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "diazonium-salts.exam-ar",
          question:
            "**Assertion (A):** Benzenediazonium fluoroborate can be stored at room temperature.\n**Reason (R):** Benzenediazonium fluoroborate is insoluble in water and stable.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "diazonium-salts.exam-props",
          question: "State two physical properties of benzenediazonium chloride.",
          modelAnswer: "It is a colourless crystalline solid that is readily soluble in water.\nIt is stable in the cold but decomposes when warmed in water or when dry.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "diazonium-salts.exam-aliphatic",
          question: "Ethanamine with NaNO₂/HCl at 273 K gives mainly",
          options: [
            { text: "ethanol and nitrogen gas", correct: true, feedback: "The alkyldiazonium ion decomposes at once." },
            { text: "a stable ethyldiazonium salt", feedback: "Alkyldiazonium salts are not stable." },
            { text: "ethene only", feedback: "Mainly ethanol." },
            { text: "no reaction", feedback: "N₂ is released." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Diazotisation", meaning: "Conversion of a primary aromatic amine into a diazonium salt with NaNO₂ and mineral acid at 273–278 K." }],
      points: [
        "RN₂⁺X⁻; named hydrocarbon + diazonium + anion (benzenediazonium chloride).",
        "Arenediazonium salts stabilised by resonance; alkyl ones decompose at once.",
        "C₆H₅N₂⁺Cl⁻: colourless, water-soluble, stable cold, decomposes when warm or dry; use fresh.",
        "Benzenediazonium fluoroborate: insoluble in water, stable at room temperature.",
      ],
      mistakes: ["Don't store dry diazonium chlorides."],
      examTips: ["Always give the temperature with diazotisation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "diazonium-salts.p-temp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Benzenediazonium chloride is prepared at",
      "options": [
        {
          "text": "298 K",
          "feedback": "It would hydrolyse."
        },
        {
          "text": "373 K",
          "feedback": "Far too hot."
        },
        {
          "text": "473 K",
          "feedback": "No."
        },
        {
          "text": "273–278 K",
          "correct": true,
          "feedback": "It decomposes when warm."
        }
      ]
    },
    {
      "id": "diazonium-salts.p-stability",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "How is benzenediazonium chloride prepared? Why must it be used immediately?",
      "modelAnswer": "Aniline is treated with sodium nitrite and hydrochloric acid at 273–278 K (diazotisation).\nC₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O.\nThe salt is unstable: it reacts with water on warming and decomposes when dry, so it is used fresh in cold solution."
    },
    {
      "id": "diazonium-salts.p-ar-arene",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Arenediazonium salts are more stable than alkyldiazonium salts.\n**Reason (R):** In arenediazonium ions the positive charge is delocalised over the ring.",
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
      "id": "diazonium-salts.p-aliphatic-vs",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Compare the reactions of ethanamine and aniline with nitrous acid at 273 K.",
      "modelAnswer": "Ethanamine forms an unstable ethyldiazonium salt, which decomposes at once to ethanol, nitrogen gas and HCl.\nAniline forms benzenediazonium chloride, which is stable at 273–278 K because its positive charge is delocalised over the ring.\nThe evolution of nitrogen from aliphatic amines is quantitative and is used to estimate amino groups."
    },
    {
      "id": "diazonium-salts.p-diazo-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain the preparation, stability, physical properties and importance of benzenediazonium chloride.",
      "modelAnswer": "It is prepared by diazotisation: aniline with sodium nitrite and hydrochloric acid at 273–278 K.\nIt is more stable than alkyldiazonium salts because the positive charge is delocalised over the ring, but it still decomposes when warmed or dry, so it is used fresh.\nIt is a colourless crystalline solid, readily soluble in water; the fluoroborate is insoluble and stable at room temperature.\nIt is important because –N₂⁺ can be replaced by F, Cl, Br, I, CN, OH, H or NO₂, groups often hard to introduce directly.\nIt also couples with phenols and aromatic amines to give azo dyes."
    },
    {
      "id": "diazonium-salts.p-ar-fluoroborate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Arenediazonium fluoroborates are used to prepare fluoroarenes.\n**Reason (R):** Arenediazonium fluoroborates are coloured azo dyes.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: fluoroborates are salts, not dyes."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (heating gives ArF); R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
