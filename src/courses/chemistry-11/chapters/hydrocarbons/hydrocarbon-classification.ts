import type { Topic } from "../../schema";
import { ar } from "../shared";

export const hydrocarbonClassification: Topic = {
  id: "hydrocarbon-classification",
  title: "Hydrocarbons and alkanes",
  summary: "LPG, CNG and petrol are all hydrocarbons. Alkanes are the simplest family, and the least reactive.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "The LPG cylinder in your kitchen is mostly butane. CNG autorickshaws run on methane. Petrol is a mixture of octanes and similar compounds.",
      ],
      question: {
        kind: "mcq",
        id: "hydrocarbon-classification.what",
        question: "What do all these fuels have in common?",
        options: [
          { text: "They contain only carbon and hydrogen", correct: true, feedback: "Yes. Compounds of only C and H are **hydrocarbons**." },
          { text: "They all contain oxygen", feedback: "These fuels have no oxygen; oxygen comes from the air when they burn." },
          { text: "They're all gases", feedback: "Petrol is a liquid. The common feature is that they contain only C and H." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Classification of hydrocarbons",
      statement:
        "**Saturated** hydrocarbons have only C–C single bonds: open-chain **alkanes** ($\\ce{C_nH_{2n+2}}$) and **cycloalkanes**. **Unsaturated** hydrocarbons have C=C (**alkenes**, $\\ce{C_nH_{2n}}$) or C≡C (**alkynes**, $\\ce{C_nH_{2n-2}}$) bonds. **Aromatic** hydrocarbons contain benzene rings.",
    },
    {
      type: "chat",
      messages: [
        "Alkanes are also called **paraffins** (Latin: little affinity), because they're fairly unreactive. Every carbon is sp³ hybridised, and bonds around it are tetrahedral (109.5°).",
        "From butane onwards, alkanes show **chain isomerism**: $\\ce{C4H10}$ has two isomers (butane and 2-methylpropane), $\\ce{C5H12}$ has three, and $\\ce{C6H14}$ has five.",
      ],
    },
    {
      type: "predict",
      messages: ["An alkane has 8 carbon atoms (octane, in petrol)."],
      question: {
        kind: "mcq",
        id: "hydrocarbon-classification.octane",
        question: "How many hydrogen atoms does it have?",
        options: [
          { text: "18", correct: true, feedback: "Yes. 2n + 2 = 2 × 8 + 2 = 18: C₈H₁₈." },
          { text: "16", feedback: "That's CₙH₂ₙ, the alkene formula. Alkanes have two more: 2n + 2." },
          { text: "14", feedback: "That's CₙH₂ₙ₋₂, the alkyne formula. Alkanes: 2n + 2." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Cyclohexane, $\\ce{C6H12}$, has the same general formula as the alkenes, $\\ce{C_nH_{2n}}$."],
      question: {
        kind: "mcq",
        id: "hydrocarbon-classification.cyclo",
        question: "Is cyclohexane saturated or unsaturated?",
        options: [
          { text: "Unsaturated, because it fits CₙH₂ₙ", feedback: "It has no double bonds. The ring itself uses up two H. It's a saturated cycloalkane." },
          { text: "Saturated", correct: true, feedback: "Yes. Only C–C single bonds, in a ring." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Where do hydrocarbons come from? Mostly from petroleum, natural gas and coal: the remains of ancient plants and sea creatures, buried and squeezed for millions of years.",
        "Refineries separate crude oil by fractional distillation into LPG, petrol, kerosene, diesel and lubricating oil, mostly for burning as fuels. They're also the starting point for plastics, dyes and medicines.",
      ],
    },
    {
      type: "worked",
      problem: "Use general formulas to decide what each could be: (a) $\\ce{C3H8}$, (b) $\\ce{C4H8}$, (c) $\\ce{C5H8}$, (d) $\\ce{C10H22}$.",
      steps: [
        "Compare with $\\ce{C_nH_{2n+2}}$ (alkane), $\\ce{C_nH_{2n}}$ (alkene or cycloalkane) and $\\ce{C_nH_{2n-2}}$ (alkyne).",
        "(a) n = 3: 2n + 2 = 8 → **alkane** (propane). (d) n = 10: 2n + 2 = 22 → **alkane** (decane).",
        "(b) n = 4: 2n = 8 → an **alkene** (e.g. but-1-ene) or a **cycloalkane** (cyclobutane).",
        "(c) n = 5: 2n − 2 = 8 → an **alkyne** (e.g. pent-1-yne), or a molecule with two double bonds or a ring plus a double bond.",
      ],
      answer: "(a) alkane; (b) alkene or cycloalkane; (c) alkyne (or a diene / cycloalkene); (d) alkane. The formula alone can't always decide; the structure does.",
    },
    {
      type: "explain-it",
      id: "hydrocarbon-classification.explain-paraffin",
      prompt: "Why are alkanes called paraffins, and why are they fairly unreactive?",
      modelAnswer:
        "'Paraffin' comes from Latin for 'little affinity', describing their low reactivity. Alkanes contain only strong, non-polar C–C and C–H σ bonds, with no π bonds or lone pairs and little polarity, so most reagents (acids, bases, oxidising agents) have nothing to attack under normal conditions.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "hydrocarbon-classification.exam-formulas",
          question: "Write the general formulas of alkanes, alkenes and alkynes.",
          modelAnswer: "Alkanes CₙH₂ₙ₊₂; alkenes CₙH₂ₙ; alkynes CₙH₂ₙ₋₂.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "hydrocarbon-classification.exam-ar-saturated",
          question:
            "**Assertion (A):** Alkanes are saturated hydrocarbons.\n**Reason (R):** They contain only carbon–carbon single bonds.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "hydrocarbon-classification.exam-c5",
          question: "Write the structures and IUPAC names of the isomers of $\\ce{C5H12}$.",
          modelAnswer: "CH₃CH₂CH₂CH₂CH₃ (pentane); CH₃CH(CH₃)CH₂CH₃ (2-methylbutane); C(CH₃)₄ (2,2-dimethylpropane).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "hydrocarbon-classification.exam-c6",
          question: "How many structural isomers does hexane, $\\ce{C6H14}$, have?",
          options: [
            { text: "5", correct: true, feedback: "Yes. Hexane, 2-methylpentane, 3-methylpentane, 2,2-dimethylbutane, 2,3-dimethylbutane." },
            { text: "3", feedback: "That's for C₅H₁₂. C₆H₁₄ has more." },
            { text: "4", feedback: "Don't forget 2,3-dimethylbutane." },
            { text: "6", feedback: "Some sketches repeat the same molecule. There are 5." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Hydrocarbon", meaning: "Compound containing only carbon and hydrogen." },
        { term: "Saturated hydrocarbon", meaning: "Contains only C–C single bonds (alkanes, cycloalkanes)." },
        { term: "Unsaturated hydrocarbon", meaning: "Contains C=C and/or C≡C bonds (alkenes, alkynes)." },
        { term: "Aromatic hydrocarbon", meaning: "Contains one or more benzene rings (arenes)." },
      ],
      points: [
        "Alkanes CₙH₂ₙ₊₂; alkenes CₙH₂ₙ; alkynes CₙH₂ₙ₋₂; cycloalkanes CₙH₂ₙ.",
        "Alkanes = paraffins (little affinity); all C sp³, 109.5°.",
        "Isomers: C₄H₁₀ 2, C₅H₁₂ 3, C₆H₁₄ 5.",
        "Fuels: LPG (butane), CNG (methane), petrol.",
      ],
      mistakes: [
        "Don't call cycloalkanes unsaturated; they're CₙH₂ₙ but saturated.",
        "Don't miss branched isomers when counting.",
      ],
      examTips: [
        "Cycloalkanes share CₙH₂ₙ with alkenes but are saturated.",
        "Draw isomers systematically: longest chain first, then shorten by one and branch.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "hydrocarbon-classification.p-alkyne-formula",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The general formula of the alkynes is",
      "options": [
        {
          "text": "$\\ce{C_nH_{2n-2}}$",
          "correct": true,
          "feedback": "Like C₂H₂ and C₃H₄."
        },
        {
          "text": "$\\ce{C_nH_{2n+2}}$",
          "feedback": "That's alkanes."
        },
        {
          "text": "$\\ce{C_nH_{2n}}$",
          "feedback": "That's alkenes."
        },
        {
          "text": "$\\ce{C_nH_{n}}$",
          "feedback": "That fits benzene, not alkynes."
        }
      ]
    },
    {
      "id": "hydrocarbon-classification.p-classify",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Classify as alkane, alkene, alkyne or aromatic: hexane, cyclohexene, toluene, propyne.",
      "modelAnswer": "Hexane is a saturated alkane, and cyclohexene is a cyclic alkene with one C=C bond.\nToluene (methylbenzene) is an aromatic hydrocarbon, and propyne is an alkyne with a C≡C bond."
    },
    {
      "id": "hydrocarbon-classification.p-case-types",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Hydrocarbons contain only carbon and hydrogen. They are saturated (alkanes, only single bonds), unsaturated (alkenes with C=C, alkynes with C≡C) or aromatic (with a benzene-type ring).",
      "parts": [
        {
          "kind": "mcq",
          "id": "hydrocarbon-classification.p-case-types-1",
          "question": "$\\ce{C4H8}$ could be",
          "options": [
            {
              "text": "an alkane",
              "feedback": "Butane is C₄H₁₀."
            },
            {
              "text": "aromatic",
              "feedback": "It's too small to be aromatic."
            },
            {
              "text": "an alkene or a cycloalkane",
              "correct": true,
              "feedback": "Both fit CₙH₂ₙ."
            },
            {
              "text": "an alkyne",
              "feedback": "Butyne is C₄H₆."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hydrocarbon-classification.p-case-types-2",
          "question": "A hydrocarbon with formula $\\ce{C3H4}$ is",
          "options": [
            {
              "text": "cyclopropane",
              "feedback": "That's C₃H₆."
            },
            {
              "text": "propane",
              "feedback": "That's C₃H₈."
            },
            {
              "text": "propene",
              "feedback": "That's C₃H₆."
            },
            {
              "text": "propyne",
              "correct": true,
              "feedback": "CₙH₂ₙ₋₂ with n = 3."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hydrocarbon-classification.p-case-types-3",
          "question": "Which is an aromatic hydrocarbon?",
          "options": [
            {
              "text": "Hexene",
              "feedback": "It's an alkene."
            },
            {
              "text": "Ethyne",
              "feedback": "It's an alkyne."
            },
            {
              "text": "Naphthalene",
              "correct": true,
              "feedback": "Two fused benzene rings."
            },
            {
              "text": "Cyclohexane",
              "feedback": "It's a saturated ring."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hydrocarbon-classification.p-case-types-4",
          "question": "Saturated hydrocarbons are also called",
          "options": [
            {
              "text": "paraffins",
              "correct": true,
              "feedback": "From the Latin for 'little affinity'."
            },
            {
              "text": "arenes",
              "feedback": "That's aromatics."
            },
            {
              "text": "acetylenes",
              "feedback": "That's alkynes."
            },
            {
              "text": "olefins",
              "feedback": "That's alkenes."
            }
          ]
        }
      ]
    },
    {
      "id": "hydrocarbon-classification.p-classes-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe five classes of hydrocarbons, giving the general formula (where there is one) and an example of each.",
      "modelAnswer": "Alkanes are open-chain saturated hydrocarbons with general formula $\\ce{C_nH_{2n+2}}$, for example propane.\nAlkenes contain at least one C=C double bond and have general formula $\\ce{C_nH_{2n}}$, for example propene.\nAlkynes contain a C≡C triple bond and have general formula $\\ce{C_nH_{2n-2}}$, for example ethyne.\nCycloalkanes are saturated rings with general formula $\\ce{C_nH_{2n}}$, for example cyclohexane.\nAromatic hydrocarbons (arenes) contain one or more benzene rings, for example benzene and toluene."
    },
  ],
  // practice-bank:end
};
