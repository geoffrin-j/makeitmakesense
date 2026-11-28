import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alcoholClassification: Topic = {
  id: "alcohol-classification",
  title: "Classification and naming",
  summary: "Put an –OH on an alkane and you get an alcohol; on a benzene ring, a phenol; swap the H of –OH for an alkyl group and you get an ether.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Hand sanitiser (ethanol), the antiseptic in Dettol-style liquids (a chlorinated phenol), and the old surgical anaesthetic ether all contain oxygen bonded to carbon."],
      question: {
        kind: "mcq",
        id: "alcohol-classification.three",
        question: "What decides whether an –OH compound is an alcohol or a phenol?",
        options: [
          {
            text: "Whether the –OH is on an sp³ carbon (alcohol) or directly on an aromatic ring carbon (phenol)",
            correct: true,
            feedback: "Yes. C₆H₅CH₂OH is an alcohol (benzyl alcohol); C₆H₅OH is a phenol.",
          },
          { text: "Whether it contains a benzene ring anywhere", feedback: "Benzyl alcohol has a ring but is an alcohol: its –OH is on a CH₂." },
          { text: "Whether it dissolves in water", feedback: "Solubility doesn't define the class." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Alcohols** and **phenols** contain –OH; **ethers** contain C–O–C. Alcohols are classed as **mono-, di-, tri-** or **polyhydric** by the number of –OH groups (ethane-1,2-diol is dihydric; glycerol is trihydric).",
        "In compounds with an **sp³ C–OH** bond: **primary (1°)**, **secondary (2°)** or **tertiary (3°)** alcohols by how many carbons are on the carbinol carbon; **allylic** alcohols (–OH on the sp³ carbon next to C=C) and **benzylic** alcohols (next to a ring).",
        "**Vinylic alcohols** have –OH on a C=C carbon (sp²). Ethers are **symmetrical** (both groups the same, e.g. C₂H₅OC₂H₅) or **unsymmetrical (mixed)** (e.g. C₂H₅OCH₃, C₆H₅OCH₃).",
      ],
    },
    {
      type: "name-it",
      term: "IUPAC names",
      statement:
        "**Alcohols**: replace the final 'e' of the alkane with **'ol'**, numbering the chain so the –OH carbon gets the lowest number: $\\ce{CH3CH(OH)CH3}$ is propan-2-ol; $\\ce{(CH3)3COH}$ is 2-methylpropan-2-ol; glycerol is propane-1,2,3-triol. **Phenols**: C₆H₅OH is phenol; methylphenols are cresols (2-methylphenol = o-cresol); benzene-1,2-diol is catechol, benzene-1,3-diol resorcinol, benzene-1,4-diol hydroquinone (quinol). **Ethers**: the smaller group with oxygen is the **alkoxy** prefix: $\\ce{CH3OC2H5}$ is methoxyethane; $\\ce{C6H5OCH3}$ is methoxybenzene (anisole).",
    },
    {
      type: "predict",
      messages: ["$\\ce{(CH3)2CHCH2OH}$: the –OH carbon is attached to one other carbon."],
      question: {
        kind: "mcq",
        id: "alcohol-classification.primary",
        question: "Name and class?",
        options: [
          { text: "2-Methylpropan-1-ol, a primary alcohol", correct: true, feedback: "Yes. The carbinol carbon has one carbon attached." },
          { text: "2-Methylpropan-2-ol, a tertiary alcohol", feedback: "That's (CH₃)₃COH." },
          { text: "Butan-2-ol, a secondary alcohol", feedback: "The chain is branched and the –OH is on C-1." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student calls C₆H₅CH₂OH a phenol because it contains a benzene ring."],
      question: {
        kind: "mcq",
        id: "alcohol-classification.benzyl",
        question: "What is it really?",
        options: [
          {
            text: "A primary benzylic alcohol: phenylmethanol",
            correct: true,
            feedback: "Yes. Its –OH is on the sp³ CH₂, not on the ring.",
          },
          { text: "A phenol", feedback: "A phenol needs –OH directly on a ring carbon." },
          { text: "An ether", feedback: "Ethers have C–O–C; this has C–O–H." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Name and classify: (a) $\\ce{CH3CH(OH)CH2CH3}$; (b) $\\ce{CH2=CHCH2OH}$; (c) $\\ce{C2H5OC2H5}$; (d) $\\ce{CH3CH2CH(CH3)OCH3}$.",
      steps: [
        "(a) Butan-2-ol: a secondary alcohol.",
        "(b) Prop-2-en-1-ol: an allylic, primary alcohol (–OH on C-1, next to the C=C).",
        "(c) Ethoxyethane (diethyl ether): a symmetrical ether.",
        "(d) Longest chain with the larger group: butane; methoxy on C-2: 2-methoxybutane, an unsymmetrical ether.",
      ],
      answer: "Butan-2-ol (2°); prop-2-en-1-ol (allylic 1°); ethoxyethane; 2-methoxybutane.",
    },
    {
      type: "explain-it",
      id: "alcohol-classification.explain",
      prompt: "Classify alcohols on the basis of the hybridisation of the carbon bearing –OH, and distinguish symmetrical from unsymmetrical ethers, with examples.",
      modelAnswer:
        "Alcohols with the –OH on an sp³ carbon are divided into primary, secondary and tertiary alcohols according to whether one, two or three carbon atoms are attached to the carbinol carbon (ethanol, propan-2-ol, 2-methylpropan-2-ol). Allylic alcohols have –OH on the sp³ carbon next to a C=C (prop-2-en-1-ol) and benzylic alcohols have it next to an aromatic ring (phenylmethanol). Compounds with –OH on an sp² carbon are vinylic alcohols (on a C=C) or phenols (on an aromatic ring). Ethers are symmetrical when both groups on oxygen are the same, as in ethoxyethane, and unsymmetrical when they differ, as in methoxyethane or anisole.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alcohol-classification.exam-name",
          question: "Write the IUPAC name of (CH₃)₂CHCH₂CH(OH)CH₃.",
          modelAnswer: "4-Methylpentan-2-ol.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alcohol-classification.exam-ar",
          question:
            "**Assertion (A):** Phenylmethanol is classified as an alcohol, not a phenol.\n**Reason (R):** In phenylmethanol the –OH group is attached to an sp³-hybridised carbon.",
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
          id: "alcohol-classification.exam-diols",
          question: "Give the common and IUPAC names of the three benzenediols.",
          modelAnswer: "Benzene-1,2-diol is catechol and benzene-1,3-diol is resorcinol.\nBenzene-1,4-diol is hydroquinone (quinol).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alcohol-classification.exam-anisole",
          question: "The IUPAC name of anisole is",
          options: [
            { text: "methoxybenzene", correct: true, feedback: "C₆H₅OCH₃." },
            { text: "phenoxymethane", feedback: "The bigger group (benzene) is the parent." },
            { text: "methylphenol", feedback: "That's a cresol, with –OH." },
            { text: "benzyl methyl ether", feedback: "That's C₆H₅CH₂OCH₃." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Alcohol", meaning: "A compound with –OH bonded to an sp³ carbon." },
        { term: "Phenol", meaning: "A compound with –OH bonded directly to an aromatic ring carbon." },
        { term: "Ether", meaning: "A compound R–O–R′ with oxygen bonded to two carbon groups." },
      ],
      points: [
        "Mono-, di-, tri-, polyhydric by number of –OH.",
        "sp³ C–OH: 1°, 2°, 3°; allylic; benzylic. sp² C–OH: vinylic alcohols, phenols.",
        "Naming: alkan-n-ol (propan-2-ol); phenol, cresols, catechol (1,2), resorcinol (1,3), hydroquinone (1,4).",
        "Ethers: alkoxy prefix on the larger group: methoxyethane, methoxybenzene (anisole); symmetrical or unsymmetrical.",
      ],
      mistakes: ["Benzyl alcohol is not a phenol.", "In ethers, the smaller group becomes the alkoxy prefix."],
      examTips: ["Number the chain from the end nearer the –OH."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alcohol-classification.p-phenol-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which compound is a phenol?",
      "options": [
        {
          "text": "CH₃OH",
          "feedback": "An alcohol."
        },
        {
          "text": "C₆H₅CH₂OH",
          "feedback": "–OH on CH₂: an alcohol."
        },
        {
          "text": "C₆H₅OH",
          "correct": true,
          "feedback": "–OH directly on the ring."
        },
        {
          "text": "C₆H₅OCH₃",
          "feedback": "That's an ether (anisole)."
        }
      ]
    },
    {
      "id": "alcohol-classification.p-classify",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Classify as primary, secondary or tertiary: (a) CH₃CH(OH)CH₃, (b) (CH₃)₃COH, (c) CH₃CH₂CH₂OH, (d) C₆H₅CH(OH)CH₃.",
      "modelAnswer": "(a) Propan-2-ol is secondary and (b) 2-methylpropan-2-ol is tertiary.\n(c) Propan-1-ol is primary and (d) 1-phenylethanol is a secondary (benzylic) alcohol."
    },
    {
      "id": "alcohol-classification.p-c4-alcohols",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many structurally isomeric alcohols have the formula C₄H₁₀O?",
      "options": [
        {
          "text": "7",
          "feedback": "7 includes the three ethers."
        },
        {
          "text": "4",
          "correct": true,
          "feedback": "Butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol."
        },
        {
          "text": "3",
          "feedback": "Count both skeletons."
        },
        {
          "text": "2",
          "feedback": "There are more."
        }
      ]
    },
  ],
  // practice-bank:end
};
