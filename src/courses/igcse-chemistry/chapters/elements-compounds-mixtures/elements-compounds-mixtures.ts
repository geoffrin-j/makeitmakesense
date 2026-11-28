import type { Topic } from "../../schema";

export const elementsCompoundsMixtures: Topic = {
  id: "elements-compounds-mixtures",
  title: "Elements, compounds and mixtures",
  summary: "Hydrogen burns and oxygen helps things burn, yet water puts fires out. The difference between elements, compounds and mixtures.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Sodium is a soft metal that fizzes violently in water. Chlorine is a poisonous green gas. Together they make sodium chloride: table salt, which you sprinkle on food."],
      question: {
        kind: "mcq",
        id: "elements-compounds-mixtures.salt",
        question: "Why is salt so different from sodium and chlorine?",
        options: [
          { text: "The atoms are chemically bonded into a new substance, a compound, with new properties", correct: true, feedback: "Yes. A compound's properties are different from those of the elements it is made from." },
          { text: "Salt is just sodium and chlorine mixed together", feedback: "If it were a mixture, it would still behave like sodium and chlorine. It doesn't." },
          { text: "Salt is an element", feedback: "Salt contains two elements chemically joined: it's a compound." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An **element** is a substance made of only one type of atom. It can't be broken down into anything simpler by chemical reactions. Examples: oxygen, iron, carbon. Each has a symbol (O, Fe, C) and a place in the Periodic Table.",
        "A **compound** is a substance made of two or more different elements **chemically bonded** together, in a **fixed ratio**. Water, H₂O, always has two hydrogen atoms to one oxygen atom. A compound can only be separated into its elements by a chemical reaction.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "elements-compounds-mixtures.co2",
        question: "Carbon dioxide, CO₂, is made of carbon and oxygen. What is it?",
        options: [
          { text: "A compound", correct: true, feedback: "Yes. Two elements chemically bonded in a fixed ratio (1 C : 2 O)." },
          { text: "An element", feedback: "It contains two different types of atom." },
          { text: "A mixture of carbon and oxygen", feedback: "The atoms are bonded together in a fixed ratio, so it's a compound." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Mixture",
      statement: "A mixture contains two or more substances (elements or compounds) that are not chemically bonded together. The amounts can vary, each substance keeps its own properties, and they can be separated by physical methods such as filtration or distillation.",
    },
    {
      type: "chat",
      messages: [
        "Air is a mixture: mainly nitrogen and oxygen molecules, plus argon, carbon dioxide and water vapour, all just mixed. Sea water is a mixture of water and dissolved salts. Mixing iron filings with sulfur gives a mixture: a magnet can still pull the iron out.",
        "Heat that iron and sulfur strongly and they react to form iron sulfide, a compound: a magnet no longer separates them, and the black solid has new properties.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Oxygen gas, O₂, is a compound, because each molecule has two atoms.\""],
      question: {
        kind: "mcq",
        id: "elements-compounds-mixtures.o2",
        question: "Is that right?",
        options: [
          { text: "No: both atoms are oxygen, so O₂ is an element", correct: true, feedback: "Yes. A compound needs two or more different elements." },
          { text: "Yes: any substance with two atoms is a compound", feedback: "The atoms must be different elements for a compound." },
          { text: "No: O₂ is a mixture", feedback: "It's one substance, made of one element." },
          { text: "Yes: oxygen is always found bonded to other elements", feedback: "O₂ contains only oxygen atoms, so it's an element." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "elements-compounds-mixtures.teach",
      prompt: "Teach it: explain the differences between an element, a compound and a mixture, using iron, sulfur, an iron–sulfur mixture and iron sulfide as examples.",
      modelAnswer:
        "Iron and sulfur are elements: each is made of only one type of atom. Stirring iron filings and sulfur together makes a mixture: they are not chemically bonded, the proportions can vary, each keeps its properties, and a magnet can separate the iron out. Heating them makes iron sulfide, a compound: iron and sulfur atoms are chemically bonded in a fixed ratio, it has new properties, and the elements can only be separated by a chemical reaction.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "elements-compounds-mixtures.exam-mixture",
          question: "Which is a mixture?",
          options: [
            { text: "Air", correct: true, feedback: "Yes. Its gases are not chemically bonded." },
            { text: "Water", feedback: "Water is a compound." },
            { text: "Copper", feedback: "Copper is an element." },
            { text: "Sodium chloride", feedback: "That's a compound." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "elements-compounds-mixtures.exam-compound",
          question: "State what is meant by a compound. [2]",
          modelAnswer: "A substance made of two or more different elements chemically bonded together.\nThe elements are combined in a fixed ratio (proportion).",
        },
        {
          format: "structured",
          kind: "written",
          id: "elements-compounds-mixtures.exam-differences",
          question: "Describe two differences between a mixture and a compound. [2]",
          modelAnswer: "In a mixture the substances are not chemically bonded, but in a compound the elements are chemically bonded.\nA mixture can be separated by physical methods, but a compound needs a chemical reaction (and a compound has a fixed composition / new properties).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Element", meaning: "A substance made of only one type of atom." },
        { term: "Compound", meaning: "Two or more different elements chemically bonded together in a fixed ratio." },
        { term: "Mixture", meaning: "Two or more substances not chemically bonded together." },
      ],
      points: [
        "Compounds have different properties from their elements; mixtures keep the properties of their parts.",
        "Mixtures have variable composition and can be separated by physical methods (filtering, distillation, a magnet).",
        "Compounds can only be broken into their elements by chemical reactions.",
        "O₂, N₂ and Cl₂ are elements (one type of atom), even though they are molecules.",
      ],
      mistakes: [
        "Don't call a molecule of one element a compound.",
        "Don't say a compound can be separated by filtering.",
      ],
      examTips: [
        "Use the words chemically bonded / not chemically bonded and fixed ratio.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "elements-compounds-mixtures.p-element",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these is an element?",
      "options": [
        {
          "text": "Iron",
          "correct": true,
          "feedback": "Yes. Only one type of atom."
        },
        {
          "text": "Air",
          "feedback": "Air is a mixture."
        },
        {
          "text": "Salt",
          "feedback": "Salt is a compound."
        },
        {
          "text": "Water",
          "feedback": "Water is a compound."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-compound",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a compound?",
      "options": [
        {
          "text": "A substance made of one type of atom",
          "feedback": "That's an element."
        },
        {
          "text": "Two or more substances mixed but not bonded",
          "feedback": "That's a mixture."
        },
        {
          "text": "Any liquid",
          "feedback": "State doesn't decide this."
        },
        {
          "text": "Two or more different elements chemically bonded together",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-separate",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which can be separated by a physical method such as filtration?",
      "options": [
        {
          "text": "Copper",
          "feedback": "An element can't be separated."
        },
        {
          "text": "Carbon dioxide",
          "feedback": "A compound needs a chemical reaction."
        },
        {
          "text": "Water",
          "feedback": "A compound needs a chemical reaction."
        },
        {
          "text": "A mixture of sand and water",
          "correct": true,
          "feedback": "Yes. Mixtures can be separated physically."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is always true of a compound?",
      "options": [
        {
          "text": "It contains only one type of atom",
          "feedback": "That's an element."
        },
        {
          "text": "Its elements are in a fixed ratio",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It can be separated with a magnet",
          "feedback": "Compounds need a chemical reaction."
        },
        {
          "text": "Its parts keep their own properties",
          "feedback": "That's a mixture."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-def-element",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by an element.",
      "modelAnswer": "A substance made of only one type of atom.",
      "form": "definition"
    },
    {
      "id": "elements-compounds-mixtures.p-short-air",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Air contains nitrogen, oxygen and carbon dioxide. Explain why air is a mixture.",
      "modelAnswer": "It contains different substances that are not chemically bonded together.\nThe proportions of the gases can vary (and each gas keeps its own properties).",
      "form": "short"
    },
    {
      "id": "elements-compounds-mixtures.p-desc-iron-sulfur",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the differences between a mixture of iron and sulfur and the compound iron sulfide.",
      "modelAnswer": "In the mixture, iron and sulfur are not chemically bonded; in iron sulfide they are chemically bonded.\nThe mixture can be separated with a magnet; iron sulfide cannot (it needs a chemical reaction).\nThe mixture has the properties of iron and sulfur; iron sulfide has new properties (and a fixed ratio).",
      "form": "descriptive"
    },
    {
      "id": "elements-compounds-mixtures.p-x-magnet",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student wants to separate iron filings from a mixture of iron and sulfur. Which method is best?",
      "options": [
        {
          "text": "Use a magnet",
          "correct": true,
          "feedback": "Yes. Iron is magnetic; sulfur isn't."
        },
        {
          "text": "Heat the mixture",
          "feedback": "That would make iron sulfide."
        },
        {
          "text": "Add water and boil",
          "feedback": "That doesn't separate them."
        },
        {
          "text": "Burn the mixture",
          "feedback": "That causes a reaction."
        }
      ],
      "form": "practical"
    },
    {
      "id": "elements-compounds-mixtures.p-d-mixture",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which diagram shows a mixture?",
      "options": [
        {
          "text": "(b)",
          "feedback": "Only one substance (molecules of an element)."
        },
        {
          "text": "(d)",
          "correct": true,
          "feedback": "Yes. Two different substances, not bonded together."
        },
        {
          "text": "(a)",
          "feedback": "Only one type of atom: an element."
        },
        {
          "text": "(c)",
          "feedback": "Only one substance, a compound."
        }
      ],
      "figure": {
        "alt": "Four boxes of particles. (a) single filled circles only. (b) pairs of identical open circles joined together. (c) pairs made of one filled and one open circle joined together. (d) some single filled circles and some pairs of open circles.",
        "panels": [
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  20,
                  18,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  60,
                  14,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  92,
                  30,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  30,
                  50,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  75,
                  55,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  20,
                  78,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  58,
                  80,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  92,
                  74,
                  7
                ],
                "fill": "solid"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  13,
                  18,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  27,
                  18,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  53,
                  14,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  67,
                  14,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  30,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  99,
                  30,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  23,
                  50,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  50,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  68,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  82,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  78,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  27,
                  78,
                  7
                ],
                "fill": "soft"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  13,
                  18,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  27,
                  18,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  53,
                  14,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  67,
                  14,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  30,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  99,
                  30,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  23,
                  50,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  37,
                  50,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  68,
                  55,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  82,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  78,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  27,
                  78,
                  7
                ],
                "fill": "soft"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  20,
                  18,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  60,
                  14,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  92,
                  30,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  30,
                  50,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  68,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  82,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  78,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  27,
                  78,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  51,
                  80,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  65,
                  80,
                  7
                ],
                "fill": "soft"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "elements-compounds-mixtures.p-st-water",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Hydrogen is a gas that burns. Oxygen is a gas that helps things burn. Water, H₂O, is a liquid that puts out fires.",
      "parts": [
        {
          "kind": "mcq",
          "id": "elements-compounds-mixtures.p-st-water-1",
          "question": "Which is water?",
          "options": [
            {
              "text": "A mixture",
              "feedback": "The atoms are bonded in a fixed ratio."
            },
            {
              "text": "An element",
              "feedback": "It has two elements."
            },
            {
              "text": "A compound",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "An atom",
              "feedback": "It's a substance made of molecules."
            }
          ]
        },
        {
          "kind": "written",
          "id": "elements-compounds-mixtures.p-st-water-2",
          "question": "State the ratio of hydrogen atoms to oxygen atoms in water.",
          "modelAnswer": "The ratio is 2 hydrogen atoms : 1 oxygen atom.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "elements-compounds-mixtures.p-st-water-3",
          "question": "Explain why water's properties are different from those of hydrogen and oxygen.",
          "modelAnswer": "The hydrogen and oxygen atoms are chemically bonded.\nA compound has different properties from the elements it is made from.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "elements-compounds-mixtures.p-o2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is oxygen gas, O₂, an element and not a compound?",
      "options": [
        {
          "text": "It contains only oxygen atoms",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is in the air",
          "feedback": "Air is a mixture, but O₂ is an element."
        },
        {
          "text": "It is a gas",
          "feedback": "State doesn't decide."
        },
        {
          "text": "Its molecules have two atoms",
          "feedback": "Both atoms are the same element."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-properties",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Salt water is a mixture. Which statement is true?",
      "options": [
        {
          "text": "It has a fixed composition",
          "feedback": "The amount of salt can vary."
        },
        {
          "text": "Salt and water are chemically bonded",
          "feedback": "They aren't."
        },
        {
          "text": "It can't be separated",
          "feedback": "Evaporation separates it."
        },
        {
          "text": "The salt and water keep their own properties",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-sea",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How could pure water be obtained from sea water?",
      "options": [
        {
          "text": "Distillation",
          "correct": true,
          "feedback": "Yes. A physical method, because sea water is a mixture."
        },
        {
          "text": "A chemical reaction",
          "feedback": "It's a mixture, so physical methods work."
        },
        {
          "text": "Using a magnet",
          "feedback": "Nothing magnetic here."
        },
        {
          "text": "Filtering",
          "feedback": "Dissolved salt passes through filter paper."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-co",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Carbon monoxide, CO, and carbon dioxide, CO₂, contain the same elements. Why are they different compounds?",
      "options": [
        {
          "text": "One is a mixture",
          "feedback": "Both are compounds."
        },
        {
          "text": "The elements are in different fixed ratios",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They contain different elements",
          "feedback": "Both contain C and O."
        },
        {
          "text": "They are the same compound",
          "feedback": "Different ratios, different compounds."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-def-mixture",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a mixture.",
      "modelAnswer": "Two or more substances that are not chemically bonded together.",
      "form": "definition"
    },
    {
      "id": "elements-compounds-mixtures.p-short-separate",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why a compound cannot be separated into its elements by filtering or distillation.",
      "modelAnswer": "The elements in a compound are chemically bonded together.\nOnly a chemical reaction can break these bonds; physical methods only separate substances that are not bonded.",
      "form": "short"
    },
    {
      "id": "elements-compounds-mixtures.p-desc-classify",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Classify each substance as an element, a compound or a mixture, and give a reason for each: copper; carbon dioxide; air.",
      "modelAnswer": "Copper is an element, because it contains only one type of atom.\nCarbon dioxide is a compound, because carbon and oxygen are chemically bonded in a fixed ratio.\nAir is a mixture, because it contains several substances that are not chemically bonded.",
      "form": "descriptive"
    },
    {
      "id": "elements-compounds-mixtures.p-prac-show",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how a student could show that a grey powder is a mixture of iron and sulfur, not iron sulfide.",
      "modelAnswer": "Hold a magnet near (or over) the powder.\nIf iron filings are attracted and pulled out, leaving yellow sulfur, it is a mixture.\nIron sulfide would not be attracted in this way (the elements are bonded).",
      "form": "practical"
    },
    {
      "id": "elements-compounds-mixtures.p-d-compound",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which diagram shows a compound?",
      "options": [
        {
          "text": "(b)",
          "feedback": "That's an element (identical atoms bonded)."
        },
        {
          "text": "(d)",
          "feedback": "That's a mixture."
        },
        {
          "text": "(c)",
          "correct": true,
          "feedback": "Yes. Each particle contains two different atoms bonded together."
        },
        {
          "text": "(a)",
          "feedback": "That's an element (single atoms)."
        }
      ],
      "figure": {
        "alt": "Four boxes of particles. (a) single filled circles only. (b) pairs of identical open circles joined together. (c) pairs made of one filled and one open circle joined together. (d) some single filled circles and some pairs of open circles.",
        "panels": [
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  20,
                  18,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  60,
                  14,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  92,
                  30,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  30,
                  50,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  75,
                  55,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  20,
                  78,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  58,
                  80,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  92,
                  74,
                  7
                ],
                "fill": "solid"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  13,
                  18,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  27,
                  18,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  53,
                  14,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  67,
                  14,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  30,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  99,
                  30,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  23,
                  50,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  50,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  68,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  82,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  78,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  27,
                  78,
                  7
                ],
                "fill": "soft"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  13,
                  18,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  27,
                  18,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  53,
                  14,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  67,
                  14,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  30,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  99,
                  30,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  23,
                  50,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  37,
                  50,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  68,
                  55,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  82,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  78,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  27,
                  78,
                  7
                ],
                "fill": "soft"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  20,
                  18,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  60,
                  14,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  92,
                  30,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  30,
                  50,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  68,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  82,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  78,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  27,
                  78,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  51,
                  80,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  65,
                  80,
                  7
                ],
                "fill": "soft"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "elements-compounds-mixtures.p-st-air",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Dry air is about 78% nitrogen, 21% oxygen and 1% other gases.",
      "parts": [
        {
          "kind": "written",
          "id": "elements-compounds-mixtures.p-st-air-1",
          "question": "State whether air is an element, a compound or a mixture.",
          "modelAnswer": "A mixture.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "elements-compounds-mixtures.p-st-air-2",
          "question": "Nitrogen exists as N₂ molecules. Explain why nitrogen is an element.",
          "modelAnswer": "Each molecule contains only nitrogen atoms (one type of atom).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "elements-compounds-mixtures.p-st-air-3",
          "question": "Give two reasons why air is not a compound.",
          "modelAnswer": "The gases are not chemically bonded together.\nThe composition can vary (it doesn't have a fixed ratio).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "elements-compounds-mixtures.p-brass",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Brass is made by melting copper and zinc together. Its composition can vary from about 55% to 95% copper. What is brass?",
      "options": [
        {
          "text": "A compound",
          "feedback": "Compounds have a fixed composition."
        },
        {
          "text": "A molecule",
          "feedback": "It isn't one fixed substance."
        },
        {
          "text": "A mixture (an alloy)",
          "correct": true,
          "feedback": "Yes. Variable composition, no chemical bonding."
        },
        {
          "text": "An element",
          "feedback": "It contains two elements."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-fixed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which observation best shows that a substance is a compound rather than a mixture?",
      "options": [
        {
          "text": "It is colourless",
          "feedback": "Colour doesn't decide."
        },
        {
          "text": "It dissolves in water",
          "feedback": "Mixtures can dissolve too."
        },
        {
          "text": "It always contains its elements in the same proportion by mass",
          "correct": true,
          "feedback": "Yes. Fixed composition."
        },
        {
          "text": "It is a solid",
          "feedback": "Mixtures can be solid too."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-heat",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When iron and sulfur are heated, they glow and form iron sulfide. What does this show?",
      "options": [
        {
          "text": "A chemical reaction has happened, forming a compound",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Iron has melted",
          "feedback": "It's a reaction."
        },
        {
          "text": "Sulfur has evaporated",
          "feedback": "A new substance forms."
        },
        {
          "text": "A mixture has been made",
          "feedback": "The mixture existed before heating."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-molecule-compound",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which pair are both compounds?",
      "options": [
        {
          "text": "O₂ and N₂",
          "feedback": "Both are elements."
        },
        {
          "text": "CO₂ and NaCl",
          "correct": true,
          "feedback": "Yes. Each contains two different elements bonded."
        },
        {
          "text": "H₂ and H₂O",
          "feedback": "H₂ is an element."
        },
        {
          "text": "Air and water",
          "feedback": "Air is a mixture."
        }
      ]
    },
    {
      "id": "elements-compounds-mixtures.p-def-chemically",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Explain what is meant by the phrase 'chemically bonded' when describing a compound.",
      "modelAnswer": "The atoms of the different elements are joined by chemical bonds, so they can only be separated by a chemical reaction.",
      "form": "definition"
    },
    {
      "id": "elements-compounds-mixtures.p-short-props",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Sodium is a reactive metal and chlorine is a toxic gas, but sodium chloride is safe to eat. Explain this.",
      "modelAnswer": "In sodium chloride the sodium and chlorine are chemically bonded in a compound.\nA compound has completely different properties from its elements.",
      "form": "short"
    },
    {
      "id": "elements-compounds-mixtures.p-desc-tests",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain three ways in which the properties of a mixture differ from those of a compound.",
      "modelAnswer": "A mixture's parts keep their own properties; a compound has new properties.\nA mixture has variable composition; a compound has a fixed ratio of elements.\nA mixture can be separated by physical methods; a compound needs a chemical reaction.",
      "form": "descriptive"
    },
    {
      "id": "elements-compounds-mixtures.p-prac-pure",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A student is given a white solid and told it may be a mixture of two substances. Suggest a practical way to test whether it is a single pure substance.",
      "modelAnswer": "Heat it and measure its melting point.\nA pure substance melts at a single, sharp temperature; a mixture melts over a range.",
      "form": "practical"
    },
    {
      "id": "elements-compounds-mixtures.p-d-elements",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which two diagrams show elements?",
      "options": [
        {
          "text": "(a) and (b)",
          "correct": true,
          "feedback": "Yes. Each contains only one type of atom."
        },
        {
          "text": "(a) and (d)",
          "feedback": "(d) contains two substances."
        },
        {
          "text": "(b) and (c)",
          "feedback": "(c) has two different atoms: a compound."
        },
        {
          "text": "(c) and (d)",
          "feedback": "(c) is a compound and (d) is a mixture."
        }
      ],
      "figure": {
        "alt": "Four boxes of particles. (a) single filled circles only. (b) pairs of identical open circles joined together. (c) pairs made of one filled and one open circle joined together. (d) some single filled circles and some pairs of open circles.",
        "panels": [
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  20,
                  18,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  60,
                  14,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  92,
                  30,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  30,
                  50,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  75,
                  55,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  20,
                  78,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  58,
                  80,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  92,
                  74,
                  7
                ],
                "fill": "solid"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  13,
                  18,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  27,
                  18,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  53,
                  14,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  67,
                  14,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  30,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  99,
                  30,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  23,
                  50,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  37,
                  50,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  68,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  82,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  78,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  27,
                  78,
                  7
                ],
                "fill": "soft"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  13,
                  18,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  27,
                  18,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  53,
                  14,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  67,
                  14,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  85,
                  30,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  99,
                  30,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  23,
                  50,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  37,
                  50,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  68,
                  55,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  82,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  78,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  27,
                  78,
                  7
                ],
                "fill": "soft"
              }
            ]
          },
          {
            "type": "scene",
            "w": 110,
            "h": 90,
            "items": [
              {
                "poly": [
                  [
                    0,
                    0
                  ],
                  [
                    110,
                    0
                  ],
                  [
                    110,
                    90
                  ],
                  [
                    0,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  20,
                  18,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  60,
                  14,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  92,
                  30,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  30,
                  50,
                  7
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  68,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  82,
                  55,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  13,
                  78,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  27,
                  78,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  51,
                  80,
                  7
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  65,
                  80,
                  7
                ],
                "fill": "soft"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "elements-compounds-mixtures.p-st-classify",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A student has four samples: copper wire, distilled water, sea water and oxygen gas.",
      "parts": [
        {
          "kind": "grid",
          "id": "elements-compounds-mixtures.p-st-classify-1",
          "question": "Tick (✓) one box in each row to classify each sample.",
          "columns": [
            "Element",
            "Compound",
            "Mixture"
          ],
          "rows": [
            {
              "label": "Copper wire",
              "answer": [
                0
              ]
            },
            {
              "label": "Distilled water",
              "answer": [
                1
              ]
            },
            {
              "label": "Sea water",
              "answer": [
                2
              ]
            },
            {
              "label": "Oxygen gas",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Copper and oxygen contain one type of atom (elements); distilled water is H₂O (a compound); sea water is water with dissolved salts (a mixture).",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "elements-compounds-mixtures.p-st-classify-2",
          "question": "Explain how the student could obtain pure water from the sea water.",
          "modelAnswer": "Distil the sea water: boil it so water evaporates.\nCondense the steam and collect the pure water; the salts are left behind.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "elements-compounds-mixtures.p-st-classify-3",
          "question": "Explain why distilled water is a compound but sea water is a mixture.",
          "modelAnswer": "Distilled water contains only H₂O, with hydrogen and oxygen chemically bonded in a fixed ratio.\nSea water contains water and dissolved salts that are not chemically bonded and can vary in amount.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
