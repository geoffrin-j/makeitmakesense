import type { Topic } from "../../schema";
import { ar } from "../shared";

export const carbohydrateClassification: Topic = {
  id: "carbohydrate-classification",
  title: "Carbohydrates and their classification",
  summary: "Rice, sugar, cotton and the paper in your notebook are all carbohydrates. They are sorted by how many sugar units they release on hydrolysis, and by whether they reduce Fehling's solution.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Glucose is C₆H₁₂O₆, which can be written C₆(H₂O)₆: carbon plus water, hence 'carbohydrate'. Ethanoic acid, C₂H₄O₂, also fits C₂(H₂O)₂."],
      question: {
        kind: "mcq",
        id: "carbohydrate-classification.def",
        question: "Is ethanoic acid a carbohydrate?",
        options: [
          {
            text: "No: carbohydrates are defined by their structure (polyhydroxy aldehydes or ketones), not just the formula Cx(H₂O)y",
            correct: true,
            feedback: "Yes. And rhamnose, C₆H₁₂O₅, is a carbohydrate that doesn't fit the formula.",
          },
          { text: "Yes, it fits the formula", feedback: "The formula alone is misleading." },
          { text: "Yes, because it is sour", feedback: "Taste doesn't define a carbohydrate." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Carbohydrates",
      statement:
        "Carbohydrates are **optically active polyhydroxy aldehydes or ketones**, or compounds that give such units on hydrolysis. Sweet ones are called **sugars**: cane sugar (sucrose), milk sugar (lactose). They are also called **saccharides** (Greek *sakcharon*, sugar).",
    },
    {
      type: "chat",
      messages: [
        "**By hydrolysis**: (i) **Monosaccharides** can't be hydrolysed further into simpler polyhydroxy aldehydes or ketones: glucose, fructose, ribose. About 20 occur in nature. (ii) **Oligosaccharides** give 2 to 10 monosaccharide units: disaccharides (sucrose → glucose + fructose; maltose → 2 glucose), trisaccharides, and so on. (iii) **Polysaccharides** give a large number of monosaccharide units: starch, cellulose, glycogen, gums. They're not sweet and are also called non-sugars.",
        "Monosaccharides are further named by the carbonyl group and chain length: an **aldose** has an aldehyde group, a **ketose** a keto group. Glucose is an **aldohexose**; fructose a **ketohexose**; ribose an **aldopentose**.",
      ],
    },
    {
      type: "name-it",
      term: "Reducing and non-reducing sugars",
      statement:
        "Carbohydrates that **reduce Fehling's solution and Tollens' reagent** are **reducing sugars**. All **monosaccharides**, aldoses and ketoses alike, are reducing sugars. In disaccharides, if the reducing groups of both monosaccharides are tied up in the glycosidic bond, the sugar is **non-reducing** (sucrose); if one is free, it is **reducing** (maltose, lactose).",
    },
    {
      type: "predict",
      messages: ["Fructose is a ketose. Ketones usually don't reduce Tollens' reagent."],
      question: {
        kind: "mcq",
        id: "carbohydrate-classification.fructose",
        question: "Does fructose reduce Tollens' reagent?",
        options: [
          { text: "Yes: all monosaccharides are reducing sugars", correct: true, feedback: "In alkaline solution fructose is converted to forms that reduce it." },
          { text: "No: it's a ketone", feedback: "All monosaccharides, including ketoses, are reducing sugars." },
          { text: "Only in acid", feedback: "Tollens' test is alkaline, and fructose gives it." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Sucrose is a sugar, so it must be a reducing sugar.\""],
      question: {
        kind: "mcq",
        id: "carbohydrate-classification.sucrose",
        question: "What's wrong?",
        options: [
          {
            text: "In sucrose the reducing groups of both glucose and fructose are used in the glycosidic bond, so it is non-reducing",
            correct: true,
            feedback: "Yes. Sweetness and reducing power are different things.",
          },
          { text: "Sucrose is a polysaccharide", feedback: "It's a disaccharide." },
          { text: "Nothing", feedback: "Sucrose is non-reducing." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Classify: (a) glucose, (b) sucrose, (c) starch, (d) ribose, (e) maltose, as mono/di/poly, aldose/ketose (if mono), and reducing or not.",
      steps: [
        "(a) Glucose: monosaccharide, aldohexose, reducing.",
        "(b) Sucrose: disaccharide, non-reducing.",
        "(c) Starch: polysaccharide, non-reducing (not sweet).",
        "(d) Ribose: monosaccharide, aldopentose, reducing. (e) Maltose: disaccharide, reducing.",
      ],
      answer: "Only sucrose and starch are non-reducing here.",
    },
    {
      type: "explain-it",
      id: "carbohydrate-classification.explain",
      prompt: "Define carbohydrates and classify them on the basis of hydrolysis. What are reducing and non-reducing sugars?",
      modelAnswer:
        "Carbohydrates are optically active polyhydroxy aldehydes or ketones, or compounds that produce such units on hydrolysis. Monosaccharides cannot be hydrolysed into simpler polyhydroxy aldehydes or ketones, e.g. glucose and fructose. Oligosaccharides give two to ten monosaccharide units on hydrolysis, e.g. the disaccharides sucrose and maltose. Polysaccharides give a large number of monosaccharide units, e.g. starch, cellulose and glycogen. Reducing sugars are carbohydrates that reduce Fehling's solution and Tollens' reagent; all monosaccharides and disaccharides such as maltose and lactose, which have a free aldehyde or ketone group, are reducing. Non-reducing sugars, such as sucrose, have their reducing groups tied up in the glycosidic bond.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "carbohydrate-classification.exam-aldose",
          question: "What is an aldohexose? Give an example.",
          modelAnswer: "A monosaccharide with six carbon atoms and an aldehyde group, e.g. glucose.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "carbohydrate-classification.exam-ar",
          question:
            "**Assertion (A):** Maltose is a reducing sugar.\n**Reason (R):** Maltose has a free aldehyde group in one of its glucose units.",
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
          id: "carbohydrate-classification.exam-types",
          question: "Classify the following as monosaccharides or disaccharides: ribose, lactose, fructose, sucrose.",
          modelAnswer: "Monosaccharides: ribose and fructose.\nDisaccharides: lactose and sucrose.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "carbohydrate-classification.exam-nonred",
          question: "Which is a non-reducing sugar?",
          options: [
            { text: "Sucrose", correct: true, feedback: "Both reducing groups are in the glycosidic bond." },
            { text: "Glucose", feedback: "All monosaccharides reduce." },
            { text: "Lactose", feedback: "Has a free reducing group." },
            { text: "Fructose", feedback: "All monosaccharides reduce." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Carbohydrates", meaning: "Optically active polyhydroxy aldehydes or ketones, or compounds giving such units on hydrolysis." },
        { term: "Reducing sugar", meaning: "A carbohydrate that reduces Fehling's solution and Tollens' reagent." },
      ],
      points: [
        "Monosaccharides (glucose, fructose, ribose); oligosaccharides (2–10 units: sucrose, maltose, lactose); polysaccharides (starch, cellulose, glycogen, gums).",
        "Aldose / ketose; hexose / pentose: glucose aldohexose, fructose ketohexose, ribose aldopentose.",
        "All monosaccharides are reducing; sucrose is non-reducing; maltose and lactose are reducing.",
        "Cx(H₂O)y isn't a reliable definition (ethanoic acid fits; rhamnose C₆H₁₂O₅ doesn't).",
      ],
      mistakes: ["Fructose (a ketose) is still a reducing sugar.", "Sweet doesn't mean reducing."],
      examTips: ["Check whether the anomeric carbon of each unit is free when judging reducing power."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "carbohydrate-classification.p-mono",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a monosaccharide?",
      "options": [
        {
          "text": "Maltose",
          "feedback": "Disaccharide."
        },
        {
          "text": "Starch",
          "feedback": "Polysaccharide."
        },
        {
          "text": "Fructose",
          "correct": true,
          "feedback": "Can't be hydrolysed further."
        },
        {
          "text": "Sucrose",
          "feedback": "Disaccharide."
        }
      ]
    },
    {
      "id": "carbohydrate-classification.p-reducing",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are reducing sugars? Give one example of a reducing and one of a non-reducing sugar.",
      "modelAnswer": "Reducing sugars are carbohydrates that reduce Fehling's solution and Tollens' reagent; all monosaccharides and sugars with a free anomeric carbon are reducing.\nMaltose (or glucose) is a reducing sugar, while sucrose is non-reducing."
    },
    {
      "id": "carbohydrate-classification.p-classify-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Define carbohydrates. Classify them on the basis of hydrolysis, with examples, and explain what aldoses, ketoses and reducing sugars are.",
      "modelAnswer": "Carbohydrates are optically active polyhydroxy aldehydes or ketones, or compounds that give these on hydrolysis.\nMonosaccharides can't be hydrolysed further (glucose, fructose); oligosaccharides give 2–10 units (sucrose, maltose).\nPolysaccharides give many units (starch, cellulose, glycogen).\nAn aldose contains an aldehyde group (glucose, an aldohexose) and a ketose a ketone group (fructose, a ketohexose).\nReducing sugars reduce Fehling's and Tollens' reagents; all monosaccharides, maltose and lactose are reducing, but sucrose is not."
    },
    {
      "id": "carbohydrate-classification.p-rhamnose",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Rhamnose (C₆H₁₂O₅) is a carbohydrate though it does not fit Cx(H₂O)y. This shows that",
      "options": [
        {
          "text": "all compounds with C, H, O are carbohydrates",
          "feedback": "No."
        },
        {
          "text": "carbohydrates are defined by structure, not by the general formula",
          "correct": true,
          "feedback": "Polyhydroxy carbonyl compounds."
        },
        {
          "text": "rhamnose is not a carbohydrate",
          "feedback": "It is."
        },
        {
          "text": "the formula is exact for all sugars",
          "feedback": "It isn't."
        }
      ]
    },
    {
      "id": "carbohydrate-classification.p-fructose-reducing",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Fructose is a ketose, yet it reduces Fehling's and Tollens' reagents. Explain, and say why sucrose does not.",
      "modelAnswer": "All monosaccharides are reducing sugars; in the alkaline reagents fructose is converted into forms that can be oxidised, so it reduces them.\nIn sucrose, C-1 of glucose and C-2 of fructose, the reducing centres of both units, are joined in the glycosidic bond.\nWith no free reducing group, sucrose cannot reduce Fehling's or Tollens' reagent."
    },
    {
      "id": "carbohydrate-classification.p-carb-tests-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Using tests and structure, explain how to show that (a) glucose is reducing, (b) sucrose is not, (c) maltose is, (d) starch is a polymer of glucose, and (e) cellulose differs from starch.",
      "modelAnswer": "(a) Glucose reduces Tollens' reagent (silver mirror) and Fehling's solution (red precipitate), since it has a free aldehyde group in equilibrium with its ring.\n(b) Sucrose gives neither test, because both anomeric carbons are in its C1–C2 glycosidic bond; after acid hydrolysis the products do give the tests.\n(c) Maltose gives both tests because C-1 of its second glucose unit is free.\n(d) Boiling starch with dilute acid gives only glucose, showing it is a glucose polymer.\n(e) Cellulose also gives only glucose on hydrolysis, but its units are β-linked in straight chains, while starch is α-linked (and branched in amylopectin)."
    },
  ],
  // practice-bank:end
};
