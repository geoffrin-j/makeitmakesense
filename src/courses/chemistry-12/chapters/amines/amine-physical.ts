import type { Topic } from "../../schema";
import { ar } from "../shared";

export const aminePhysical: Topic = {
  id: "amine-physical",
  title: "Physical properties",
  summary: "Lower amines smell fishy and dissolve in water; primary and secondary amines hydrogen bond, tertiary amines can't. Aniline turns brown in air.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Propan-1-amine boils at 321 K, N-methylethanamine at 310 K, and N,N-dimethylmethanamine at 276 K. All three are C₃H₉N."],
      question: {
        kind: "mcq",
        id: "amine-physical.bp",
        question: "Why does the tertiary amine boil lowest?",
        options: [
          {
            text: "It has no N–H bond, so its molecules can't hydrogen bond with each other",
            correct: true,
            feedback: "Yes. Primary amines have two N–H, secondary one, tertiary none.",
          },
          { text: "It is the lightest", feedback: "All three have the same mass." },
          { text: "It is ionic", feedback: "It's covalent." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Lower aliphatic amines are **gases** with a **fishy smell**. Primary amines with three or more carbons are liquids; higher ones are solids.",
        "**Aniline** and other aryl amines are usually colourless but turn coloured on storage, because they are **oxidised by air**.",
      ],
    },
    {
      type: "name-it",
      term: "Hydrogen bonding in amines",
      statement:
        "Primary and secondary amines form **intermolecular hydrogen bonds** (N–H⋯N), so they boil higher than tertiary amines and alkanes of similar mass. Order of boiling points for isomers: **primary > secondary > tertiary**. N–H⋯N bonds are weaker than O–H⋯O bonds (N is less electronegative than O), so amines boil **lower than alcohols** and acids of similar mass.",
    },
    {
      type: "predict",
      messages: ["Compare the solubility in water of ethanamine and hexan-1-amine."],
      question: {
        kind: "mcq",
        id: "amine-physical.solubility",
        question: "Which is more soluble?",
        options: [
          { text: "Ethanamine: lower amines hydrogen bond with water and have a small hydrophobic part", correct: true, feedback: "Yes. Solubility falls as the alkyl part grows." },
          { text: "Hexan-1-amine", feedback: "The longer chain is more hydrophobic." },
          { text: "Equal", feedback: "Chain length matters." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Ethanamine should boil higher than ethanol because nitrogen has more hydrogens.\""],
      question: {
        kind: "mcq",
        id: "amine-physical.vs-alcohol",
        question: "What's wrong?",
        options: [
          {
            text: "N is less electronegative than O, so N–H⋯N hydrogen bonds are weaker than O–H⋯O",
            correct: true,
            feedback: "Yes. Ethanamine boils at 290 K, ethanol at 351 K.",
          },
          { text: "Amines can't hydrogen bond", feedback: "Primary and secondary amines can." },
          { text: "Nothing", feedback: "Ethanol boils higher." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange in increasing order of boiling point: C₂H₅OH, (CH₃)₂NH, C₂H₅NH₂, CH₃OCH₃ (similar masses).",
      steps: [
        "CH₃OCH₃: no hydrogen bonding: lowest.",
        "(CH₃)₂NH (secondary): one N–H, weaker H-bonding.",
        "C₂H₅NH₂ (primary): two N–H, more H-bonding.",
        "C₂H₅OH: O–H⋯O, the strongest: highest.",
      ],
      answer: "CH₃OCH₃ < (CH₃)₂NH < C₂H₅NH₂ < C₂H₅OH.",
    },
    {
      type: "explain-it",
      id: "amine-physical.explain",
      prompt: "Explain why primary amines boil at higher temperatures than tertiary amines of the same molar mass, but lower than alcohols of similar mass.",
      modelAnswer:
        "Primary amines have two hydrogen atoms on nitrogen, so their molecules are associated by intermolecular N–H⋯N hydrogen bonds, which must be broken on boiling. Tertiary amines have no hydrogen on nitrogen and cannot form such hydrogen bonds, so isomeric tertiary amines boil much lower. Compared with alcohols, nitrogen is less electronegative than oxygen, so the N–H bond is less polar and N–H⋯N hydrogen bonds are weaker than the O–H⋯O hydrogen bonds in alcohols; hence amines boil lower than alcohols of comparable molar mass.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "amine-physical.exam-aniline",
          question: "Why does aniline turn brown on standing in air?",
          modelAnswer: "It is slowly oxidised by atmospheric oxygen to coloured products.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "amine-physical.exam-ar",
          question:
            "**Assertion (A):** Tertiary amines have lower boiling points than isomeric primary amines.\n**Reason (R):** Tertiary amines have no hydrogen atom on nitrogen for hydrogen bonding.",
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
          id: "amine-physical.exam-sol",
          question: "Why are lower aliphatic amines soluble in water, and why does solubility fall with molar mass?",
          modelAnswer: "Lower amines form hydrogen bonds with water molecules through their N–H bonds and nitrogen lone pair.\nAs the alkyl part grows, it is hydrophobic and outweighs this, so solubility decreases.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "amine-physical.exam-order",
          question: "Boiling points of isomeric amines follow",
          options: [
            { text: "primary > secondary > tertiary", correct: true, feedback: "Number of N–H bonds for H-bonding." },
            { text: "tertiary > secondary > primary", feedback: "Reversed." },
            { text: "secondary > primary > tertiary", feedback: "Primary has two N–H." },
            { text: "all equal", feedback: "They differ." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Lower aliphatic amines: gases, fishy smell; aryl amines darken in air (oxidation).",
        "bp: 1° > 2° > 3° (H-bonding via N–H); amines < alcohols (N–H⋯N weaker than O–H⋯O).",
        "Lower amines soluble in water (H-bonds); solubility falls with chain length; soluble in organic solvents.",
      ],
      mistakes: ["Tertiary amines can accept but not donate hydrogen bonds."],
      examTips: ["Count N–H bonds when comparing isomeric amines."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "amine-physical.p-ar-tert",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Tertiary amines have lower boiling points than isomeric primary amines.\n**Reason (R):** Lower aliphatic amines have a fishy smell.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: tertiary amines can't hydrogen bond with each other."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; R is unrelated."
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
      "id": "amine-physical.p-ar-alcohol",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Ethanamine has a higher boiling point than ethanol.\n**Reason (R):** N–H⋯N hydrogen bonds are weaker than O–H⋯O hydrogen bonds.",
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
          "feedback": "A is false, R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false (ethanol boils higher), because of R."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "amine-physical.p-bp-order",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Arrange in increasing order of boiling point: C₂H₅OH, (CH₃)₂NH, C₂H₅NH₂. Explain.",
      "modelAnswer": "(CH₃)₂NH < C₂H₅NH₂ < C₂H₅OH.\nThe secondary amine has one N–H and the primary amine two, so the primary amine forms more hydrogen bonds.\nEthanol forms O–H⋯O hydrogen bonds, which are stronger than N–H⋯N bonds because oxygen is more electronegative."
    },
    {
      "id": "amine-physical.p-case-props",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Three isomers of C₃H₉N: propan-1-amine (bp 321 K), N-methylethanamine (bp 310 K), N,N-dimethylmethanamine (bp 276 K).",
      "parts": [
        {
          "kind": "mcq",
          "id": "amine-physical.p-case-props-1",
          "question": "Which is a gas at room temperature (298 K)?",
          "options": [
            {
              "text": "N-methylethanamine",
              "feedback": "bp 310 K."
            },
            {
              "text": "propan-1-amine",
              "feedback": "bp 321 K."
            },
            {
              "text": "N,N-dimethylmethanamine",
              "correct": true,
              "feedback": "bp 276 K."
            },
            {
              "text": "none",
              "feedback": "The tertiary one."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-physical.p-case-props-2",
          "question": "Propan-1-amine boils highest because",
          "options": [
            {
              "text": "it is aromatic",
              "feedback": "No."
            },
            {
              "text": "it has two N–H bonds for hydrogen bonding",
              "correct": true,
              "feedback": "Primary."
            },
            {
              "text": "it is heaviest",
              "feedback": "Same mass."
            },
            {
              "text": "it is ionic",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-physical.p-case-props-3",
          "question": "All three dissolve in water because they",
          "options": [
            {
              "text": "are ionic",
              "feedback": "No."
            },
            {
              "text": "react with water to form salts",
              "feedback": "Only slightly ionise."
            },
            {
              "text": "can form hydrogen bonds with water",
              "correct": true,
              "feedback": "Via N lone pair (and N–H)."
            },
            {
              "text": "are non-polar",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-physical.p-case-props-4",
          "question": "Which of the three cannot donate a hydrogen bond?",
          "options": [
            {
              "text": "propan-1-amine",
              "feedback": "Has N–H."
            },
            {
              "text": "N,N-dimethylmethanamine",
              "correct": true,
              "feedback": "No N–H."
            },
            {
              "text": "all can",
              "feedback": "The tertiary one can't."
            },
            {
              "text": "N-methylethanamine",
              "feedback": "Has N–H."
            }
          ]
        }
      ]
    },
    {
      "id": "amine-physical.p-aniline-col",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why do aromatic amines turn coloured on storage while aliphatic amines remain colourless?",
      "modelAnswer": "Aromatic amines such as aniline are readily oxidised by atmospheric oxygen.\nThe oxidation products are coloured, so the liquid turns brown on standing."
    },
  ],
  // practice-bank:end
};
