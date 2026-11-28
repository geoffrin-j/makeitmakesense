import type { Topic } from "../../schema";
import { ar } from "../shared";

export const fructose: Topic = {
  id: "fructose",
  title: "Fructose",
  summary: "The sweet sugar of fruit and honey has the same formula as glucose, but a keto group at C-2 and a five-membered ring.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Fructose and glucose are both C₆H₁₂O₆, yet fructose turns plane-polarised light the other way (to the left)."],
      question: {
        kind: "mcq",
        id: "fructose.isomer",
        question: "How are glucose and fructose related?",
        options: [
          {
            text: "They are structural isomers: glucose is an aldohexose, fructose a ketohexose",
            correct: true,
            feedback: "Yes. Same formula, different carbonyl group and position.",
          },
          { text: "They are the same compound", feedback: "They differ in structure and properties." },
          { text: "Fructose is a pentose", feedback: "It has six carbons." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Fructose is obtained, together with glucose, by hydrolysing **sucrose**. It occurs free in fruits, honey and vegetables. In its pure form it's used as a sweetener.",
        "Its molecular formula is C₆H₁₂O₆. It has a **ketonic group at C-2** and six carbons in a straight chain, so it is a **ketohexose**: HOCH₂–CO–(CHOH)₃–CH₂OH.",
      ],
    },
    {
      type: "name-it",
      term: "Configuration and ring structure of fructose",
      statement:
        "Fructose belongs to the **D-series** and is **laevorotatory**: it is written **D-(–)-fructose**. Like glucose it forms a ring: the **–OH at C-5** adds to the **C=O at C-2**, giving a **five-membered ring**, named **furanose** after furan. Two anomers exist, **α-D-fructofuranose** and **β-D-fructofuranose**.",
    },
    {
      type: "predict",
      messages: ["In glucose, the –OH at C-5 attacks C-1. In fructose, the same –OH attacks C-2."],
      question: {
        kind: "mcq",
        id: "fructose.ring",
        question: "How many atoms are in fructose's ring?",
        options: [
          { text: "5 (four carbons and one oxygen): furanose", correct: true, feedback: "C-2, C-3, C-4, C-5 and the ring oxygen." },
          { text: "6: pyranose", feedback: "That's glucose (C-1 to C-5 plus O)." },
          { text: "4", feedback: "Count C-2 to C-5 plus O: five." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Fructose is laevorotatory, so it must be an L-sugar.\""],
      question: {
        kind: "mcq",
        id: "fructose.dl",
        question: "Is that right?",
        options: [
          {
            text: "No: it's D-(–)-fructose; D is configuration, (–) is the direction of rotation",
            correct: true,
            feedback: "Yes. The two are independent.",
          },
          { text: "Yes", feedback: "D/L and +/– are unrelated." },
          { text: "No, fructose doesn't rotate light", feedback: "It's laevorotatory." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Compare glucose and fructose under: type of carbonyl group, its position, ring size, ring name, direction of rotation.",
      steps: [
        "Carbonyl: glucose aldehyde (–CHO); fructose ketone (C=O).",
        "Position: glucose C-1; fructose C-2.",
        "Ring: glucose 6-membered (C-1 to C-5 + O), pyranose; fructose 5-membered (C-2 to C-5 + O), furanose.",
        "Rotation: glucose dextrorotatory (+); fructose laevorotatory (–). Both D-sugars.",
      ],
      answer: "D-(+)-glucopyranose (aldohexose) versus D-(–)-fructofuranose (ketohexose).",
    },
    {
      type: "explain-it",
      id: "fructose.explain",
      prompt: "Describe the structure of fructose and compare it with glucose.",
      modelAnswer:
        "Fructose, C₆H₁₂O₆, is a ketohexose: it has six carbon atoms in a straight chain and a ketonic group at C-2, HOCH₂–CO–(CHOH)₃–CH₂OH. It belongs to the D-series and is laevorotatory, so it is written D-(–)-fructose. In solution it exists mainly as a cyclic hemiketal formed when the –OH at C-5 adds to the C=O at C-2, giving a five-membered furanose ring, with α and β anomers. Glucose, by contrast, is an aldohexose with an aldehyde group at C-1, forms a six-membered pyranose ring, and is dextrorotatory, D-(+)-glucose.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "fructose.exam-type",
          question: "Is fructose an aldose or a ketose?",
          modelAnswer: "A ketose (a ketohexose, with C=O at C-2).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "fructose.exam-ar",
          question:
            "**Assertion (A):** Fructose forms a five-membered ring.\n**Reason (R):** The –OH group at C-5 adds to the keto group at C-2.",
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
          id: "fructose.exam-source",
          question: "Name two sources of fructose and the ring structure it forms.",
          modelAnswer: "Fructose occurs in fruits and honey (and is obtained by hydrolysing sucrose).\nIt forms a five-membered furanose ring.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "fructose.exam-name",
          question: "Fructose is written as",
          options: [
            { text: "D-(–)-fructose", correct: true, feedback: "D-series, laevorotatory." },
            { text: "L-(–)-fructose", feedback: "It's a D-sugar." },
            { text: "D-(+)-fructose", feedback: "It's laevorotatory." },
            { text: "L-(+)-fructose", feedback: "Neither." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "C₆H₁₂O₆, ketohexose: C=O at C-2; straight chain of six carbons.",
        "D-(–)-fructose: D-series, laevorotatory.",
        "Ring: C-5 –OH + C-2 C=O → five-membered furanose; α and β anomers.",
        "Sources: fruits, honey, vegetables; from hydrolysis of sucrose.",
      ],
      mistakes: ["Furanose (5) for fructose, pyranose (6) for glucose."],
      examTips: ["When comparing sugars, use: carbonyl type, position, ring size, rotation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "fructose.p-ring",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Fructose forms a",
      "options": [
        {
          "text": "four-membered ring",
          "feedback": "No."
        },
        {
          "text": "no ring",
          "feedback": "It cyclises."
        },
        {
          "text": "five-membered furanose ring",
          "correct": true,
          "feedback": "C-5 OH to C-2."
        },
        {
          "text": "six-membered pyranose ring",
          "feedback": "That's glucose."
        }
      ]
    },
    {
      "id": "fructose.p-compare",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Compare glucose and fructose.",
      "modelAnswer": "Both have the formula C₆H₁₂O₆, but glucose is an aldohexose (–CHO at C-1) and fructose a ketohexose (C=O at C-2).\nGlucose forms a six-membered pyranose ring and fructose a five-membered furanose ring.\nGlucose is dextrorotatory, D-(+), while fructose is laevorotatory, D-(–)."
    },
    {
      "id": "fructose.p-ar-fructose",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Fructose does not reduce Tollens' reagent because it is a ketose.\n**Reason (R):** Fructose has a keto group at C-2.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: fructose does reduce Tollens' reagent."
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
          "feedback": "Correct. A is false (all monosaccharides are reducing), though R is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
