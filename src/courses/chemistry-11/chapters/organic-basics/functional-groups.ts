import type { Topic } from "../../schema";
import { ar } from "../shared";

export const functionalGroups: Topic = {
  id: "functional-groups",
  title: "Classification, functional groups and homologous series",
  summary: "Methanol, ethanol and propanol behave alike, all thanks to one small –OH group.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Methanol, ethanol and propan-1-ol: all burn, all react with sodium to give hydrogen, all form esters with acids."],
      question: {
        kind: "mcq",
        id: "functional-groups.oh",
        question: "Why do they behave so similarly?",
        options: [
          { text: "They all contain the same –OH group", correct: true, feedback: "Yes. The –OH group decides their chemistry: it's their functional group." },
          { text: "They all have the same molar mass", feedback: "Their molar masses differ (32, 46, 60). It's the shared –OH group." },
          { text: "They have the same number of carbons", feedback: "1, 2 and 3 carbons. The shared feature is –OH." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Organic compounds are first sorted by their carbon skeleton. **Acyclic** (open chain): butane. **Alicyclic** (rings, not aromatic): cyclohexane.",
        "**Aromatic**: benzene and its relatives (benzenoid), and some others like tropolone (non-benzenoid). **Heterocyclic**: rings containing atoms other than carbon, like furan (O), thiophene (S) and pyridine (N).",
      ],
    },
    {
      type: "name-it",
      term: "Functional group",
      statement:
        "An atom or group of atoms joined in a specific way that gives a compound its characteristic chemical properties. Examples: –OH (alcohol), –CHO (aldehyde), >C=O (ketone), –COOH (carboxylic acid), –COOR (ester), –O– (ether), –NH₂ (amine), –X (halide), –CN (nitrile), –NO₂ (nitro).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "functional-groups.acid-group",
        question: "Vinegar's sourness comes from ethanoic acid, $\\ce{CH3COOH}$. Which functional group is that?",
        options: [
          { text: "–COOH, the carboxylic acid group", correct: true, feedback: "Yes. The carboxyl group gives all carboxylic acids their acidic properties." },
          { text: "–OH, an alcohol group", feedback: "There is an OH, but it's part of the –COOH group, which behaves very differently from an alcohol: it's acidic." },
          { text: "–CHO, an aldehyde group", feedback: "An aldehyde has H on the C=O. Here the C=O carries an OH: –COOH, a carboxylic acid." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **homologous series** is a family of compounds with the same functional group, where each member differs from the next by a $\\ce{-CH2-}$ unit (14 u).",
        "Members share a general formula (alkanes $\\ce{C_nH_{2n+2}}$, alcohols $\\ce{C_nH_{2n+1}OH}$), have similar chemical properties, and show a gradual change in physical properties like boiling point.",
      ],
    },
    {
      type: "predict",
      messages: ["Methanol $\\ce{CH3OH}$, ethanol $\\ce{CH3CH2OH}$, …"],
      question: {
        kind: "mcq",
        id: "functional-groups.next",
        question: "What comes next in the series?",
        options: [
          { text: "$\\ce{CH3CH2CH2OH}$", correct: true, feedback: "Yes. Add one –CH₂–." },
          { text: "$\\ce{CH3CH2COOH}$", feedback: "That has a different functional group (–COOH). It belongs to another series." },
          { text: "$\\ce{CH3CH2OCH3}$", feedback: "That's an ether, not an alcohol." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Acetone, the nail-polish remover: $\\ce{CH3COCH3}$."],
      question: {
        kind: "mcq",
        id: "functional-groups.ketone",
        question: "Which functional group does it contain?",
        options: [
          { text: "Aldehyde", feedback: "An aldehyde has –CHO at the end of a chain (C=O with an H). Here C=O is between two carbons." },
          { text: "Ketone", correct: true, feedback: "Yes. A >C=O group with carbon on both sides." },
          { text: "Carboxylic acid", feedback: "That needs –COOH. Acetone has no –OH." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Name the class of each compound from its functional group: (a) $\\ce{CH3CH2CHO}$, (b) $\\ce{CH3COOCH3}$, (c) $\\ce{CH3CH2NH2}$, (d) $\\ce{CH3OCH3}$, (e) $\\ce{CH3CH(OH)COOH}$.",
      steps: [
        "(a) –CHO at the chain end: **aldehyde** (propanal).",
        "(b) –COO– joining two carbon groups: **ester** (methyl ethanoate).",
        "(c) –NH₂: **amine** (ethanamine).",
        "(d) –O– between two carbons: **ether** (methoxymethane).",
        "(e) Two groups, –OH and –COOH: a hydroxy **carboxylic acid** (lactic acid, in curd). The acid group takes priority in the name.",
      ],
      answer: "(a) aldehyde; (b) ester; (c) amine; (d) ether; (e) carboxylic acid with an alcohol group.",
    },
    {
      type: "explain-it",
      id: "functional-groups.explain-series",
      prompt: "List three characteristics of a homologous series.",
      modelAnswer:
        "(1) All members have the same functional group and can be represented by one general formula. (2) Successive members differ by a –CH₂– unit (14 u in molar mass). (3) They have similar chemical properties and show a gradual change in physical properties (e.g. boiling point increases with molar mass).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "functional-groups.exam-define",
          question: "Define a homologous series.",
          modelAnswer: "A series of organic compounds with the same functional group in which successive members differ by a –CH₂– unit.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "functional-groups.exam-ar-series",
          question:
            "**Assertion (A):** Methanol, ethanol and propanol belong to the same homologous series.\n**Reason (R):** They have the same functional group and successive members differ by $\\ce{-CH2-}$.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "functional-groups.exam-identify",
          question: "Name the functional group in: (a) $\\ce{CH3COOH}$ (b) $\\ce{CH3CHO}$ (c) $\\ce{CH3NH2}$ (d) $\\ce{CH3OCH3}$.",
          modelAnswer: "(a) Carboxylic acid (–COOH). (b) Aldehyde (–CHO). (c) Amine (–NH₂). (d) Ether (–O–).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "functional-groups.exam-heterocyclic",
          question: "Which of these is an aromatic heterocyclic compound?",
          options: [
            { text: "Pyridine", correct: true, feedback: "Yes. A six-membered aromatic ring containing a nitrogen atom." },
            { text: "Cyclohexane", feedback: "Alicyclic and all carbon: not heterocyclic." },
            { text: "Benzene", feedback: "Aromatic, but all ring atoms are carbon." },
            { text: "Butane", feedback: "Acyclic (open chain)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Functional group", meaning: "Atom or group of atoms that determines a compound's characteristic chemical properties." },
        { term: "Homologous series", meaning: "Compounds with the same functional group, differing successively by –CH₂–." },
        { term: "Heterocyclic compound", meaning: "Cyclic compound with at least one non-carbon atom in the ring (furan, thiophene, pyridine)." },
      ],
      points: [
        "Classification: acyclic; cyclic → alicyclic, aromatic (benzenoid/non-benzenoid), heterocyclic.",
        "–OH alcohol; –CHO aldehyde; >C=O ketone; –COOH acid; –COOR ester; –O– ether; –NH₂ amine; –CN nitrile; –NO₂ nitro; –X halide.",
        "Homologues differ by 14 u; same general formula; similar chemistry; gradual physical change.",
        "Alkanes CₙH₂ₙ₊₂; alkenes CₙH₂ₙ; alkynes CₙH₂ₙ₋₂.",
      ],
      mistakes: [
        "Don't confuse aldehydes (–CHO, end of chain) with ketones (C=O in the middle).",
        "Don't call an ester an acid.",
      ],
      examTips: [
        "Aldehyde C=O is at the end of the chain (has H); ketone C=O is in the middle.",
        "Ester –COO– vs acid –COOH: check for the H.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "functional-groups.p-cho",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The functional group –CHO is found in",
      "options": [
        {
          "text": "ketones",
          "feedback": "Ketones have C=O between two carbons."
        },
        {
          "text": "alcohols",
          "feedback": "They have –OH."
        },
        {
          "text": "carboxylic acids",
          "feedback": "They have –COOH."
        },
        {
          "text": "aldehydes",
          "correct": true,
          "feedback": "As in ethanal, CH₃CHO."
        }
      ]
    },
    {
      "id": "functional-groups.p-identify",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name the functional groups present in (i) $\\ce{HOCH2CH2COOH}$ and (ii) $\\ce{CH3CONH2}$.",
      "modelAnswer": "(i) The first compound contains an alcohol group (–OH) and a carboxylic acid group (–COOH).\n(ii) The second compound contains an amide group (–CONH₂); it is ethanamide."
    },
    {
      "id": "functional-groups.p-homologous",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What is a homologous series? Give three of its characteristics.",
      "modelAnswer": "A homologous series is a family of compounds with the same functional group, in which each member differs from the next by a $\\ce{CH2}$ unit.\nAll members can be written with a general formula, such as $\\ce{C_nH_{2n+1}OH}$ for alcohols, and have similar chemical properties.\nTheir physical properties, such as boiling point, change gradually as the molar mass increases."
    },
    {
      "id": "functional-groups.p-case-groups",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Organic compounds are grouped by their functional groups: alcohols (–OH), aldehydes (–CHO), ketones (C=O between two carbons), carboxylic acids (–COOH), amines (–NH₂) and others. Compounds with the same group react in similar ways.",
      "parts": [
        {
          "kind": "mcq",
          "id": "functional-groups.p-case-groups-1",
          "question": "$\\ce{CH3COCH3}$ belongs to the",
          "options": [
            {
              "text": "alcohols",
              "feedback": "There's no –OH."
            },
            {
              "text": "ketones",
              "correct": true,
              "feedback": "C=O between two carbons."
            },
            {
              "text": "aldehydes",
              "feedback": "Aldehydes have H on the C=O carbon."
            },
            {
              "text": "carboxylic acids",
              "feedback": "There's no –COOH."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "functional-groups.p-case-groups-2",
          "question": "$\\ce{CH3CH2NH2}$ is",
          "options": [
            {
              "text": "a nitrile",
              "feedback": "Nitriles have –C≡N."
            },
            {
              "text": "an alcohol",
              "feedback": "It has –NH₂."
            },
            {
              "text": "an amine",
              "correct": true,
              "feedback": "It has –NH₂."
            },
            {
              "text": "an amide",
              "feedback": "Amides have –CONH₂."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "functional-groups.p-case-groups-3",
          "question": "The functional group in $\\ce{CH3COOCH3}$ is",
          "options": [
            {
              "text": "a ketone",
              "feedback": "It has –COO–."
            },
            {
              "text": "an ether",
              "feedback": "Ethers have C–O–C only."
            },
            {
              "text": "a carboxylic acid",
              "feedback": "There's no O–H."
            },
            {
              "text": "an ester",
              "correct": true,
              "feedback": "–COO– between two carbon groups."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "functional-groups.p-case-groups-4",
          "question": "The general formula of the alcohol series is",
          "options": [
            {
              "text": "$\\ce{C_nH_{2n+2}}$",
              "feedback": "That's alkanes."
            },
            {
              "text": "$\\ce{C_nH_{2n-2}}$",
              "feedback": "That's alkynes."
            },
            {
              "text": "$\\ce{C_nH_{2n}}$",
              "feedback": "That's alkenes."
            },
            {
              "text": "$\\ce{C_nH_{2n+1}OH}$",
              "correct": true,
              "feedback": "Like CH₃OH, C₂H₅OH."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
