import type { Topic } from "../../schema";
import { ar } from "../shared";

export const isomerism: Topic = {
  id: "isomerism",
  title: "Isomerism",
  summary: "Same atoms, different arrangements, different compounds. Pentane alone has three.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Ethanol ($\\ce{CH3CH2OH}$) and dimethyl ether ($\\ce{CH3OCH3}$) are both $\\ce{C2H6O}$, but one boils at 78 °C and the other at −24 °C."],
      question: {
        kind: "mcq",
        id: "isomerism.term",
        question: "What are such compounds called?",
        options: [
          { text: "Isomers", correct: true, feedback: "Yes. Same molecular formula, different structures and properties." },
          { text: "Isotopes", feedback: "Isotopes are atoms with different neutrons. These are whole molecules with different arrangements." },
          { text: "Homologues", feedback: "Homologues differ by –CH₂–. These have exactly the same formula." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Types of structural isomerism",
      statement:
        "**Chain:** different carbon skeletons (pentane, 2-methylbutane, 2,2-dimethylpropane). **Position:** same skeleton, functional group or substituent in a different position (propan-1-ol, propan-2-ol). **Functional group:** different functional groups (ethanol and dimethyl ether; propanal and propanone). **Metamerism:** different alkyl groups on either side of the functional group ($\\ce{C2H5OC2H5}$ and $\\ce{CH3OC3H7}$).",
    },
    {
      type: "predict",
      messages: ["$\\ce{C5H12}$: try every way to arrange five carbons."],
      question: {
        kind: "mcq",
        id: "isomerism.pentane",
        question: "How many chain isomers are there?",
        options: [
          { text: "3", correct: true, feedback: "Yes. n-Pentane, 2-methylbutane (isopentane) and 2,2-dimethylpropane (neopentane)." },
          { text: "2", feedback: "Don't forget neopentane: four methyls around one central carbon." },
          { text: "5", feedback: "Some drawings that look different are the same molecule. There are only 3." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Stereoisomers** have the same atoms bonded in the same order, but a different arrangement in space. They come in two types: geometrical (cis/trans, which you'll meet with alkenes) and optical.",
      ],
    },
    {
      type: "trap",
      messages: ["But-1-ene ($\\ce{CH2=CHCH2CH3}$) and but-2-ene ($\\ce{CH3CH=CHCH3}$)."],
      question: {
        kind: "mcq",
        id: "isomerism.butene",
        question: "What type of isomers are they?",
        options: [
          { text: "Chain isomers", feedback: "Both have the same straight 4-carbon chain. Only the double bond moves." },
          { text: "Position isomers", correct: true, feedback: "Yes. Same chain, double bond in a different position." },
          { text: "Functional isomers", feedback: "Both are alkenes with the same functional group." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Two more kinds of structural isomerism. **Metamerism:** different alkyl groups on either side of the same functional group, e.g. diethyl ether ($\\ce{C2H5OC2H5}$) and methyl propyl ether ($\\ce{CH3OC3H7}$).",
        "And all these structural isomers differ in how atoms are **connected**, unlike stereoisomers, which differ only in their arrangement in space.",
      ],
    },
    {
      type: "worked",
      problem: "Write all the structural isomers of $\\ce{C3H8O}$ and say how they are related.",
      steps: [
        "Alcohols: the –OH can sit on an end carbon or the middle one: $\\ce{CH3CH2CH2OH}$ (propan-1-ol) and $\\ce{CH3CH(OH)CH3}$ (propan-2-ol). These two are **position isomers**.",
        "Ether: the O can sit between carbons instead: $\\ce{CH3OCH2CH3}$ (methoxyethane).",
        "The ether and either alcohol have different functional groups: **functional group isomers**.",
      ],
      answer: "Three isomers: propan-1-ol, propan-2-ol (position isomers), and methoxyethane (a functional group isomer of both).",
    },
    {
      type: "explain-it",
      id: "isomerism.explain-functional",
      prompt: "Explain functional group isomerism with an example.",
      modelAnswer:
        "Functional group isomers have the same molecular formula but different functional groups, so they belong to different classes of compounds. For example, C₃H₆O can be propanal (CH₃CH₂CHO, an aldehyde) or propanone (CH₃COCH₃, a ketone). They have different chemical properties.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "isomerism.exam-metamerism",
          question: "Define metamerism with one example.",
          modelAnswer: "Isomerism due to different alkyl groups on either side of a functional group, e.g. C₂H₅OC₂H₅ (ethoxyethane) and CH₃OC₃H₇ (1-methoxypropane).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "isomerism.exam-ar-functional",
          question:
            "**Assertion (A):** Ethanol and dimethyl ether are functional group isomers.\n**Reason (R):** They have the same molecular formula but different functional groups.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "isomerism.exam-c3h7cl",
          question: "Write the structures and names of the position isomers of $\\ce{C3H7Cl}$.",
          modelAnswer: "1-Chloropropane: CH₃CH₂CH₂Cl.\n2-Chloropropane: CH₃CHClCH₃.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "isomerism.exam-ethers",
          question: "$\\ce{CH3OC3H7}$ and $\\ce{C2H5OC2H5}$ are:",
          options: [
            { text: "Metamers", correct: true, feedback: "Yes. Same ether group, different alkyl groups on each side." },
            { text: "Chain isomers", feedback: "The difference is in the alkyl groups around the O, which is metamerism." },
            { text: "Functional isomers", feedback: "Both are ethers: same functional group." },
            { text: "Not isomers", feedback: "Both are C₄H₁₀O, so they are isomers." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Isomers", meaning: "Compounds with the same molecular formula but different structures/properties." },
        { term: "Structural isomers", meaning: "Differ in the order in which atoms are bonded." },
        { term: "Stereoisomers", meaning: "Same bonding order, different arrangement in space (geometrical and optical)." },
      ],
      points: [
        "Chain: C₅H₁₂ has 3 (n-pentane, isopentane, neopentane).",
        "Position: propan-1-ol / propan-2-ol; but-1-ene / but-2-ene.",
        "Functional: ethanol / dimethyl ether; propanal / propanone.",
        "Metamerism: C₂H₅OC₂H₅ / CH₃OC₃H₇.",
      ],
      mistakes: [
        "Don't call compounds isomers without checking the molecular formula.",
        "Don't confuse chain and position isomerism.",
      ],
      examTips: [
        "Check the molecular formula is identical before calling compounds isomers.",
        "Name the type of isomerism, then give the reason.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "isomerism.p-ar-ether",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Ethanol and methoxymethane have the same molecular formula.\n**Reason (R):** Ethanol and methoxymethane have different functional groups.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but having different groups doesn't explain why the formulas are the same."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "isomerism.p-pentanes",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the structures and IUPAC names of the three isomers of $\\ce{C5H12}$. What type of isomerism do they show?",
      "modelAnswer": "Pentane, $\\ce{CH3CH2CH2CH2CH3}$, has all five carbons in a straight chain.\n2-Methylbutane, $\\ce{CH3CH(CH3)CH2CH3}$, and 2,2-dimethylpropane, $\\ce{C(CH3)4}$, have branched chains.\nThey have the same molecular formula but different carbon skeletons, so they are chain isomers."
    },
    {
      "id": "isomerism.p-structural-types",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Name four types of structural isomerism and give one pair of examples for each. What do all structural isomers have in common?",
      "modelAnswer": "Chain isomerism: different carbon skeletons, for example butane and 2-methylpropane.\nPosition isomerism: the same group in a different position, for example propan-1-ol and propan-2-ol.\nFunctional group isomerism: different functional groups, for example ethanol and methoxymethane.\nMetamerism: different alkyl groups on either side of the same functional group, for example ethoxyethane and methoxypropane.\nAll structural isomers have the same molecular formula but different structural formulas."
    },
    {
      "id": "isomerism.p-ar-butane",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Butane and 2-methylpropane are chain isomers.\n**Reason (R):** They have the same molecular formula but different carbon skeletons.",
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
      "id": "isomerism.p-c3h7cl",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Write the structures and names of the isomers of $\\ce{C3H7Cl}$. What type of isomerism do they show?",
      "modelAnswer": "The two isomers are 1-chloropropane, $\\ce{CH3CH2CH2Cl}$, and 2-chloropropane, $\\ce{CH3CHClCH3}$.\nThey differ only in the position of the chlorine atom on the same chain, so they are position isomers."
    },
    {
      "id": "isomerism.p-case-c4h10o",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The formula $\\ce{C4H10O}$ fits several alcohols and ethers, including butan-1-ol, butan-2-ol, 2-methylpropan-2-ol, ethoxyethane ($\\ce{C2H5OC2H5}$) and 1-methoxypropane ($\\ce{CH3OCH2CH2CH3}$).",
      "parts": [
        {
          "kind": "mcq",
          "id": "isomerism.p-case-c4h10o-1",
          "question": "Butan-1-ol and ethoxyethane are",
          "options": [
            {
              "text": "functional group isomers",
              "correct": true,
              "feedback": "An alcohol and an ether."
            },
            {
              "text": "identical",
              "feedback": "They're different compounds."
            },
            {
              "text": "chain isomers",
              "feedback": "Their functional groups differ."
            },
            {
              "text": "position isomers",
              "feedback": "Their functional groups differ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "isomerism.p-case-c4h10o-2",
          "question": "Ethoxyethane and 1-methoxypropane are",
          "options": [
            {
              "text": "chain isomers",
              "feedback": "It's metamerism."
            },
            {
              "text": "metamers",
              "correct": true,
              "feedback": "Different alkyl groups around the same –O–."
            },
            {
              "text": "functional isomers",
              "feedback": "Both are ethers."
            },
            {
              "text": "position isomers",
              "feedback": "It's metamerism."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "isomerism.p-case-c4h10o-3",
          "question": "Butan-1-ol and butan-2-ol are",
          "options": [
            {
              "text": "metamers",
              "feedback": "That's for ethers and similar."
            },
            {
              "text": "position isomers",
              "correct": true,
              "feedback": "OH on a different carbon."
            },
            {
              "text": "chain isomers",
              "feedback": "Same chain, different position."
            },
            {
              "text": "functional isomers",
              "feedback": "Both are alcohols."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "isomerism.p-case-c4h10o-4",
          "question": "Butan-1-ol and 2-methylpropan-2-ol differ in",
          "options": [
            {
              "text": "only their molecular formula",
              "feedback": "It's the same."
            },
            {
              "text": "only the functional group",
              "feedback": "Both are alcohols."
            },
            {
              "text": "nothing",
              "feedback": "Their structures differ."
            },
            {
              "text": "both the chain and the OH position",
              "correct": true,
              "feedback": "A straight chain vs a branched one."
            }
          ]
        }
      ]
    },
    {
      "id": "isomerism.p-c4h9cl",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many structural isomers does $\\ce{C4H9Cl}$ have?",
      "options": [
        {
          "text": "4",
          "correct": true,
          "feedback": "1- and 2-chlorobutane, 1-chloro-2-methylpropane, 2-chloro-2-methylpropane."
        },
        {
          "text": "2",
          "feedback": "Consider branched chains too."
        },
        {
          "text": "3",
          "feedback": "There are four."
        },
        {
          "text": "5",
          "feedback": "There are four."
        }
      ]
    },
    {
      "id": "isomerism.p-metamers",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "What is metamerism? Give two metamers of formula $\\ce{C4H10O}$.",
      "modelAnswer": "Metamerism is isomerism caused by different alkyl groups on either side of the same functional group, such as –O– or –CO–.\nEthoxyethane ($\\ce{C2H5OC2H5}$) and 1-methoxypropane ($\\ce{CH3OCH2CH2CH3}$) are metamers of formula $\\ce{C4H10O}$."
    },
    {
      "id": "isomerism.p-c4h10o-all",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write the structures and IUPAC names of all the isomers of $\\ce{C4H10O}$ (four alcohols and three ethers), and name the types of isomerism they show.",
      "modelAnswer": "The straight-chain alcohols are butan-1-ol, $\\ce{CH3CH2CH2CH2OH}$, and butan-2-ol, $\\ce{CH3CH(OH)CH2CH3}$.\nThe branched alcohols are 2-methylpropan-1-ol, $\\ce{(CH3)2CHCH2OH}$, and 2-methylpropan-2-ol, $\\ce{(CH3)3COH}$.\nThe ethers are 1-methoxypropane, $\\ce{CH3OCH2CH2CH3}$, 2-methoxypropane, $\\ce{CH3OCH(CH3)2}$, and ethoxyethane, $\\ce{C2H5OC2H5}$.\nAmong the alcohols there is chain and position isomerism, and among the ethers there is metamerism.\nAny alcohol and any ether are functional group isomers, since all seven share the formula $\\ce{C4H10O}$."
    },
  ],
  // practice-bank:end
};
