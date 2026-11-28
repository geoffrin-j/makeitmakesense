import type { Topic } from "../../schema";
import { ar } from "../shared";

export const disaccharides: Topic = {
  id: "disaccharides",
  title: "Disaccharides",
  summary: "Two monosaccharides joined through an oxygen bridge: sucrose (table sugar), maltose (malt) and lactose (milk). Which carbons are joined decides whether the sugar is reducing.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Sucrose solution rotates light to the right (+). After boiling with a little acid, the same solution rotates it to the left (–)."],
      question: {
        kind: "mcq",
        id: "disaccharides.invert",
        question: "Why does the sign of rotation flip?",
        options: [
          {
            text: "Sucrose is hydrolysed to glucose (+52.5°) and fructose (–92.4°); fructose's larger negative rotation wins",
            correct: true,
            feedback: "Yes. The mixture is called invert sugar.",
          },
          { text: "Acid reverses every molecule", feedback: "The sucrose is split into two different sugars." },
          { text: "The polarimeter is faulty", feedback: "It's a real chemical change." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Glycosidic linkage",
      statement:
        "In disaccharides, two monosaccharide units are joined by an **oxide linkage** formed by loss of a water molecule. A link between two sugar units through an oxygen atom is a **glycosidic linkage**. Hydrolysis with dilute acid or enzymes breaks it, giving the two monosaccharides.",
    },
    {
      type: "chat",
      messages: [
        "**Sucrose** = α-D-glucose + β-D-fructose, joined between **C-1 of glucose and C-2 of fructose**. Both reducing groups are in the link, so sucrose is a **non-reducing** sugar.",
        "Sucrose is dextrorotatory, but its hydrolysis gives a laevorotatory mixture (glucose +52.5°, fructose –92.4°). The sign of rotation changes from (+) to (–), so the product is called **invert sugar**.",
      ],
    },
    {
      type: "predict",
      messages: ["Maltose is two α-D-glucose units, with C-1 of one linked to C-4 of the other."],
      question: {
        kind: "mcq",
        id: "disaccharides.maltose",
        question: "Is maltose a reducing sugar?",
        options: [
          { text: "Yes: C-1 of the second glucose is free", correct: true, feedback: "Its free hemiacetal can open to –CHO." },
          { text: "No: both C-1 atoms are used", feedback: "Only one C-1 is in the link; the other C-1 is free." },
          { text: "No: disaccharides never reduce", feedback: "Maltose and lactose do." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Maltose**: two α-D-glucose units, **C-1 of one to C-4 of the next**: a **reducing** sugar.",
        "**Lactose** (milk sugar): **β-D-galactose + β-D-glucose**, linked between **C-1 of galactose and C-4 of glucose**. The C-1 of glucose is free, so lactose is a **reducing** sugar.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"Lactose hydrolyses to glucose and fructose, just like sucrose.\""],
      question: {
        kind: "mcq",
        id: "disaccharides.lactose",
        question: "What does lactose actually give?",
        options: [
          { text: "β-D-galactose and β-D-glucose", correct: true, feedback: "Milk sugar contains galactose, not fructose." },
          { text: "Two glucose units", feedback: "That's maltose." },
          { text: "Glucose and fructose", feedback: "That's sucrose." },
        ],
      },
    },
    {
      type: "worked",
      problem: "For each of sucrose, maltose and lactose, give the monosaccharide units, the linkage and whether it is reducing.",
      steps: [
        "Sucrose: α-D-glucose + β-D-fructose; C-1 (glucose)–C-2 (fructose); non-reducing.",
        "Maltose: α-D-glucose + α-D-glucose; C-1–C-4; reducing.",
        "Lactose: β-D-galactose + β-D-glucose; C-1 (galactose)–C-4 (glucose); reducing.",
      ],
      answer: "Only sucrose is non-reducing, because both anomeric carbons are in its glycosidic bond.",
    },
    {
      type: "explain-it",
      id: "disaccharides.explain",
      prompt: "What is a glycosidic linkage? Explain why sucrose is a non-reducing sugar while maltose is reducing, and why hydrolysed sucrose is called invert sugar.",
      modelAnswer:
        "A glycosidic linkage is the oxide link through which two monosaccharide units are joined, formed with the loss of a water molecule. In sucrose, α-D-glucose and β-D-fructose are joined between C-1 of glucose and C-2 of fructose; since both reducing groups (the anomeric carbons) are tied up in this bond, sucrose cannot reduce Fehling's or Tollens' reagent and is non-reducing. In maltose, C-1 of one α-D-glucose is joined to C-4 of another, so C-1 of the second unit is free and can open to an aldehyde, making maltose reducing. Sucrose is dextrorotatory, but on hydrolysis it gives equal amounts of glucose (+52.5°) and fructose (–92.4°); the mixture is laevorotatory, so the sign of rotation is inverted and the product is called invert sugar.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "disaccharides.exam-lactose",
          question: "What are the products of hydrolysis of lactose?",
          modelAnswer: "β-D-Galactose and β-D-glucose.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "disaccharides.exam-ar",
          question:
            "**Assertion (A):** Sucrose is a non-reducing sugar.\n**Reason (R):** In sucrose, the reducing groups of glucose and fructose are involved in the glycosidic bond.",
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
          id: "disaccharides.exam-invert",
          question: "What is invert sugar? Why is it so called?",
          modelAnswer: "Invert sugar is the equimolar mixture of glucose and fructose formed by hydrolysis of sucrose.\nSucrose is dextrorotatory, but the mixture is laevorotatory, so the sign of rotation is inverted.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "disaccharides.exam-link",
          question: "The glycosidic link in maltose is between",
          options: [
            { text: "C-1 of one glucose and C-4 of the other", correct: true, feedback: "α-1,4 link." },
            { text: "C-1 of glucose and C-2 of fructose", feedback: "That's sucrose." },
            { text: "C-1 of galactose and C-4 of glucose", feedback: "That's lactose." },
            { text: "C-1 and C-6", feedback: "That's the branching link in amylopectin." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Glycosidic linkage", meaning: "The oxide link joining two monosaccharide units, formed with loss of water." },
        { term: "Invert sugar", meaning: "The laevorotatory glucose–fructose mixture from hydrolysis of dextrorotatory sucrose." },
      ],
      points: [
        "Sucrose: α-D-glucose C-1 + β-D-fructose C-2; non-reducing; hydrolysis inverts rotation (glucose +52.5°, fructose –92.4°).",
        "Maltose: two α-D-glucose, C-1–C-4; reducing.",
        "Lactose (milk sugar): β-D-galactose C-1 + β-D-glucose C-4; reducing.",
      ],
      mistakes: ["Lactose gives galactose, not fructose."],
      examTips: ["A disaccharide is reducing if any anomeric carbon is free."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "disaccharides.p-ar-sucrose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Sucrose is a non-reducing sugar.\n**Reason (R):** The glycosidic bond in sucrose joins C-1 of glucose and C-2 of fructose.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct: both reducing groups are tied up."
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
      "id": "disaccharides.p-three",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Name the monosaccharides obtained on hydrolysis of sucrose, maltose and lactose.",
      "modelAnswer": "Sucrose gives glucose and fructose.\nMaltose gives two molecules of glucose.\nLactose gives galactose and glucose."
    },
    {
      "id": "disaccharides.p-lactose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Lactose on hydrolysis gives",
      "options": [
        {
          "text": "glucose and fructose",
          "feedback": "Sucrose."
        },
        {
          "text": "galactose and glucose",
          "correct": true,
          "feedback": "Milk sugar."
        },
        {
          "text": "two glucose",
          "feedback": "Maltose."
        },
        {
          "text": "fructose and galactose",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "disaccharides.p-invert",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is the hydrolysis of sucrose called inversion? Name the product.",
      "modelAnswer": "Sucrose is dextrorotatory, but its hydrolysis gives glucose (+52.5°) and fructose (–92.4°), whose mixture is laevorotatory.\nThe sign of rotation is inverted, so the product is called invert sugar."
    },
    {
      "id": "disaccharides.p-case-sugars",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Three sugars, X, Y and Z, are tested. X reduces Fehling's solution and hydrolyses to two glucose units. Y does not reduce Fehling's solution but its hydrolysis products do. Z, from milk, reduces Fehling's solution.",
      "parts": [
        {
          "kind": "mcq",
          "id": "disaccharides.p-case-sugars-1",
          "question": "X is",
          "options": [
            {
              "text": "sucrose",
              "feedback": "Non-reducing."
            },
            {
              "text": "lactose",
              "feedback": "Galactose + glucose."
            },
            {
              "text": "maltose",
              "correct": true,
              "feedback": "Two glucose; reducing."
            },
            {
              "text": "starch",
              "feedback": "Many units."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "disaccharides.p-case-sugars-2",
          "question": "Y is",
          "options": [
            {
              "text": "glucose",
              "feedback": "Reducing."
            },
            {
              "text": "maltose",
              "feedback": "Reducing."
            },
            {
              "text": "sucrose",
              "correct": true,
              "feedback": "Non-reducing; hydrolysis gives reducing glucose and fructose."
            },
            {
              "text": "lactose",
              "feedback": "Reducing."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "disaccharides.p-case-sugars-3",
          "question": "Z is",
          "options": [
            {
              "text": "maltose",
              "feedback": "Malt."
            },
            {
              "text": "sucrose",
              "feedback": "Cane sugar."
            },
            {
              "text": "fructose",
              "feedback": "Fruit sugar."
            },
            {
              "text": "lactose",
              "correct": true,
              "feedback": "Milk sugar."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "disaccharides.p-case-sugars-4",
          "question": "Y is non-reducing because",
          "options": [
            {
              "text": "it is a polysaccharide",
              "feedback": "Disaccharide."
            },
            {
              "text": "both anomeric carbons are in the glycosidic bond",
              "correct": true,
              "feedback": "C-1 of glucose to C-2 of fructose."
            },
            {
              "text": "it has no oxygen",
              "feedback": "No."
            },
            {
              "text": "it is not sweet",
              "feedback": "It's very sweet."
            }
          ]
        }
      ]
    },
    {
      "id": "disaccharides.p-disacch-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe the structures of sucrose, maltose and lactose, saying whether each is reducing. Explain invert sugar.",
      "modelAnswer": "Sucrose is α-D-glucose joined to β-D-fructose between C-1 of glucose and C-2 of fructose; both reducing groups are used, so it is non-reducing.\nMaltose is two α-D-glucose units joined C-1 to C-4; C-1 of the second unit is free, so it is reducing.\nLactose is β-D-galactose joined C-1 to C-4 of β-D-glucose; it is reducing.\nSucrose is dextrorotatory, but its hydrolysis gives glucose (+52.5°) and fructose (–92.4°).\nThe mixture is laevorotatory, so the sign of rotation is inverted and it is called invert sugar."
    },
  ],
  // practice-bank:end
};
