import type { Topic } from "../../schema";

export const covalentBonding: Topic = {
  id: "covalent-bonding",
  title: "Covalent bonds and dot-and-cross diagrams",
  summary: "Two chlorine atoms each need one more electron, so they share. Covalent bonds, and dot-and-cross diagrams for H₂, Cl₂, H₂O, CH₄, NH₃, HCl and (Extended) O₂, N₂, CO₂, C₂H₄ and CH₃OH.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Two chlorine atoms (2,8,7) meet. Each needs one more electron for a full outer shell, but neither will give one up."],
      question: {
        kind: "mcq",
        id: "covalent-bonding.share",
        question: "How can both get a full outer shell?",
        options: [
          { text: "Each shares one electron with the other, making a shared pair", correct: true, feedback: "Yes. The shared pair counts towards both outer shells: a covalent bond." },
          { text: "One gives an electron to the other", feedback: "Then one would have 6 and the other 8: no good for both." },
          { text: "They can't: chlorine stays as single atoms", feedback: "Chlorine exists as Cl₂ molecules, joined by a shared pair." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Covalent bond",
      statement: "A covalent bond is formed when a pair of electrons is shared between two atoms, leading to noble gas electronic configurations. Covalent bonds form between non-metal atoms.",
    },
    {
      type: "chat",
      messages: [
        "A **molecule** is a group of atoms covalently bonded together. Dot-and-cross diagrams show one atom's electrons as dots and the other's as crosses, with the **shared pairs** in the overlap of the outer shells. Usually only outer shells are drawn.",
        "Count bonds from what each atom needs: H needs 1 more electron (1 bond), Cl 1, O 2, N 3, C 4. So water is H₂O (O makes two bonds), ammonia is NH₃, methane is CH₄.",
      ],
    },
    {
      type: "visual",
      visual: "dot-cross-molecules",
      caption: "Choose a molecule. Count the shared pairs and the lone pairs; check every atom ends with a full outer shell.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "covalent-bonding.nh3",
        question: "In a molecule of ammonia, NH₃, how many lone (non-bonding) pairs does nitrogen have?",
        options: [
          { text: "1", correct: true, feedback: "Yes. N has 5 outer electrons: 3 are shared with H atoms, 2 form a lone pair." },
          { text: "0", feedback: "N has 5 outer electrons but uses only 3 in bonds." },
          { text: "3", feedback: "There are 3 bonding pairs and 1 lone pair." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended: multiple bonds.** Atoms can share two pairs (a **double bond**) or three pairs (a **triple bond**). O₂: O=O, a double bond. CO₂: O=C=O, two double bonds. N₂: N≡N, a triple bond. Ethene, C₂H₄, has a C=C double bond. Methanol, CH₃OH, has only single bonds; its O has two lone pairs.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student draws O₂ with one shared pair between the oxygen atoms."],
      question: {
        kind: "mcq",
        id: "covalent-bonding.o2",
        question: "What's wrong?",
        options: [
          { text: "Each O would have only 7 outer electrons; O₂ needs two shared pairs (a double bond)", correct: true, feedback: "Yes. Each O needs 2 more electrons, so they share two pairs." },
          { text: "Nothing: all covalent bonds are single", feedback: "Double and triple bonds exist." },
          { text: "O₂ is ionic", feedback: "Two non-metal atoms share electrons: covalent." },
          { text: "It should be a triple bond", feedback: "That's N₂. O₂ has a double bond." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "covalent-bonding.teach",
      prompt: "Teach it: describe the bonding in a water molecule and how its dot-and-cross diagram is drawn.",
      modelAnswer:
        "Oxygen (2,6) needs two more electrons and each hydrogen needs one. The oxygen atom shares one pair of electrons with each hydrogen atom, forming two single covalent bonds. In the dot-and-cross diagram, the outer shell of O overlaps with each H; each overlap contains one dot and one cross (a shared pair). Oxygen also has two lone pairs. O ends with 8 outer electrons and each H with 2: noble gas configurations.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "covalent-bonding.exam-ch4",
          question: "How many shared pairs of electrons are there in a molecule of methane, CH₄?",
          options: [
            { text: "4", correct: true, feedback: "Yes. One with each H." },
            { text: "1", feedback: "C bonds to four H atoms." },
            { text: "8", feedback: "There are 8 shared electrons, which is 4 pairs." },
            { text: "5", feedback: "There are 4 bonds." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "covalent-bonding.exam-define",
          question: "State what is meant by a covalent bond. [2]",
          modelAnswer: "A pair of electrons shared between two atoms.\nSo that the atoms gain noble gas electronic configurations (full outer shells).",
        },
        {
          format: "structured",
          kind: "written",
          id: "covalent-bonding.exam-n2",
          question: "**Extended:** describe the bonding in a nitrogen molecule, N₂. [2]",
          modelAnswer: "The two nitrogen atoms share three pairs of electrons (a triple covalent bond).\nEach nitrogen atom also has one lone pair, giving each a full outer shell of 8 electrons.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Covalent bond", meaning: "A pair of electrons shared between two atoms, leading to noble gas electronic configurations." },
        { term: "Molecule", meaning: "A group of atoms joined by covalent bonds." },
      ],
      points: [
        "Bonds each atom makes: H 1, Cl 1, O 2, N 3, C 4.",
        "Core molecules: H₂, Cl₂, HCl, H₂O (2 lone pairs on O), NH₃ (1 lone pair on N), CH₄ (none).",
        "Extended: O₂ double bond; CO₂ two double bonds; N₂ triple bond; C₂H₄ one C=C; CH₃OH all single, O has 2 lone pairs.",
        "Dot-and-cross: overlapping outer shells; shared pairs in the overlap (one dot, one cross per pair).",
      ],
      mistakes: [
        "Don't draw brackets and charges for covalent molecules.",
        "Don't forget the lone pairs.",
      ],
      examTips: [
        "Check: every H has 2 electrons, every other atom 8, in your diagram.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "covalent-bonding.p-define",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a covalent bond?",
      "options": [
        {
          "text": "A sea of delocalised electrons",
          "feedback": "That's metallic."
        },
        {
          "text": "Attraction between oppositely charged ions",
          "feedback": "That's ionic."
        },
        {
          "text": "A pair of electrons shared between two atoms",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Electrons transferred from one atom to another",
          "feedback": "That's ionic."
        }
      ]
    },
    {
      "id": "covalent-bonding.p-between",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Covalent bonds usually form between which atoms?",
      "options": [
        {
          "text": "Metal atoms only",
          "feedback": "That's metallic."
        },
        {
          "text": "Metal and non-metal atoms",
          "feedback": "That's ionic."
        },
        {
          "text": "Non-metal atoms",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Noble gas atoms",
          "feedback": "They have full shells already."
        }
      ]
    },
    {
      "id": "covalent-bonding.p-h2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many electrons are shared in a hydrogen molecule, H₂?",
      "options": [
        {
          "text": "0",
          "feedback": "They share one pair."
        },
        {
          "text": "4",
          "feedback": "That would be two pairs."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "Yes. One shared pair."
        },
        {
          "text": "1",
          "feedback": "A bond is a pair."
        }
      ]
    },
    {
      "id": "covalent-bonding.p-ch4",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many covalent bonds does a carbon atom form in methane, CH₄?",
      "options": [
        {
          "text": "4",
          "correct": true,
          "feedback": "Yes. One with each H."
        },
        {
          "text": "1",
          "feedback": "There are four H atoms."
        },
        {
          "text": "8",
          "feedback": "4 bonds, 8 shared electrons."
        },
        {
          "text": "2",
          "feedback": "C needs 4 more electrons."
        }
      ]
    },
    {
      "id": "covalent-bonding.p-def-covalent",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define a covalent bond.",
      "modelAnswer": "A pair of electrons shared between two atoms,\nleading to noble gas electronic configurations.",
      "form": "definition"
    },
    {
      "id": "covalent-bonding.p-def-molecule",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a molecule.",
      "modelAnswer": "A group of two or more atoms joined together by covalent bonds.",
      "form": "definition"
    },
    {
      "id": "covalent-bonding.p-short-cl2",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why two chlorine atoms (2,8,7) form a covalent bond.",
      "modelAnswer": "Each chlorine atom needs one more electron to fill its outer shell.\nThey share one pair of electrons, so each has 8 outer electrons.",
      "form": "short"
    },
    {
      "id": "covalent-bonding.p-c-h2o",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "In a water molecule, H₂O, how many shared pairs of electrons are there, and how many lone (non-bonding) pairs are on the oxygen atom?",
      "fields": [
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "Shared pairs"
        },
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "Lone pairs on O"
        }
      ],
      "explanation": "O (6 outer electrons) shares one with each H: 2 shared pairs; the other 4 electrons are 2 lone pairs.",
      "form": "calculation"
    },
    {
      "id": "covalent-bonding.p-desc-h2o",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the bonding in a molecule of water.",
      "modelAnswer": "The oxygen atom shares one pair of electrons with each of the two hydrogen atoms (two covalent bonds).\nOxygen also has two lone pairs, giving it 8 outer electrons.\nEach hydrogen has 2 electrons in its shell (a full shell, like helium).",
      "form": "descriptive"
    },
    {
      "id": "covalent-bonding.p-d-ch4",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows a molecule. Which molecule is it?",
      "options": [
        {
          "text": "Methane, CH₄",
          "correct": true,
          "feedback": "Yes. One carbon sharing a pair with each of four hydrogens."
        },
        {
          "text": "Hydrogen chloride",
          "feedback": "HCl has one H."
        },
        {
          "text": "Ammonia, NH₃",
          "feedback": "Ammonia has three H and a lone pair."
        },
        {
          "text": "Water, H₂O",
          "feedback": "Water has two H."
        }
      ],
      "figure": {
        "alt": "Dot-and-cross diagram of methane, CH₄: C in the centre shares one pair with each of four H atoms; no lone pairs.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 150,
            "items": [
              {
                "text": "×",
                "at": [
                  81.0,
                  82.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  81.0,
                  75.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  119.0,
                  75.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  119.0,
                  82.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  96.5,
                  60.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  103.5,
                  60.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  103.5,
                  98.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  96.5,
                  98.0
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  100,
                  75,
                  24
                ]
              },
              {
                "text": "C",
                "at": [
                  100,
                  80
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  75,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  62,
                  80
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  138,
                  75,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  138,
                  80
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  100,
                  37,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  100,
                  42
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  100,
                  113,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  100,
                  118
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "covalent-bonding.p-d-nh3",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "The diagram shows ammonia. How many bonding pairs and how many lone pairs does the nitrogen atom have?",
      "fields": [
        {
          "answers": [
            "3"
          ],
          "format": "denary",
          "label": "Bonding pairs"
        },
        {
          "answers": [
            "1"
          ],
          "format": "denary",
          "label": "Lone pairs"
        }
      ],
      "explanation": "Three shared pairs (one with each H) and one lone pair: 8 electrons around N.",
      "form": "diagram",
      "figure": {
        "alt": "Dot-and-cross diagram of ammonia, NH₃: N in the centre shares one pair with each of three H atoms and has one lone pair.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 140,
            "items": [
              {
                "text": "×",
                "at": [
                  81.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  81.0,
                  70.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  119.0,
                  70.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  119.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  103.5,
                  93.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  96.5,
                  93.0
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  100,
                  70,
                  24
                ]
              },
              {
                "text": "N",
                "at": [
                  100,
                  75
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  95.8,
                  50.4
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  104.2,
                  50.4
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  70,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  62,
                  75
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  138,
                  70,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  138,
                  75
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  100,
                  108,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  100,
                  113
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "covalent-bonding.p-st-hcl",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Hydrogen chloride, HCl, is a gas at room temperature.",
      "parts": [
        {
          "kind": "mcq",
          "id": "covalent-bonding.p-st-hcl-1",
          "question": "What type of bond holds the H and Cl atoms together?",
          "options": [
            {
              "text": "Ionic",
              "feedback": "No electrons are transferred."
            },
            {
              "text": "Metallic",
              "feedback": "Neither is a metal."
            },
            {
              "text": "No bond",
              "feedback": "They are bonded in a molecule."
            },
            {
              "text": "Covalent",
              "correct": true,
              "feedback": "Yes. Two non-metals share a pair."
            }
          ]
        },
        {
          "kind": "typed",
          "id": "covalent-bonding.p-st-hcl-2",
          "question": "How many lone pairs are on the chlorine atom in HCl?",
          "fields": [
            {
              "answers": [
                "3"
              ],
              "format": "denary",
              "label": "Lone pairs"
            }
          ],
          "explanation": "Cl has 7 outer electrons: 1 shared, 6 in 3 lone pairs.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "covalent-bonding.p-st-hcl-3",
          "question": "Explain why hydrogen chloride has a low boiling point.",
          "modelAnswer": "It is made of simple molecules.\nThe forces between the molecules are weak, so little energy is needed to separate them.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "covalent-bonding.p-o2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** how many electrons are shared between the two atoms in an oxygen molecule, O₂?",
      "options": [
        {
          "text": "8",
          "feedback": "Each O has 8 outer electrons, but only 4 are shared."
        },
        {
          "text": "6",
          "feedback": "That's a triple bond, as in N₂."
        },
        {
          "text": "2",
          "feedback": "That's a single bond."
        },
        {
          "text": "4",
          "correct": true,
          "feedback": "Yes. Two shared pairs: a double bond."
        }
      ],
      "extended": true
    },
    {
      "id": "covalent-bonding.p-n2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what type of bond is in a nitrogen molecule, N₂?",
      "options": [
        {
          "text": "An ionic bond",
          "feedback": "Two non-metals."
        },
        {
          "text": "A triple covalent bond",
          "correct": true,
          "feedback": "Yes. Three shared pairs."
        },
        {
          "text": "A single covalent bond",
          "feedback": "Each N needs 3 more electrons."
        },
        {
          "text": "A double covalent bond",
          "feedback": "That's O₂."
        }
      ],
      "extended": true
    },
    {
      "id": "covalent-bonding.p-nh3-lone",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which molecule has two lone pairs on its central atom?",
      "options": [
        {
          "text": "HCl",
          "feedback": "Cl is not central; it has 3 lone pairs."
        },
        {
          "text": "H₂O",
          "correct": true,
          "feedback": "Yes. O has 2 bonding and 2 lone pairs."
        },
        {
          "text": "NH₃",
          "feedback": "One lone pair."
        },
        {
          "text": "CH₄",
          "feedback": "No lone pairs."
        }
      ]
    },
    {
      "id": "covalent-bonding.p-full",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a methane molecule, how many electrons are in the outer shell of the carbon atom?",
      "options": [
        {
          "text": "6",
          "feedback": "Count all four shared pairs."
        },
        {
          "text": "2",
          "feedback": "That's each hydrogen."
        },
        {
          "text": "8",
          "correct": true,
          "feedback": "Yes. 4 of its own and 4 from the hydrogens."
        },
        {
          "text": "4",
          "feedback": "It also counts the shared electrons from H."
        }
      ]
    },
    {
      "id": "covalent-bonding.p-def-lone",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a lone pair of electrons.",
      "modelAnswer": "A pair of outer-shell electrons on an atom that is not shared in a bond.",
      "form": "definition"
    },
    {
      "id": "covalent-bonding.p-short-ratio",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why the formula of ammonia is NH₃ and not NH₂.",
      "modelAnswer": "Nitrogen (2,5) needs three more electrons to fill its outer shell.\nSo it forms three covalent bonds, one with each of three hydrogen atoms.",
      "form": "short"
    },
    {
      "id": "covalent-bonding.p-c-co2",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** in a carbon dioxide molecule, O=C=O, give the total number of shared pairs and the total number of lone pairs in the molecule.",
      "fields": [
        {
          "answers": [
            "4"
          ],
          "format": "denary",
          "label": "Shared pairs"
        },
        {
          "answers": [
            "4"
          ],
          "format": "denary",
          "label": "Lone pairs"
        }
      ],
      "explanation": "Two double bonds: 4 shared pairs. Each O has 2 lone pairs: 4 lone pairs in all.",
      "form": "calculation",
      "extended": true
    },
    {
      "id": "covalent-bonding.p-desc-n2",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe the bonding in a molecule of nitrogen, N₂, and explain why a triple bond forms.",
      "modelAnswer": "Each nitrogen atom (2,5) needs three more electrons to fill its outer shell.\nThe two atoms share three pairs of electrons, forming a triple covalent bond.\nEach nitrogen also has one lone pair, so each has 8 outer electrons.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "covalent-bonding.p-d-co2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the diagram shows carbon dioxide. How many shared pairs are between the carbon atom and each oxygen atom?",
      "options": [
        {
          "text": "2 (a double bond)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "1",
          "feedback": "Each O needs 2 more electrons."
        },
        {
          "text": "3",
          "feedback": "That's N₂."
        },
        {
          "text": "4",
          "feedback": "4 pairs in total, 2 to each O."
        }
      ],
      "figure": {
        "alt": "Dot-and-cross diagram of carbon dioxide, CO₂: C in the centre shares two pairs with each O atom (two double bonds); each O has two lone pairs.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 140,
            "items": [
              {
                "text": "×",
                "at": [
                  81.0,
                  84.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  81.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  81.0,
                  70.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  81.0,
                  63.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  119.0,
                  63.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  119.0,
                  70.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  119.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  119.0,
                  84.5
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  100,
                  70,
                  24
                ]
              },
              {
                "text": "C",
                "at": [
                  100,
                  75
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  70,
                  24
                ]
              },
              {
                "text": "O",
                "at": [
                  62,
                  75
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  38.4,
                  78.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  38.4,
                  69.8
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  48.2,
                  93.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  42.3,
                  87.8
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  138,
                  70,
                  24
                ]
              },
              {
                "text": "O",
                "at": [
                  138,
                  75
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  161.6,
                  69.8
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  161.6,
                  78.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  151.8,
                  54.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  157.7,
                  60.2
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
      "id": "covalent-bonding.p-d-c2h4",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** the diagram shows ethene, C₂H₄. How many shared pairs are between the two carbon atoms, and how many electrons are in each carbon's outer shell?",
      "fields": [
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "C–C shared pairs"
        },
        {
          "answers": [
            "8"
          ],
          "format": "denary",
          "label": "Outer electrons on each C"
        }
      ],
      "explanation": "A C=C double bond (2 pairs) and two C–H bonds on each carbon: 4 pairs, 8 electrons.",
      "form": "diagram",
      "figure": {
        "alt": "Dot-and-cross diagram of ethene, C₂H₄: the two C atoms share two pairs (a double bond) and each C shares one pair with each of two H atoms.",
        "panels": [
          {
            "type": "scene",
            "w": 210,
            "h": 150,
            "items": [
              {
                "text": "×",
                "at": [
                  101.0,
                  68.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  101.0,
                  75.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  101.0,
                  82.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  101.0,
                  89.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  68.1,
                  65.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  73.9,
                  61.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  73.9,
                  96.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.1,
                  92.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  128.1,
                  61.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  133.9,
                  65.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  133.9,
                  92.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  128.1,
                  96.5
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  82,
                  75,
                  24
                ]
              },
              {
                "text": "C",
                "at": [
                  82,
                  80
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  120,
                  75,
                  24
                ]
              },
              {
                "text": "C",
                "at": [
                  120,
                  80
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  60,
                  44,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  60,
                  49
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  60,
                  106,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  60,
                  111
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  142,
                  44,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  142,
                  49
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  142,
                  106,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  142,
                  111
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
      "id": "covalent-bonding.p-st-ammonia",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Ammonia, NH₃, is a gas made of simple molecules. Nitrogen has proton number 7.",
      "parts": [
        {
          "kind": "typed",
          "id": "covalent-bonding.p-st-ammonia-1",
          "question": "Give the electronic configuration of nitrogen.",
          "fields": [
            {
              "answers": [
                "2,5"
              ],
              "format": "config",
              "label": "N"
            }
          ],
          "explanation": "2,5.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "covalent-bonding.p-st-ammonia-2",
          "question": "Describe the bonding in an ammonia molecule.",
          "modelAnswer": "Nitrogen shares one pair of electrons with each of three hydrogen atoms (three covalent bonds).\nNitrogen has one lone pair, giving it 8 outer electrons.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "covalent-bonding.p-st-ammonia-3",
          "question": "How many electrons does each hydrogen atom have in its shell in NH₃?",
          "options": [
            {
              "text": "8",
              "feedback": "The first shell holds only 2."
            },
            {
              "text": "1",
              "feedback": "It also counts the shared electron from N."
            },
            {
              "text": "0",
              "feedback": "It shares a pair."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "Yes. A full first shell."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "covalent-bonding.p-ch3oh",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** how many lone pairs are in a methanol molecule, CH₃OH?",
      "options": [
        {
          "text": "4",
          "feedback": "Only O has lone pairs here."
        },
        {
          "text": "1",
          "feedback": "O has 6 outer electrons, 2 shared."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "Yes. Both on the oxygen atom."
        },
        {
          "text": "0",
          "feedback": "O has two lone pairs."
        }
      ],
      "extended": true
    },
    {
      "id": "covalent-bonding.p-c2h4-bonds",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** how many shared pairs of electrons are in a molecule of ethene, C₂H₄?",
      "options": [
        {
          "text": "4",
          "feedback": "Don't forget the C=C double bond."
        },
        {
          "text": "5",
          "feedback": "C=C counts as 2 pairs."
        },
        {
          "text": "12",
          "feedback": "That's the number of shared electrons."
        },
        {
          "text": "6",
          "correct": true,
          "feedback": "Yes. 2 in C=C and 4 in C–H bonds."
        }
      ],
      "extended": true
    },
    {
      "id": "covalent-bonding.p-electrons",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** how many electrons are shared in total in a nitrogen molecule, N₂?",
      "options": [
        {
          "text": "6",
          "correct": true,
          "feedback": "Yes. Three pairs."
        },
        {
          "text": "2",
          "feedback": "That's one pair."
        },
        {
          "text": "3",
          "feedback": "A triple bond is 3 pairs: 6 electrons."
        },
        {
          "text": "10",
          "feedback": "That's all the outer electrons."
        }
      ],
      "extended": true
    },
    {
      "id": "covalent-bonding.p-compare",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which molecule contains exactly three shared pairs of electrons?",
      "options": [
        {
          "text": "H₂O",
          "feedback": "Water has 2."
        },
        {
          "text": "CH₄",
          "feedback": "Methane has 4."
        },
        {
          "text": "HCl",
          "feedback": "HCl has 1."
        },
        {
          "text": "NH₃",
          "correct": true,
          "feedback": "Yes. One with each of three H atoms."
        }
      ]
    },
    {
      "id": "covalent-bonding.p-def-double",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state what is meant by a double covalent bond.",
      "modelAnswer": "Two pairs of electrons shared between two atoms.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "covalent-bonding.p-short-o2",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why the two atoms in an oxygen molecule form a double bond rather than a single bond.",
      "modelAnswer": "Each oxygen atom (2,6) needs two more electrons to fill its outer shell.\nSharing two pairs gives each atom 8 outer electrons; one pair would leave each with only 7.",
      "form": "short",
      "extended": true
    },
    {
      "id": "covalent-bonding.p-c-ch3oh",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** for a methanol molecule, CH₃OH, give the total number of shared pairs and the total number of outer-shell electrons shown in its dot-and-cross diagram.",
      "fields": [
        {
          "answers": [
            "5"
          ],
          "format": "denary",
          "label": "Shared pairs"
        },
        {
          "answers": [
            "14"
          ],
          "format": "denary",
          "label": "Total outer electrons"
        }
      ],
      "explanation": "Bonds: 3 C–H, 1 C–O, 1 O–H = 5 pairs. Electrons: C 4 + O 6 + 4 H = 14.",
      "form": "calculation",
      "extended": true
    },
    {
      "id": "covalent-bonding.p-desc-co2",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** describe the bonding in carbon dioxide, CO₂, and show that every atom has a full outer shell.",
      "modelAnswer": "Carbon (2,4) shares two pairs of electrons with each oxygen atom, forming two double bonds (O=C=O).\nCarbon then has 4 shared pairs: 8 outer electrons.\nEach oxygen has 2 shared pairs and 2 lone pairs: 8 outer electrons.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "covalent-bonding.p-d-error",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the diagram shows a molecule of nitrogen, N₂. How many electrons does each nitrogen atom have in its outer shell, including shared ones?",
      "options": [
        {
          "text": "6",
          "feedback": "Add the lone pair."
        },
        {
          "text": "5",
          "feedback": "That's before bonding."
        },
        {
          "text": "8",
          "correct": true,
          "feedback": "Yes. 6 shared (3 pairs) plus a lone pair."
        },
        {
          "text": "10",
          "feedback": "That's both atoms' outer electrons."
        }
      ],
      "figure": {
        "alt": "Dot-and-cross diagram of a nitrogen molecule, N₂: two N atoms share three pairs of electrons (a triple bond); each has one lone pair.",
        "panels": [
          {
            "type": "scene",
            "w": 200,
            "h": 140,
            "items": [
              {
                "text": "×",
                "at": [
                  99.0,
                  56.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  99.0,
                  63.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  99.0,
                  70.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  99.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  99.0,
                  84.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  99.0,
                  91.5
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  80,
                  70,
                  24
                ]
              },
              {
                "text": "N",
                "at": [
                  80,
                  75
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  56.4,
                  78.2
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  56.4,
                  69.8
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  118,
                  70,
                  24
                ]
              },
              {
                "text": "N",
                "at": [
                  118,
                  75
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  141.6,
                  69.8
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  141.6,
                  78.2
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
      "id": "covalent-bonding.p-d-ch3oh",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** the diagram shows methanol, CH₃OH. How many lone pairs are on the oxygen atom, and how many bonds does carbon form?",
      "fields": [
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "Lone pairs on O"
        },
        {
          "answers": [
            "4"
          ],
          "format": "denary",
          "label": "Bonds from C"
        }
      ],
      "explanation": "O: 6 outer electrons, 2 shared, 4 in 2 lone pairs. C: three C–H bonds and one C–O bond.",
      "form": "diagram",
      "figure": {
        "alt": "Dot-and-cross diagram of methanol, CH₃OH: C shares one pair with each of three H atoms and one with O; O shares one pair with C and one with H, and has two lone pairs.",
        "panels": [
          {
            "type": "scene",
            "w": 210,
            "h": 150,
            "items": [
              {
                "text": "×",
                "at": [
                  101.0,
                  75.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  101.0,
                  82.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  78.5,
                  60.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  85.5,
                  60.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  85.5,
                  98.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  78.5,
                  98.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  63.0,
                  82.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  63.0,
                  75.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  139.0,
                  75.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  139.0,
                  82.5
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  82,
                  75,
                  24
                ]
              },
              {
                "text": "C",
                "at": [
                  82,
                  80
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  120,
                  75,
                  24
                ]
              },
              {
                "text": "O",
                "at": [
                  120,
                  80
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  115.8,
                  55.4
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  124.2,
                  55.4
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  124.2,
                  102.6
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  115.8,
                  102.6
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  82,
                  37,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  82,
                  42
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  82,
                  113,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  82,
                  118
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  44,
                  75,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  44,
                  80
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  158,
                  75,
                  24
                ]
              },
              {
                "text": "H",
                "at": [
                  158,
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
      "id": "covalent-bonding.p-st-compare",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "**Extended:** hydrogen, oxygen and nitrogen all exist as diatomic molecules: H₂, O₂ and N₂.",
      "parts": [
        {
          "kind": "grid",
          "id": "covalent-bonding.p-st-compare-1",
          "question": "Tick (✓) the type of bond in each molecule.",
          "columns": [
            "Single",
            "Double",
            "Triple"
          ],
          "rows": [
            {
              "label": "H₂",
              "answer": [
                0
              ]
            },
            {
              "label": "O₂",
              "answer": [
                1
              ]
            },
            {
              "label": "N₂",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "H needs 1 electron (single), O needs 2 (double), N needs 3 (triple).",
          "marks": 3
        },
        {
          "kind": "typed",
          "id": "covalent-bonding.p-st-compare-2",
          "question": "How many electrons are shared in O₂ and in N₂?",
          "fields": [
            {
              "answers": [
                "4"
              ],
              "format": "denary",
              "label": "O₂"
            },
            {
              "answers": [
                "6"
              ],
              "format": "denary",
              "label": "N₂"
            }
          ],
          "explanation": "Two pairs (4) and three pairs (6).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "covalent-bonding.p-st-compare-3",
          "question": "Explain why all three are gases at room temperature.",
          "modelAnswer": "They are simple molecules with weak intermolecular forces between them.\nLittle energy is needed to overcome these forces, so their boiling points are very low.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
