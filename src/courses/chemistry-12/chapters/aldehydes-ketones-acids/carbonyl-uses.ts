import type { Topic } from "../../schema";
import { ar } from "../shared";

export const carbonylUses: Topic = {
  id: "carbonyl-uses",
  title: "Uses of carbonyl compounds and acids",
  summary: "Formalin preserves specimens, acetone strips nail polish, benzoic acid's salts preserve food, and adipic acid becomes nylon.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Biology labs keep specimens in a 40% aqueous solution of a gas."],
      question: {
        kind: "mcq",
        id: "carbonyl-uses.formalin",
        question: "Which compound is it?",
        options: [
          { text: "Methanal (formaldehyde), sold as formalin", correct: true, feedback: "Yes. It cross-links proteins, preventing decay." },
          { text: "Propanone", feedback: "Acetone is a solvent, not a preservative." },
          { text: "Ethanoic acid", feedback: "Vinegar preserves food, but specimens use formalin." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Aldehydes and ketones.** In industry they are solvents (acetone, ethyl methyl ketone) and starting materials for adhesives, paints, resins, perfumes, plastics and fabrics.",
        "**Formaldehyde**: as **formalin (40%)** to preserve biological specimens; to make **Bakelite** (a phenol–formaldehyde resin), urea–formaldehyde glues and other polymers. **Acetaldehyde**: starting material for acetic acid, ethyl acetate, vinyl acetate, polymers and drugs. **Benzaldehyde**: in perfumes and dyes. **Acetone and ethyl methyl ketone**: common industrial solvents.",
        "Many aldehydes and ketones give familiar flavours and smells: butyraldehyde, vanillin, acetophenone, camphor.",
      ],
    },
    {
      type: "name-it",
      term: "Uses of carboxylic acids",
      statement:
        "**Methanoic acid**: rubber, textile, dyeing, leather and electroplating industries. **Ethanoic acid**: solvent and **vinegar** in the food industry. **Hexanedioic (adipic) acid**: making **nylon-6,6**. **Esters of benzoic acid**: in perfumery. **Sodium benzoate**: a **food preservative**. **Higher fatty acids**: making soaps and detergents.",
    },
    {
      type: "predict",
      messages: ["A packet of fruit jam lists 'class II preservative: E211 (sodium benzoate)'."],
      question: {
        kind: "mcq",
        id: "carbonyl-uses.benzoate",
        question: "Sodium benzoate is the salt of",
        options: [
          { text: "benzoic acid", correct: true, feedback: "C₆H₅COONa." },
          { text: "benzaldehyde", feedback: "Benzaldehyde is an aldehyde; salts come from acids." },
          { text: "phenol", feedback: "That would be sodium phenoxide." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Nylon-6,6 is made from acetic acid.\""],
      question: {
        kind: "mcq",
        id: "carbonyl-uses.nylon",
        question: "Which acid is actually used?",
        options: [
          { text: "Hexanedioic (adipic) acid, with hexamethylenediamine", correct: true, feedback: "Yes. Both monomers have six carbons: hence 6,6." },
          { text: "Methanoic acid", feedback: "Used in rubber and leather industries." },
          { text: "Benzoic acid", feedback: "Its esters are used in perfumes." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Match: (a) formalin, (b) acetone, (c) sodium benzoate, (d) adipic acid, (e) benzaldehyde, with (i) food preservative, (ii) nylon-6,6, (iii) specimen preservation, (iv) solvent, (v) perfumes and dyes.",
      steps: [
        "(a) Formalin → (iii) specimen preservation.",
        "(b) Acetone → (iv) solvent.",
        "(c) Sodium benzoate → (i) food preservative.",
        "(d) Adipic acid → (ii) nylon-6,6. (e) Benzaldehyde → (v) perfumes and dyes.",
      ],
      answer: "a–iii, b–iv, c–i, d–ii, e–v.",
    },
    {
      type: "explain-it",
      id: "carbonyl-uses.explain",
      prompt: "Give two uses each of methanal, ethanal, methanoic acid and ethanoic acid.",
      modelAnswer:
        "Methanal is used as formalin (a 40% solution) to preserve biological specimens, and to make Bakelite and other resins and polymers. Ethanal is used mainly as a starting material for making acetic acid, ethyl acetate and vinyl acetate, and in the manufacture of polymers and drugs. Methanoic acid is used in the rubber, textile, dyeing and leather industries and in electroplating. Ethanoic acid is used as a solvent and, as vinegar, in the food industry.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "carbonyl-uses.exam-formalin",
          question: "What is formalin?",
          modelAnswer: "A 40% aqueous solution of methanal (formaldehyde).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "carbonyl-uses.exam-ar",
          question:
            "**Assertion (A):** Sodium benzoate is used as a food preservative.\n**Reason (R):** Benzoic acid is a stronger acid than ethanoic acid.",
          options: ar(1, [
            "R doesn't explain A.",
            "Correct. Both true, but acid strength isn't why it preserves food.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "carbonyl-uses.exam-two",
          question: "Name a carbonyl compound used (a) in making Bakelite and (b) as a nail-polish remover.",
          modelAnswer: "(a) Methanal (formaldehyde) is used with phenol to make Bakelite.\n(b) Propanone (acetone) is used as nail-polish remover.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "carbonyl-uses.exam-soap",
          question: "Soaps are made from",
          options: [
            { text: "higher fatty acids (as their esters)", correct: true, feedback: "Saponification of fats." },
            { text: "methanoic acid", feedback: "No." },
            { text: "benzoic acid", feedback: "No." },
            { text: "acetone", feedback: "No." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Formaldehyde: formalin (40%) for specimens; Bakelite and other resins.",
        "Acetaldehyde: acetic acid, ethyl acetate, vinyl acetate, polymers, drugs.",
        "Benzaldehyde: perfumes, dyes. Acetone, ethyl methyl ketone: solvents.",
        "Methanoic acid: rubber, textiles, dyeing, leather, electroplating. Ethanoic acid: solvent, vinegar.",
        "Adipic acid: nylon-6,6. Benzoate esters: perfumery. Sodium benzoate: food preservative. Fatty acids: soaps, detergents.",
      ],
      mistakes: ["Formalin is formaldehyde solution, not formic acid."],
      examTips: ["Learn one use per compound as a pair."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "carbonyl-uses.p-formalin",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Formalin is an aqueous solution of",
      "options": [
        {
          "text": "ethanal",
          "feedback": "No."
        },
        {
          "text": "methanol",
          "feedback": "No."
        },
        {
          "text": "methanoic acid",
          "feedback": "That's formic acid."
        },
        {
          "text": "methanal",
          "correct": true,
          "feedback": "About 40%."
        }
      ]
    },
    {
      "id": "carbonyl-uses.p-uses",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Give one use each of methanal, propanone, ethanoic acid and sodium benzoate.",
      "modelAnswer": "Methanal (as formalin) is used to preserve biological specimens.\nPropanone is used as a solvent, for example in nail-polish remover.\nEthanoic acid is used as vinegar, and sodium benzoate as a food preservative."
    },
    {
      "id": "carbonyl-uses.p-case-industry",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A chemicals factory makes formalin, Bakelite, nylon-6,6, vinegar and a food preservative.",
      "parts": [
        {
          "kind": "mcq",
          "id": "carbonyl-uses.p-case-industry-1",
          "question": "Formalin contains",
          "options": [
            {
              "text": "ethanal",
              "feedback": "No."
            },
            {
              "text": "methanoic acid",
              "feedback": "No."
            },
            {
              "text": "methanal",
              "correct": true,
              "feedback": "40% solution."
            },
            {
              "text": "acetone",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-uses.p-case-industry-2",
          "question": "Bakelite is made from phenol and",
          "options": [
            {
              "text": "propanone",
              "feedback": "No."
            },
            {
              "text": "ethanoic acid",
              "feedback": "No."
            },
            {
              "text": "benzoic acid",
              "feedback": "No."
            },
            {
              "text": "methanal",
              "correct": true,
              "feedback": "Phenol–formaldehyde resin."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-uses.p-case-industry-3",
          "question": "Nylon-6,6 uses",
          "options": [
            {
              "text": "ethanoic acid",
              "feedback": "No."
            },
            {
              "text": "methanoic acid",
              "feedback": "No."
            },
            {
              "text": "benzoic acid",
              "feedback": "No."
            },
            {
              "text": "hexanedioic acid",
              "correct": true,
              "feedback": "Adipic acid."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-uses.p-case-industry-4",
          "question": "The food preservative is likely",
          "options": [
            {
              "text": "adipic acid",
              "feedback": "No."
            },
            {
              "text": "sodium benzoate",
              "correct": true,
              "feedback": "Common preservative."
            },
            {
              "text": "formalin",
              "feedback": "Toxic for food."
            },
            {
              "text": "acetone",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "carbonyl-uses.p-uses-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Give the uses of formaldehyde, acetaldehyde, benzaldehyde, methanoic acid and adipic acid, explaining one use in terms of chemical properties.",
      "modelAnswer": "Formaldehyde is used as formalin to preserve specimens and to make Bakelite and other resins.\nAcetaldehyde is a starting material for acetic acid, ethyl acetate, vinyl acetate, polymers and drugs.\nBenzaldehyde is used in perfumes and dyes.\nMethanoic acid is used in the rubber, textile, dyeing, leather and electroplating industries, and adipic acid in making nylon-6,6.\nAdipic acid works for nylon because its two –COOH groups react with the two –NH₂ groups of hexamethylenediamine, forming long polyamide chains."
    },
  ],
  // practice-bank:end
};
