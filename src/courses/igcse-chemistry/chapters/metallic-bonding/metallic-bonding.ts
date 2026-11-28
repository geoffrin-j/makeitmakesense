import type { Topic } from "../../schema";

export const metallicBonding: Topic = {
  id: "metallic-bonding",
  title: "Metallic bonding",
  summary: "Extended: copper can be drawn into thin wires and carries electricity through every home. Positive ions in a sea of delocalised electrons explain both.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["**Extended:** a lump of copper can be drawn out into a wire thinner than a hair without breaking, and that wire conducts electricity."],
      question: {
        kind: "mcq",
        id: "metallic-bonding.wire",
        question: "What do you think lets copper do both?",
        options: [
          { text: "Its electrons are free to move, and its layers of ions can slide without the bonding breaking", correct: true, feedback: "Yes. That's metallic bonding." },
          { text: "Copper is made of separate molecules", feedback: "Metals are giant lattices, not molecules." },
          { text: "Copper ions are held in fixed positions by ionic bonds", feedback: "Metals don't have ionic bonding." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Metallic bonding",
      statement: "Extended: metallic bonding is the electrostatic attraction between the positive ions in a giant metallic lattice and a 'sea' of delocalised electrons.",
    },
    {
      type: "visual",
      visual: "giant-structures",
      caption: "Choose the metal. Positive ions sit in a regular lattice; the delocalised electrons move freely between them.",
    },
    {
      type: "chat",
      messages: [
        "Each metal atom releases its outer electrons into the structure. These **delocalised electrons** are free to move through the whole lattice. The positive ions are held in place by their attraction to the sea of electrons.",
        "**Good electrical conductivity:** the delocalised electrons are free to move through the structure and carry charge.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "metallic-bonding.malleable",
        question: "Why can a metal be hammered into shape (malleable) without shattering?",
        options: [
          { text: "The layers of positive ions can slide over each other, and the sea of electrons still holds them together", correct: true, feedback: "Yes. The bonding isn't broken when the layers move." },
          { text: "The ions are not attracted to anything", feedback: "They're strongly attracted to the electrons." },
          { text: "Metals have weak bonds", feedback: "Metallic bonds are strong; the layers can slide." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Malleability** (can be hammered into shape) and **ductility** (can be drawn into wires) come from the same thing: the layers of ions in the lattice can slide over each other, and the delocalised electrons keep holding them together.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"metals conduct electricity because their ions move.\""],
      question: {
        kind: "mcq",
        id: "metallic-bonding.ions",
        question: "Correct it.",
        options: [
          { text: "Metals conduct because their delocalised electrons move; the ions stay in the lattice", correct: true, feedback: "Yes. In metals it's electrons; in molten ionic compounds it's ions." },
          { text: "Metals conduct because they are ionic", feedback: "Metallic bonding isn't ionic." },
          { text: "Metals don't conduct when solid", feedback: "They do, because of the delocalised electrons." },
          { text: "Metals conduct because their protons move", feedback: "Protons stay in the nuclei." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "metallic-bonding.teach",
      prompt: "Teach it: describe metallic bonding, and use it to explain why aluminium conducts electricity and can be rolled into foil.",
      modelAnswer:
        "Metallic bonding is the electrostatic attraction between positive ions in a giant metallic lattice and a sea of delocalised electrons. In aluminium the delocalised electrons are free to move through the structure, so they carry charge and aluminium conducts electricity. The layers of positive ions can slide over each other while the sea of electrons still holds them together, so aluminium is malleable and can be rolled into thin foil without breaking.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "metallic-bonding.exam-describe",
          question: "**Extended:** which describes metallic bonding?",
          options: [
            { text: "Attraction between positive ions and a sea of delocalised electrons", correct: true, feedback: "Yes." },
            { text: "Attraction between positive and negative ions", feedback: "That's ionic bonding." },
            { text: "Shared pairs of electrons between atoms", feedback: "That's covalent bonding." },
            { text: "Weak forces between molecules", feedback: "Those are intermolecular forces." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "metallic-bonding.exam-conduct",
          question: "**Extended:** explain why metals are good conductors of electricity. [2]",
          modelAnswer: "Metals contain delocalised electrons.\nThese electrons are free to move through the structure, carrying charge.",
        },
        {
          format: "structured",
          kind: "written",
          id: "metallic-bonding.exam-ductile",
          question: "**Extended:** explain why metals are malleable and ductile. [2]",
          modelAnswer: "The layers of positive ions in the lattice can slide over each other.\nThe sea of delocalised electrons still holds the ions together, so the metal changes shape without breaking.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Metallic bonding", meaning: "Extended: the electrostatic attraction between the positive ions in a giant metallic lattice and a 'sea' of delocalised electrons." },
        { term: "Malleable / ductile", meaning: "Can be hammered into shape / drawn into wires." },
      ],
      points: [
        "Extended: conductivity: delocalised electrons move through the structure.",
        "Extended: malleability and ductility: layers of ions slide; the electron sea keeps them bonded.",
      ],
      mistakes: [
        "Don't say metal ions carry the current: electrons do.",
        "Don't call metallic bonding ionic.",
      ],
      examTips: [
        "Use the syllabus phrase: positive ions in a giant metallic lattice and a sea of delocalised electrons.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "metallic-bonding.p-define",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** what is metallic bonding?",
      "options": [
        {
          "text": "Attraction between positive ions and a sea of delocalised electrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Weak forces between molecules",
          "feedback": "Those are intermolecular."
        },
        {
          "text": "Sharing pairs of electrons",
          "feedback": "That's covalent."
        },
        {
          "text": "Attraction between positive and negative ions",
          "feedback": "That's ionic."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-conduct",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** why do metals conduct electricity?",
      "options": [
        {
          "text": "Their delocalised electrons can move through the structure",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Their positive ions move",
          "feedback": "The ions stay in the lattice."
        },
        {
          "text": "They contain molecules",
          "feedback": "Metals are giant lattices."
        },
        {
          "text": "Their protons move",
          "feedback": "Protons stay in nuclei."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-malleable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** what does 'malleable' mean?",
      "options": [
        {
          "text": "It can be hammered into shape without breaking",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It can be drawn into wires",
          "feedback": "That's ductile."
        },
        {
          "text": "It conducts electricity",
          "feedback": "That's conductivity."
        },
        {
          "text": "It melts easily",
          "feedback": "Metals mostly melt at high temperatures."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-particles",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** which particles are in a metal lattice?",
      "options": [
        {
          "text": "Positive ions and delocalised electrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Neutral molecules",
          "feedback": "No molecules."
        },
        {
          "text": "Only neutral atoms",
          "feedback": "Atoms have released their outer electrons."
        },
        {
          "text": "Positive and negative ions",
          "feedback": "That's ionic."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-def-metallic",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** define metallic bonding.",
      "modelAnswer": "The electrostatic attraction between the positive ions in a giant metallic lattice\nand a 'sea' of delocalised electrons.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-short-conduct",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** explain why copper is a good conductor of electricity.",
      "modelAnswer": "Copper contains delocalised electrons.\nThese are free to move through the structure, carrying charge.",
      "form": "short",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-desc-structure",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "**Extended:** describe the structure of a metal.",
      "modelAnswer": "A giant lattice of positive metal ions in a regular arrangement.\nThe outer electrons of the atoms are delocalised, forming a 'sea' of electrons.\nThe ions are held together by their attraction to the delocalised electrons.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-x-test",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** a student hammers a sample of a solid. It flattens without breaking. What does this suggest?",
      "options": [
        {
          "text": "It is simple molecular",
          "feedback": "Those are often soft and crumbly, not malleable."
        },
        {
          "text": "It is ionic",
          "feedback": "Ionic solids shatter."
        },
        {
          "text": "It is a metal (malleable)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is giant covalent",
          "feedback": "Those are hard and brittle."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "metallic-bonding.p-d-metal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** the diagram shows a structure. What do the e⁻ symbols represent?",
      "options": [
        {
          "text": "Neutrons",
          "feedback": "Neutrons are in the nuclei."
        },
        {
          "text": "Shared pairs",
          "feedback": "There are no covalent bonds."
        },
        {
          "text": "Delocalised electrons",
          "correct": true,
          "feedback": "Yes. Free to move through the lattice."
        },
        {
          "text": "Negative ions",
          "feedback": "Metals have no negative ions."
        }
      ],
      "figure": {
        "alt": "A giant metallic lattice: rows of circles labelled + in a regular arrangement, with e⁻ symbols scattered in the spaces between them.",
        "panels": [
          {
            "type": "scene",
            "w": 180,
            "h": 115,
            "items": [
              {
                "circle": [
                  22,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  22,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  22,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  99
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  39,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  39,
                  80
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  73,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  73,
                  80
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  107,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  107,
                  80
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  141,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  141,
                  80
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "metallic-bonding.p-st-copper",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "**Extended:** copper is used for electrical wiring.",
      "parts": [
        {
          "kind": "mcq",
          "id": "metallic-bonding.p-st-copper-1",
          "question": "Which property means copper can be drawn into wires?",
          "options": [
            {
              "text": "It is ductile",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It is ionic",
              "feedback": "It's metallic."
            },
            {
              "text": "It is brittle",
              "feedback": "Brittle materials break."
            },
            {
              "text": "It has a low melting point",
              "feedback": "Copper melts at 1085 °C."
            }
          ]
        },
        {
          "kind": "written",
          "id": "metallic-bonding.p-st-copper-2",
          "question": "Explain why copper conducts electricity.",
          "modelAnswer": "Copper has delocalised electrons.\nThey are free to move through the structure, carrying charge.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "metallic-bonding.p-st-copper-3",
          "question": "Describe what holds the copper ions together.",
          "modelAnswer": "Their attraction to the sea of delocalised electrons (metallic bonding).",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-ions-move",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** when a metal conducts electricity, what moves?",
      "options": [
        {
          "text": "Both ions and electrons",
          "feedback": "Only the electrons move."
        },
        {
          "text": "The delocalised electrons",
          "correct": true,
          "feedback": "Yes. The ions stay in place."
        },
        {
          "text": "The positive ions",
          "feedback": "They are fixed in the lattice."
        },
        {
          "text": "Negative ions",
          "feedback": "There are none."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-ductile",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why can metals be drawn into wires?",
      "options": [
        {
          "text": "The ions repel the electrons",
          "feedback": "They attract them."
        },
        {
          "text": "The bonds are weak",
          "feedback": "Metallic bonds are strong."
        },
        {
          "text": "Layers of ions can slide over each other while the electron sea keeps them bonded",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The electrons are fixed",
          "feedback": "They are delocalised."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-vs-ionic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** solid copper conducts but solid sodium chloride doesn't. Why?",
      "options": [
        {
          "text": "Copper has delocalised electrons; the ions in solid NaCl can't move",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Copper has mobile ions",
          "feedback": "Copper's ions don't move."
        },
        {
          "text": "NaCl has delocalised electrons",
          "feedback": "It has none."
        },
        {
          "text": "Copper is a liquid",
          "feedback": "It's a solid."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-sea",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** where do the delocalised electrons in sodium come from?",
      "options": [
        {
          "text": "From the nucleus",
          "feedback": "Electrons aren't in the nucleus."
        },
        {
          "text": "From other elements",
          "feedback": "They come from the sodium atoms."
        },
        {
          "text": "From the inner shells",
          "feedback": "Only outer electrons are delocalised."
        },
        {
          "text": "Each sodium atom releases its outer electron",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-def-delocal",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by 'delocalised electrons' in a metal.",
      "modelAnswer": "Electrons that are not attached to any one atom and are free to move through the whole structure.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-short-malleable",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why aluminium can be rolled into thin foil without breaking.",
      "modelAnswer": "The layers of positive ions can slide over each other.\nThe sea of delocalised electrons still holds the ions together, so the metal doesn't break.",
      "form": "short",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-desc-props",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** explain, using metallic bonding, why metals are good electrical conductors and are malleable.",
      "modelAnswer": "Metals have a giant lattice of positive ions surrounded by a sea of delocalised electrons.\nThe delocalised electrons are free to move through the structure and carry charge, so metals conduct.\nThe layers of ions can slide over each other while the electrons hold them together, so metals are malleable.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-prac-conduct",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** describe a simple test to show that a solid is a metal and not an ionic compound.",
      "modelAnswer": "Connect the solid in a circuit with a battery and a lamp.\nIf the lamp lights, the solid conducts: a metal (solid ionic compounds don't conduct).",
      "form": "practical",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-d-count",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the diagram of a metal, each ion has a charge of 2+. If the diagram shows 15 ions, how many delocalised electrons would make the structure neutral?",
      "fields": [
        {
          "answers": [
            "30"
          ],
          "format": "denary",
          "label": "Delocalised electrons"
        }
      ],
      "explanation": "15 ions × 2+ = 30+, so 30 delocalised electrons are needed (the diagram only shows some).",
      "form": "diagram",
      "figure": {
        "alt": "A giant metallic lattice: rows of circles labelled + in a regular arrangement, with e⁻ symbols scattered in the spaces between them.",
        "panels": [
          {
            "type": "scene",
            "w": 180,
            "h": 115,
            "items": [
              {
                "circle": [
                  22,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  22,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  22,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  99
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  39,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  39,
                  80
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  73,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  73,
                  80
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  107,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  107,
                  80
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  141,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  141,
                  80
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "metallic-bonding.p-st-al",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "**Extended:** aluminium (2,8,3) is used for overhead power cables and drink cans.",
      "parts": [
        {
          "kind": "typed",
          "id": "metallic-bonding.p-st-al-1",
          "question": "How many delocalised electrons does each aluminium atom release, and what is the charge on the ions in the lattice?",
          "fields": [
            {
              "answers": [
                "3"
              ],
              "format": "denary",
              "label": "Electrons released"
            },
            {
              "answers": [
                "3+",
                "+3"
              ],
              "format": "text",
              "label": "Ion charge"
            }
          ],
          "explanation": "Each Al atom releases its 3 outer electrons, leaving Al³⁺ ions.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "metallic-bonding.p-st-al-2",
          "question": "Explain why aluminium conducts electricity.",
          "modelAnswer": "It has delocalised electrons.\nThese move through the structure and carry charge.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "metallic-bonding.p-st-al-3",
          "question": "Explain why aluminium can be shaped into cans.",
          "modelAnswer": "The layers of ions can slide over each other (it is malleable).\nThe sea of delocalised electrons keeps the ions bonded while they move.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-strong",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why do most metals have high melting points?",
      "options": [
        {
          "text": "Their ions are fixed by ionic bonds",
          "feedback": "Metallic bonding isn't ionic."
        },
        {
          "text": "Their electrons are fixed",
          "feedback": "They are delocalised."
        },
        {
          "text": "They have strong intermolecular forces",
          "feedback": "Metals have no molecules."
        },
        {
          "text": "The attraction between the positive ions and the delocalised electrons is strong",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-graphite-metal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** graphite and copper both conduct. What do they have in common?",
      "options": [
        {
          "text": "Both contain ions that move",
          "feedback": "Electrons move in both."
        },
        {
          "text": "Both have metallic bonding",
          "feedback": "Graphite is covalent."
        },
        {
          "text": "Both are metals",
          "feedback": "Graphite is a non-metal."
        },
        {
          "text": "Both have delocalised electrons",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-shape",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why does an ionic crystal shatter when hammered, while a metal bends?",
      "options": [
        {
          "text": "Metals have no layers",
          "feedback": "They do; the layers slide."
        },
        {
          "text": "In a metal the electron sea holds the ions together when layers slide; in an ionic crystal, like charges come together and repel",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Metallic bonds are weaker than ionic bonds",
          "feedback": "Strength isn't the reason."
        },
        {
          "text": "Ionic crystals have delocalised electrons",
          "feedback": "They don't."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-mg-na",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** magnesium releases two electrons per atom into the sea; sodium releases one. Which prediction is reasonable?",
      "options": [
        {
          "text": "Magnesium has stronger metallic bonding (higher melting point)",
          "correct": true,
          "feedback": "Yes. More charge on the ions and more delocalised electrons."
        },
        {
          "text": "Magnesium is ionic",
          "feedback": "It's metallic."
        },
        {
          "text": "Sodium has stronger metallic bonding",
          "feedback": "Mg²⁺ ions with more electrons attract more strongly."
        },
        {
          "text": "Neither conducts",
          "feedback": "Both are metals."
        }
      ],
      "extended": true
    },
    {
      "id": "metallic-bonding.p-def-ductile",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state what is meant by 'ductile' and name the feature of metallic bonding that explains it.",
      "modelAnswer": "Can be drawn into wires; the layers of positive ions can slide over each other while the delocalised electrons hold them together.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-short-ions",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a student writes: 'metals conduct because their ions move'. Explain why this is wrong.",
      "modelAnswer": "In a metal the positive ions are held in fixed positions in the lattice.\nThe current is carried by the delocalised electrons, which are free to move.",
      "form": "short",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-desc-compare",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** compare the electrical conductivity of solid copper and solid sodium chloride, and of the two substances when molten, explaining each in terms of structure.",
      "modelAnswer": "Solid copper conducts because its delocalised electrons are free to move.\nSolid sodium chloride does not conduct because its ions are held in fixed positions.\nMolten copper still conducts because it still has delocalised electrons.\nMolten sodium chloride conducts because its ions are now free to move.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-prac-wire",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** plan a simple investigation to compare how well wires of two different metals conduct electricity.",
      "modelAnswer": "Use wires of the same length and thickness of each metal.\nConnect each in turn in a circuit with the same power supply and an ammeter.\nCompare the currents: the larger current shows the better conductor.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "metallic-bonding.p-d-slide",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** look at the metal lattice. If a force pushes the top row of ions to the right, what happens?",
      "options": [
        {
          "text": "The ions become negative",
          "feedback": "Their charge doesn't change."
        },
        {
          "text": "The row slides and the metal changes shape without breaking",
          "correct": true,
          "feedback": "Yes. The delocalised electrons still hold the ions."
        },
        {
          "text": "The metal shatters",
          "feedback": "That's ionic crystals."
        },
        {
          "text": "The electrons stop moving",
          "feedback": "They stay delocalised."
        }
      ],
      "figure": {
        "alt": "A giant metallic lattice: rows of circles labelled + in a regular arrangement, with e⁻ symbols scattered in the spaces between them.",
        "panels": [
          {
            "type": "scene",
            "w": 180,
            "h": 115,
            "items": [
              {
                "circle": [
                  22,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  22,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  22,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  22,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  56,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  56,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  90,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  90,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  124,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  124,
                  99
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  22,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  27
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  58,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  63
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  94,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  158,
                  99
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  39,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  39,
                  80
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  73,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  73,
                  80
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  107,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  107,
                  80
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  141,
                  44
                ],
                "anchor": "middle"
              },
              {
                "text": "e⁻",
                "at": [
                  141,
                  80
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "metallic-bonding.p-st-compare",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "**Extended:** the table shows properties of three solids.\n\n| solid | conducts when solid | malleable | melting point / °C |\n|---|---|---|---|\n| P | yes | yes | 1538 |\n| Q | no | no (shatters) | 801 |\n| R | yes | no (soft, flaky) | above 3600 |",
      "parts": [
        {
          "kind": "grid",
          "id": "metallic-bonding.p-st-compare-1",
          "question": "Tick (✓) the structure of each solid.",
          "columns": [
            "Metallic",
            "Ionic",
            "Giant covalent"
          ],
          "rows": [
            {
              "label": "P",
              "answer": [
                0
              ]
            },
            {
              "label": "Q",
              "answer": [
                1
              ]
            },
            {
              "label": "R",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "P: conducts and malleable (metal). Q: doesn't conduct as a solid, shatters (ionic). R: conducts, very high melting point, soft (graphite).",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "metallic-bonding.p-st-compare-2",
          "question": "Explain why P conducts electricity.",
          "modelAnswer": "P has delocalised electrons.\nThey are free to move through the structure and carry charge.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "metallic-bonding.p-st-compare-3",
          "question": "Explain why P is malleable.",
          "modelAnswer": "Layers of positive ions can slide over each other.\nThe sea of delocalised electrons holds the ions together as they move.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
