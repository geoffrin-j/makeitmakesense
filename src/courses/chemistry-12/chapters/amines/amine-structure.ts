import type { Topic } from "../../schema";
import { ar } from "../shared";

export const amineStructure: Topic = {
  id: "amine-structure",
  title: "Structure and classification",
  summary: "Replace the hydrogens of ammonia one by one with alkyl or aryl groups and you get primary, secondary and tertiary amines. The nitrogen keeps its lone pair, which explains almost everything amines do.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Adrenaline, the antihistamine in cold tablets, and the dyes in many clothes all contain nitrogen bonded to carbon: they are amines or come from them."],
      question: {
        kind: "mcq",
        id: "amine-structure.what",
        question: "How are amines related to ammonia?",
        options: [
          {
            text: "They are derived from NH₃ by replacing one, two or three hydrogens with alkyl or aryl groups",
            correct: true,
            feedback: "Yes. RNH₂, R₂NH and R₃N.",
          },
          { text: "They contain an –NO₂ group", feedback: "That's a nitro compound." },
          { text: "They are ammonium salts", feedback: "Salts are ionic; amines are covalent." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Classification of amines",
      statement:
        "Replacing **one** hydrogen of NH₃ gives a **primary (1°)** amine, RNH₂; **two**, a **secondary (2°)** amine, R₂NH (or RNHR′); **three**, a **tertiary (3°)** amine, R₃N. Amines are **simple** if all groups are the same and **mixed** if they differ. They are **aliphatic** (alkyl groups, e.g. CH₃NH₂) or **aromatic** (–NH₂ on a benzene ring, e.g. aniline, C₆H₅NH₂).",
    },
    {
      type: "chat",
      messages: [
        "Like ammonia, the nitrogen in amines is **sp³ hybridised** and **trivalent**, with a **lone pair** in the fourth orbital. So amines are **pyramidal**.",
        "The C–N–E angle (E = C or H) is slightly less than 109.5° because of the lone pair: in trimethylamine it is **108°**.",
      ],
    },
    {
      type: "predict",
      messages: ["(CH₃)₂NH: the nitrogen carries two methyl groups and one hydrogen."],
      question: {
        kind: "mcq",
        id: "amine-structure.class",
        question: "This amine is",
        options: [
          { text: "secondary", correct: true, feedback: "Two H atoms of NH₃ replaced." },
          { text: "primary", feedback: "A primary amine has –NH₂." },
          { text: "tertiary", feedback: "That would have no N–H." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"(CH₃)₃C–NH₂ is a tertiary amine because the carbon is tertiary.\""],
      question: {
        kind: "mcq",
        id: "amine-structure.tbutyl",
        question: "What is it really?",
        options: [
          {
            text: "A primary amine: amines are classified by groups on nitrogen, not on carbon",
            correct: true,
            feedback: "Yes. It has –NH₂, so it is 1° (2-methylpropan-2-amine).",
          },
          { text: "A tertiary amine", feedback: "Unlike alcohols, amines are classified at the nitrogen." },
          { text: "A secondary amine", feedback: "Only one group on N." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Classify: (a) C₂H₅NH₂; (b) (C₂H₅)₂NH; (c) (CH₃)₂NC₂H₅; (d) C₆H₅NHCH₃; (e) C₆H₅CH₂NH₂.",
      steps: [
        "(a) One group on N: primary, aliphatic.",
        "(b) Two: secondary, simple.",
        "(c) Three: tertiary, mixed.",
        "(d) Two (one aryl, one alkyl): secondary, aromatic (N-methylaniline). (e) One group (benzyl) on N: primary; it's an aliphatic amine because –NH₂ is on CH₂, not the ring.",
      ],
      answer: "1°; 2°; 3°; 2°; 1° (benzylamine is not an aryl amine).",
    },
    {
      type: "explain-it",
      id: "amine-structure.explain",
      prompt: "Describe the structure of amines and explain how they are classified.",
      modelAnswer:
        "Amines are derivatives of ammonia in which one or more hydrogen atoms are replaced by alkyl or aryl groups. The nitrogen atom is sp³-hybridised: three of its orbitals form σ bonds to hydrogen or carbon, and the fourth holds a lone pair, so amines are pyramidal; the bond angle is slightly less than tetrahedral (108° in trimethylamine) because of lone pair repulsion. Amines are classified as primary (RNH₂), secondary (R₂NH) or tertiary (R₃N) according to whether one, two or three hydrogens of ammonia have been replaced. They are simple when all the groups are the same and mixed when they differ, and aliphatic or aromatic depending on whether nitrogen is bonded to alkyl groups or to an aromatic ring.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "amine-structure.exam-hyb",
          question: "What is the hybridisation of nitrogen in amines?",
          modelAnswer: "sp³ (with a lone pair in one orbital), giving a pyramidal shape.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "amine-structure.exam-ar",
          question:
            "**Assertion (A):** Amines are pyramidal in shape.\n**Reason (R):** Nitrogen in amines is sp³ hybridised with a lone pair.",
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
          id: "amine-structure.exam-angle",
          question: "Why is the C–N–C bond angle in trimethylamine (108°) less than the tetrahedral angle?",
          modelAnswer: "Nitrogen is sp³ hybridised with one lone pair and three bonding pairs.\nLone pair–bond pair repulsion is stronger than bond pair–bond pair repulsion, so the bond angle is squeezed below 109.5°.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "amine-structure.exam-c3",
          question: "How many isomeric amines have the formula C₃H₉N?",
          options: [
            { text: "4", correct: true, feedback: "Propan-1-amine, propan-2-amine, N-methylethanamine, N,N-dimethylmethanamine." },
            { text: "2", feedback: "Include secondary and tertiary isomers." },
            { text: "3", feedback: "There's also a tertiary amine." },
            { text: "5", feedback: "Only four." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Amine", meaning: "A derivative of ammonia in which one or more H atoms are replaced by alkyl or aryl groups." },
        { term: "Primary / secondary / tertiary amine", meaning: "RNH₂ / R₂NH / R₃N: one, two or three H of NH₃ replaced." },
      ],
      points: [
        "N is sp³ with a lone pair: pyramidal; C–N–C angle 108° in (CH₃)₃N.",
        "Simple (same groups) or mixed (different groups); aliphatic or aromatic (–NH₂ on ring).",
        "Classify at nitrogen: (CH₃)₃CNH₂ is primary; C₆H₅CH₂NH₂ is aliphatic.",
      ],
      mistakes: ["Don't classify amines by the carbon (as for alcohols)."],
      examTips: ["Count the groups on nitrogen."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "amine-structure.p-secondary",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a secondary amine?",
      "options": [
        {
          "text": "CH₃NH₂",
          "feedback": "Primary."
        },
        {
          "text": "(CH₃)₃N",
          "feedback": "Tertiary."
        },
        {
          "text": "(CH₃)₂NH",
          "correct": true,
          "feedback": "Two groups on N."
        },
        {
          "text": "(CH₃)₃CNH₂",
          "feedback": "Primary: classify at N."
        }
      ]
    },
    {
      "id": "amine-structure.p-classes",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Classify these amines as primary, secondary or tertiary: (a) C₆H₅NHCH₃, (b) (C₂H₅)₃N, (c) (CH₃)₂CHNH₂.",
      "modelAnswer": "(a) N-Methylaniline, C₆H₅NHCH₃, has two groups on nitrogen: secondary.\n(b) Triethylamine, (C₂H₅)₃N, has three groups on nitrogen: tertiary.\n(c) Propan-2-amine, (CH₃)₂CHNH₂, has one group on nitrogen: primary."
    },
    {
      "id": "amine-structure.p-c4-isomers",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Write the structures of all the primary amines of formula C₄H₁₁N, with their IUPAC names.",
      "modelAnswer": "CH₃CH₂CH₂CH₂NH₂ is butan-1-amine, and CH₃CH₂CH(NH₂)CH₃ is butan-2-amine.\n(CH₃)₂CHCH₂NH₂ is 2-methylpropan-1-amine.\n(CH₃)₃CNH₂ is 2-methylpropan-2-amine."
    },
    {
      "id": "amine-structure.p-c3h9n",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many amines (all classes) have the formula C₃H₉N?",
      "options": [
        {
          "text": "3",
          "feedback": "Count again."
        },
        {
          "text": "2",
          "feedback": "More."
        },
        {
          "text": "5",
          "feedback": "Four."
        },
        {
          "text": "4",
          "correct": true,
          "feedback": "Two primary, one secondary, one tertiary."
        }
      ]
    },
  ],
  // practice-bank:end
};
