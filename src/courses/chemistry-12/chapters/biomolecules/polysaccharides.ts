import type { Topic } from "../../schema";
import { ar } from "../shared";

export const polysaccharides: Topic = {
  id: "polysaccharides",
  title: "Polysaccharides",
  summary: "Starch, cellulose and glycogen are all made of glucose. The type of link (α or β) and the amount of branching make one a food, one a fibre and one an energy store.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Rice (starch) and cotton (cellulose) are both chains of glucose units. We digest rice easily, but we can't digest cotton at all; cows can digest grass cellulose."],
      question: {
        kind: "mcq",
        id: "polysaccharides.digest",
        question: "What makes cellulose indigestible for us?",
        options: [
          {
            text: "Its glucose units are joined by β-links, which human enzymes can't break; starch has α-links",
            correct: true,
            feedback: "Yes. Ruminants have microbes with enzymes that hydrolyse β-links.",
          },
          { text: "Cellulose contains no glucose", feedback: "It's made only of glucose." },
          { text: "Cellulose is too sweet", feedback: "It isn't sweet at all." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Polysaccharides contain a large number of monosaccharide units joined by glycosidic linkages. They mainly act as **food storage** or **structural** materials.",
        "**Starch** is the main storage polysaccharide of plants and the most important dietary carbohydrate (cereals, roots, tubers, some vegetables). It is a polymer of **α-glucose** with two components.",
      ],
    },
    {
      type: "name-it",
      term: "Amylose and amylopectin",
      statement:
        "**Amylose**: the **water-soluble** component, about **15–20%** of starch; a **long unbranched chain** of 200–1000 α-D-(+)-glucose units joined by **C-1–C-4** glycosidic links. **Amylopectin**: **insoluble** in water, about **80–85%** of starch; a **branched** polymer of α-D-glucose, with **C-1–C-4** links along the chain and **C-1–C-6** links at the branches.",
    },
    {
      type: "chat",
      messages: [
        "**Cellulose** occurs only in plants and is the **most abundant organic substance in the plant kingdom**, the main part of plant cell walls. It is a **straight-chain** polymer of **β-D-glucose** units joined by **C-1–C-4** glycosidic links.",
        "**Glycogen** is the storage carbohydrate of **animals** (\"animal starch\"). Its structure is like amylopectin but **more highly branched**. It is found in the **liver, muscles and brain**; when the body needs glucose, enzymes break glycogen down. It also occurs in yeast and fungi.",
      ],
    },
    {
      type: "predict",
      messages: ["Glycogen is even more branched than amylopectin."],
      question: {
        kind: "mcq",
        id: "polysaccharides.glycogen",
        question: "Why is a highly branched store useful to an animal?",
        options: [
          {
            text: "Many chain ends mean enzymes can release many glucose units at once when energy is needed",
            correct: true,
            feedback: "Yes. Enzymes work from the ends of chains.",
          },
          { text: "Branches make it sweet", feedback: "Sweetness isn't the point." },
          { text: "Branches make it insoluble so it can't be used", feedback: "It's used readily." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Starch and cellulose are identical because both are polymers of glucose with C-1–C-4 links.\""],
      question: {
        kind: "mcq",
        id: "polysaccharides.same",
        question: "What's the key difference?",
        options: [
          {
            text: "Starch uses α-glucose links; cellulose uses β-glucose links (and amylopectin also branches at C-1–C-6)",
            correct: true,
            feedback: "Yes. α versus β changes the shape and digestibility completely.",
          },
          { text: "Cellulose contains fructose", feedback: "Only glucose." },
          { text: "There is no difference", feedback: "There is: α versus β." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Compare amylose, amylopectin, cellulose and glycogen: monomer, link type, branching, where found.",
      steps: [
        "Amylose: α-D-glucose; C1–C4; unbranched; ~15–20% of starch; water-soluble.",
        "Amylopectin: α-D-glucose; C1–C4 plus C1–C6 at branches; branched; ~80–85% of starch; insoluble.",
        "Cellulose: β-D-glucose; C1–C4; straight chain; plant cell walls.",
        "Glycogen: α-D-glucose; C1–C4 and C1–C6; highly branched; liver, muscle, brain, yeast, fungi.",
      ],
      answer: "All are glucose polymers; α/β linkage and branching set their roles.",
    },
    {
      type: "explain-it",
      id: "polysaccharides.explain",
      prompt: "Describe the structures of starch, cellulose and glycogen, and state the role of each.",
      modelAnswer:
        "Starch, the main storage polysaccharide of plants, is a polymer of α-glucose with two components: amylose (15–20%), a water-soluble unbranched chain of 200–1000 α-D-glucose units joined by C1–C4 glycosidic links, and amylopectin (80–85%), an insoluble branched polymer with C1–C4 links along the chains and C1–C6 links at the branch points. Cellulose, the main structural material of plant cell walls and the most abundant organic substance in plants, is a straight-chain polymer of β-D-glucose units joined by C1–C4 glycosidic links. Glycogen, the storage carbohydrate of animals, has a structure like amylopectin but is more highly branched; it is stored in the liver, muscles and brain and broken down to glucose when needed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "polysaccharides.exam-animal",
          question: "Name the storage carbohydrate of animals.",
          modelAnswer: "Glycogen.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "polysaccharides.exam-ar",
          question:
            "**Assertion (A):** Amylopectin is a branched polymer.\n**Reason (R):** Amylopectin contains C1–C6 glycosidic links at the branch points.",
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
          id: "polysaccharides.exam-amylose",
          question: "Distinguish between amylose and amylopectin.",
          modelAnswer: "Amylose is water-soluble, about 15–20% of starch, and is an unbranched chain of α-D-glucose with C1–C4 links.\nAmylopectin is insoluble, about 80–85% of starch, and is branched, with C1–C4 links in the chain and C1–C6 links at branches.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "polysaccharides.exam-cellulose",
          question: "Cellulose is a polymer of",
          options: [
            { text: "β-D-glucose with C1–C4 links", correct: true, feedback: "Straight chain." },
            { text: "α-D-glucose with C1–C4 links", feedback: "That's amylose." },
            { text: "fructose", feedback: "Only glucose." },
            { text: "glucose and galactose", feedback: "Only glucose." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Starch (plants' store): amylose (15–20%, soluble, unbranched α C1–C4, 200–1000 units) + amylopectin (80–85%, insoluble, branched: α C1–C4 + C1–C6).",
        "Cellulose: β-D-glucose, C1–C4, straight chain; plant cell walls; most abundant organic substance in plants.",
        "Glycogen (animals' store, 'animal starch'): like amylopectin, more branched; liver, muscles, brain; also yeast, fungi.",
      ],
      mistakes: ["Cellulose is β-glucose; starch is α-glucose."],
      examTips: ["Always state α or β and the carbons linked."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "polysaccharides.p-starch",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Name the two components of starch and give two differences between them.",
      "modelAnswer": "Starch contains amylose and amylopectin.\nAmylose is water-soluble and forms 15–20% of starch, while amylopectin is insoluble and forms 80–85%.\nAmylose is an unbranched chain with C1–C4 links; amylopectin is branched, with C1–C4 links and C1–C6 links at branches."
    },
    {
      "id": "polysaccharides.p-cellulose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Cellulose is made of",
      "options": [
        {
          "text": "fructose units",
          "feedback": "No."
        },
        {
          "text": "β-D-glucose units joined C1–C4",
          "correct": true,
          "feedback": "Straight chain."
        },
        {
          "text": "α-D-glucose with C1–C6 branches",
          "feedback": "Amylopectin/glycogen."
        },
        {
          "text": "α-D-glucose units joined C1–C4",
          "feedback": "Amylose."
        }
      ]
    },
    {
      "id": "polysaccharides.p-ar-glycogen",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Glycogen is called animal starch.\n**Reason (R):** Glycogen has a structure similar to amylopectin and is the storage carbohydrate of animals.",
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
      "id": "polysaccharides.p-compare",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Compare starch, cellulose and glycogen in terms of glucose units, linkage and function.",
      "modelAnswer": "Starch is a polymer of α-D-glucose (C1–C4 links, with C1–C6 branches in amylopectin) and is the storage carbohydrate of plants.\nCellulose is a straight-chain polymer of β-D-glucose with C1–C4 links and is the structural material of plant cell walls.\nGlycogen is a highly branched polymer of α-D-glucose, like amylopectin, and is the storage carbohydrate of animals."
    },
    {
      "id": "polysaccharides.p-poly-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe the structure and functions of starch (both components), cellulose and glycogen.",
      "modelAnswer": "Amylose, 15–20% of starch, is a water-soluble unbranched chain of 200–1000 α-D-glucose units joined by C1–C4 links.\nAmylopectin, 80–85% of starch, is insoluble and branched, with C1–C4 links in chains and C1–C6 links at branches.\nStarch is the main storage carbohydrate of plants and our main dietary carbohydrate.\nCellulose is a straight-chain polymer of β-D-glucose with C1–C4 links, forming plant cell walls.\nGlycogen, the storage carbohydrate of animals, is like amylopectin but more highly branched, and is found in liver, muscles and brain."
    },
    {
      "id": "polysaccharides.p-ar-digest",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Humans cannot digest cellulose.\n**Reason (R):** Human enzymes cannot hydrolyse the β-glycosidic links in cellulose.",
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
      "id": "polysaccharides.p-case-ruminant",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Cows can live on grass, which is mostly cellulose, while humans get energy from rice and wheat, which are mostly starch.",
      "parts": [
        {
          "kind": "mcq",
          "id": "polysaccharides.p-case-ruminant-1",
          "question": "The key structural difference between starch and cellulose is",
          "options": [
            {
              "text": "starch contains fructose",
              "feedback": "Only glucose."
            },
            {
              "text": "α-glucose links in starch, β-glucose links in cellulose",
              "correct": true,
              "feedback": "Different stereochemistry at C-1."
            },
            {
              "text": "starch is a protein",
              "feedback": "No."
            },
            {
              "text": "cellulose contains galactose",
              "feedback": "Only glucose."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polysaccharides.p-case-ruminant-2",
          "question": "Cows can digest cellulose because",
          "options": [
            {
              "text": "grass contains starch only",
              "feedback": "No."
            },
            {
              "text": "microbes in their gut make enzymes that hydrolyse β-links",
              "correct": true,
              "feedback": "Cellulases."
            },
            {
              "text": "cows make insulin",
              "feedback": "No."
            },
            {
              "text": "cows chew more",
              "feedback": "Chewing alone doesn't hydrolyse it."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polysaccharides.p-case-ruminant-3",
          "question": "The insoluble component of starch that is branched is",
          "options": [
            {
              "text": "glycogen",
              "feedback": "Animal store."
            },
            {
              "text": "amylopectin",
              "correct": true,
              "feedback": "C1–C6 branches."
            },
            {
              "text": "cellulose",
              "feedback": "Not part of starch."
            },
            {
              "text": "amylose",
              "feedback": "Unbranched, soluble."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "polysaccharides.p-case-ruminant-4",
          "question": "Humans store excess glucose as",
          "options": [
            {
              "text": "sucrose",
              "feedback": "No."
            },
            {
              "text": "amylose",
              "feedback": "Plant."
            },
            {
              "text": "glycogen in liver and muscle",
              "correct": true,
              "feedback": "Animal starch."
            },
            {
              "text": "cellulose",
              "feedback": "No."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
