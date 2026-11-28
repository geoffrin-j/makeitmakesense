import type { Topic } from "../../schema";
import { ar } from "../shared";

export const amineNaming: Topic = {
  id: "amine-naming",
  title: "Naming amines",
  summary: "Ethylamine or ethanamine? N-methyl or 2-methyl? Common names list the groups; IUPAC names replace the 'e' of the alkane with 'amine' and use N- for groups on nitrogen.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A bottle is labelled 'N,N-dimethylmethanamine'. Its common name is trimethylamine."],
      question: {
        kind: "mcq",
        id: "amine-naming.n",
        question: "What does 'N,N-dimethyl' mean?",
        options: [
          {
            text: "Two methyl groups are attached to the nitrogen atom",
            correct: true,
            feedback: "Yes. N- shows a substituent on nitrogen, not on a carbon.",
          },
          { text: "Two methyl groups on carbon 1", feedback: "That would use numbers, not N." },
          { text: "Two nitrogen atoms", feedback: "There's one nitrogen." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Common names**: name the alkyl groups attached to nitrogen in one word ending in **-amine**: methylamine (CH₃NH₂), dimethylamine, ethylmethylamine, trimethylamine.",
        "**IUPAC names**: amines are **alkanamines**: replace the final 'e' of the alkane with **'amine'**: CH₃NH₂ is methanamine; CH₃CH₂NH₂ ethanamine; CH₃CH(NH₂)CH₃ propan-2-amine. For secondary and tertiary amines, the **largest** group gives the parent name, and the others are **N-substituents**: (CH₃)₂NH is N-methylmethanamine; (CH₃)₂NCH₂CH₃ is N,N-dimethylethanamine.",
      ],
    },
    {
      type: "name-it",
      term: "Aryl amines and diamines",
      statement:
        "C₆H₅NH₂ is **aniline** (IUPAC: **benzenamine**); substituted anilines are named as benzenamines: p-toluidine is 4-methylbenzenamine; C₆H₅N(CH₃)₂ is N,N-dimethylbenzenamine. With more than one –NH₂, keep the 'e' and add di-, tri-: H₂N–CH₂CH₂–NH₂ is **ethane-1,2-diamine**; H₂N(CH₂)₆NH₂ is hexane-1,6-diamine.",
    },
    {
      type: "predict",
      messages: ["CH₃CH₂CH₂NHCH₃."],
      question: {
        kind: "mcq",
        id: "amine-naming.name",
        question: "Its IUPAC name is",
        options: [
          { text: "N-methylpropan-1-amine", correct: true, feedback: "Propyl is the larger group; methyl is on N." },
          { text: "N-propylmethanamine", feedback: "The larger group (propyl) is the parent." },
          { text: "butan-1-amine", feedback: "It's a secondary amine, not a C₄ primary one." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student names CH₃CH(CH₃)NH₂ as 'isopropanamine'."],
      question: {
        kind: "mcq",
        id: "amine-naming.iupac",
        question: "What is the IUPAC name?",
        options: [
          { text: "Propan-2-amine", correct: true, feedback: "–NH₂ on C-2 of propane. (Common name: isopropylamine.)" },
          { text: "2-Methylethanamine", feedback: "The longest chain has three carbons." },
          { text: "N-methylethanamine", feedback: "That's CH₃NHCH₂CH₃, a secondary amine." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give IUPAC names: (a) (CH₃CH₂)₂NH; (b) (CH₃)₃N; (c) C₆H₅NHCH₃; (d) H₂NCH₂CH₂CH₂NH₂.",
      steps: [
        "(a) Two ethyls: N-ethylethanamine (diethylamine).",
        "(b) Three methyls: N,N-dimethylmethanamine (trimethylamine).",
        "(c) N-methylbenzenamine (N-methylaniline).",
        "(d) Propane-1,3-diamine.",
      ],
      answer: "N-ethylethanamine; N,N-dimethylmethanamine; N-methylbenzenamine; propane-1,3-diamine.",
    },
    {
      type: "explain-it",
      id: "amine-naming.explain",
      prompt: "Explain the IUPAC rules for naming primary, secondary and tertiary amines, with an example of each.",
      modelAnswer:
        "In IUPAC names, amines are named as alkanamines by replacing the final 'e' of the parent alkane with 'amine', and numbering the chain to give the carbon carrying –NH₂ the lowest number; for example CH₃CH(NH₂)CH₃ is propan-2-amine, a primary amine. For secondary and tertiary amines the largest alkyl group gives the parent name, and the smaller groups on nitrogen are given as N-substituents: CH₃NHC₂H₅ is N-methylethanamine (secondary) and (CH₃)₂NC₂H₅ is N,N-dimethylethanamine (tertiary). Aromatic amines are named as benzenamines; aniline is benzenamine.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "amine-naming.exam-aniline",
          question: "What is the IUPAC name of aniline?",
          modelAnswer: "Benzenamine.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "amine-naming.exam-ar",
          question:
            "**Assertion (A):** (CH₃)₂NH is named N-methylmethanamine.\n**Reason (R):** In secondary amines, a substituent on nitrogen is shown by the prefix N-.",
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
          id: "amine-naming.exam-two",
          question: "Write the structures of (a) N,N-diethylethanamine and (b) 4-nitrobenzenamine.",
          modelAnswer: "(a) N,N-Diethylethanamine is (C₂H₅)₃N, triethylamine.\n(b) 4-Nitrobenzenamine is p-nitroaniline, O₂N–C₆H₄–NH₂ with the groups para.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "amine-naming.exam-diamine",
          question: "The IUPAC name of H₂N(CH₂)₆NH₂ (used to make nylon) is",
          options: [
            { text: "hexane-1,6-diamine", correct: true, feedback: "Keep the 'e' before 'diamine'." },
            { text: "hexan-1,6-amine", feedback: "Use 'diamine'." },
            { text: "hexamethylamine", feedback: "Not IUPAC." },
            { text: "1,6-diaminohexanamine", feedback: "No." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Common: alkyl groups + amine (methylamine, trimethylamine).",
        "IUPAC: alkanamine (ethanamine, propan-2-amine); largest group is parent, others N-substituents (N,N-dimethylethanamine).",
        "Aniline = benzenamine; diamines keep the 'e': ethane-1,2-diamine, hexane-1,6-diamine.",
      ],
      mistakes: ["N- means on nitrogen; numbers mean on carbon."],
      examTips: ["Pick the largest group on N as the parent chain."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "amine-naming.p-names",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give the IUPAC names of (a) CH₃NHCH₃ and (b) C₆H₅NH₂.",
      "modelAnswer": "(a) CH₃NHCH₃ is N-methylmethanamine (dimethylamine).\n(b) C₆H₅NH₂ is benzenamine (aniline)."
    },
    {
      "id": "amine-naming.p-ar-naming",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** N,N-Dimethylethanamine is a tertiary amine.\n**Reason (R):** Its IUPAC parent chain is ethane.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: it's tertiary because three groups are on nitrogen."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; R doesn't explain the classification."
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
  ],
  // practice-bank:end
};
