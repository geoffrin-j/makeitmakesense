import type { Topic } from "../../schema";

export const ionicBonding: Topic = {
  id: "ionic-bonding",
  title: "Ions and ionic bonding",
  summary: "Sodium hands an electron to chlorine and both become stable ions. Cations, anions, ionic bonds and dot-and-cross diagrams.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Sodium (2,8,1) has one electron more than a full shell. Chlorine (2,8,7) is one electron short of a full shell."],
      question: {
        kind: "mcq",
        id: "ionic-bonding.swap",
        question: "What happens when they react?",
        options: [
          { text: "Sodium transfers its outer electron to chlorine, so both get full outer shells", correct: true, feedback: "Yes. Sodium becomes Na⁺ and chlorine becomes Cl⁻." },
          { text: "Chlorine gives seven electrons to sodium", feedback: "Losing one electron is far easier than losing seven." },
          { text: "They share their outer electrons", feedback: "Metals and non-metals transfer electrons; sharing happens between non-metals." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An **ion** is a charged particle formed when an atom loses or gains electrons. Metal atoms **lose** electrons to form **positive ions**, called **cations** (Na⁺, Mg²⁺). Non-metal atoms **gain** electrons to form **negative ions**, called **anions** (Cl⁻, O²⁻).",
        "The charge equals the number of electrons lost or gained: Group I → 1+, Group II → 2+, Group VI → 2−, Group VII → 1−.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ionic-bonding.ca",
        question: "Calcium is in Group II. What ion does it form?",
        options: [
          { text: "Ca²⁺", correct: true, feedback: "Yes. It loses its 2 outer electrons." },
          { text: "Ca²⁻", feedback: "Metals lose electrons, forming positive ions." },
          { text: "Ca⁺", feedback: "It loses 2 electrons, so 2+." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ionic bond",
      statement: "An ionic bond is a strong electrostatic attraction between oppositely charged ions.",
    },
    {
      type: "visual",
      visual: "ionic-transfer",
      caption: "Choose a metal and a non-metal, then transfer the electrons. The dot-and-cross diagram shows the ions formed.",
    },
    {
      type: "chat",
      messages: [
        "**Dot-and-cross diagrams** show where electrons come from: one atom's electrons as dots, the other's as crosses. For sodium chloride, draw [Na]⁺ with a full outer shell and [Cl]⁻ with 7 crosses and 1 dot (the electron from sodium), each in square brackets with its charge.",
        "**Extended:** the same works for other metals and non-metals. Magnesium (2,8,2) gives 2 electrons to oxygen (2,6): [Mg]²⁺ and [O]²⁻ with 6 crosses and 2 dots. In calcium chloride, one Ca gives one electron to each of two Cl atoms: CaCl₂.",
      ],
    },
    {
      type: "trap",
      messages: ["A student draws sodium chloride with Na and Cl sharing a pair of electrons between overlapping circles."],
      question: {
        kind: "mcq",
        id: "ionic-bonding.sharing",
        question: "What's wrong?",
        options: [
          { text: "Ionic bonding is a transfer of electrons, giving separate ions with charges, not sharing", correct: true, feedback: "Yes. Overlapping circles show covalent bonding." },
          { text: "Nothing: ionic bonds are shared electrons", feedback: "Shared electrons make covalent bonds." },
          { text: "The circles should overlap more", feedback: "Ions should be drawn separately, with brackets and charges." },
          { text: "Sodium should have 7 electrons", feedback: "Na⁺ has a full outer shell of 8." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "ionic-bonding.teach",
      prompt: "Teach it: describe how sodium and chlorine atoms form an ionic bond, and describe the dot-and-cross diagram.",
      modelAnswer:
        "A sodium atom (2,8,1) transfers its one outer electron to a chlorine atom (2,8,7). The sodium atom becomes a positive ion, Na⁺ (2,8), and the chlorine atom becomes a negative ion, Cl⁻ (2,8,8); both have full outer shells. The oppositely charged ions attract each other strongly: this electrostatic attraction is the ionic bond. In the dot-and-cross diagram, Na⁺ is drawn with a full outer shell in brackets with a + charge, and Cl⁻ with 7 crosses and 1 dot in brackets with a − charge.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "ionic-bonding.exam-anion",
          question: "Which is an anion?",
          options: [
            { text: "Br⁻", correct: true, feedback: "Yes. A negative ion." },
            { text: "K⁺", feedback: "That's a cation." },
            { text: "Mg²⁺", feedback: "That's a cation." },
            { text: "Ne", feedback: "That's an atom, not an ion." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "ionic-bonding.exam-define",
          question: "State what is meant by an ionic bond. [1]",
          modelAnswer: "A strong electrostatic attraction between oppositely charged ions.",
        },
        {
          format: "structured",
          kind: "written",
          id: "ionic-bonding.exam-li",
          question: "Describe how a lithium atom (2,1) forms a lithium ion. [2]",
          modelAnswer: "The lithium atom loses its one outer electron.\nIt becomes a positive ion, Li⁺, with the configuration 2.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Cation", meaning: "A positive ion, formed when an atom loses electrons (metals)." },
        { term: "Anion", meaning: "A negative ion, formed when an atom gains electrons (non-metals)." },
        { term: "Ionic bond", meaning: "A strong electrostatic attraction between oppositely charged ions." },
      ],
      points: [
        "Group I: 1+, Group II: 2+, Group III: 3+, Group VI: 2−, Group VII: 1−.",
        "Ions formed by electron transfer have full outer shells (noble gas configurations).",
        "Dot-and-cross: separate ions in square brackets with charges; transferred electrons shown with the other symbol.",
        "Extended: e.g. MgO (2 electrons transferred), CaCl₂ (one Ca to two Cl).",
      ],
      mistakes: [
        "Don't draw ionic compounds with overlapping circles (that's covalent).",
        "Don't forget brackets and charges on ions.",
      ],
      examTips: [
        "Say \"transfer\" of electrons for ionic, and \"electrostatic attraction between oppositely charged ions\" for the bond.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ionic-bonding.p-ion",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is an ion?",
      "options": [
        {
          "text": "A molecule with no charge",
          "feedback": "Ions are charged."
        },
        {
          "text": "A pure element",
          "feedback": "Ions have gained or lost electrons."
        },
        {
          "text": "An atom with extra neutrons",
          "feedback": "That's an isotope."
        },
        {
          "text": "An atom or group of atoms with an electric charge",
          "correct": true,
          "feedback": "Yes. It has gained or lost electrons."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-cation",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How does a sodium atom become a sodium ion, Na⁺?",
      "options": [
        {
          "text": "It loses one proton",
          "feedback": "The nucleus doesn't change."
        },
        {
          "text": "It gains one proton",
          "feedback": "Protons never change in bonding."
        },
        {
          "text": "It loses one electron",
          "correct": true,
          "feedback": "Yes. Losing a negative electron leaves a positive ion."
        },
        {
          "text": "It gains one electron",
          "feedback": "Gaining makes a negative ion."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-anion",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What charge does an ion of a Group VII element have?",
      "options": [
        {
          "text": "1−",
          "correct": true,
          "feedback": "Yes. It gains one electron."
        },
        {
          "text": "1+",
          "feedback": "Non-metals gain electrons."
        },
        {
          "text": "7−",
          "feedback": "It only needs one more electron."
        },
        {
          "text": "2−",
          "feedback": "That's Group VI."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-bond",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is an ionic bond?",
      "options": [
        {
          "text": "A strong electrostatic attraction between oppositely charged ions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A shared pair of electrons",
          "feedback": "That's covalent."
        },
        {
          "text": "Attraction between ions and delocalised electrons",
          "feedback": "That's metallic."
        },
        {
          "text": "A weak force between molecules",
          "feedback": "That's intermolecular."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which pair of elements will form an ionic compound?",
      "options": [
        {
          "text": "Carbon and oxygen",
          "feedback": "Two non-metals: covalent."
        },
        {
          "text": "Copper and zinc",
          "feedback": "Two metals: an alloy."
        },
        {
          "text": "Hydrogen and chlorine",
          "feedback": "Two non-metals: covalent."
        },
        {
          "text": "Potassium and chlorine",
          "correct": true,
          "feedback": "Yes. A metal and a non-metal."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-group2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the charge on a magnesium ion?",
      "options": [
        {
          "text": "12+",
          "feedback": "That's the proton number."
        },
        {
          "text": "2+",
          "correct": true,
          "feedback": "Yes. Mg loses its two outer electrons."
        },
        {
          "text": "2−",
          "feedback": "Metals lose electrons."
        },
        {
          "text": "1+",
          "feedback": "Mg is in Group II."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-def-ion",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by an ion.",
      "modelAnswer": "An atom or group of atoms that has gained or lost electrons, so it has a charge.",
      "form": "definition"
    },
    {
      "id": "ionic-bonding.p-def-bond",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define an ionic bond.",
      "modelAnswer": "A strong electrostatic attraction\nbetween oppositely charged ions.",
      "form": "definition"
    },
    {
      "id": "ionic-bonding.p-short-na",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how a sodium atom (2,8,1) becomes a sodium ion, and give the ion's charge.",
      "modelAnswer": "It loses one electron (its outer electron).\nIt becomes Na⁺, with a charge of 1+ (configuration 2,8).",
      "form": "short"
    },
    {
      "id": "ionic-bonding.p-c-mgo",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Magnesium (Group II) reacts with oxygen (Group VI) to form magnesium oxide. Give the number of electrons each magnesium atom transfers, and the charge number on the oxide ion (just the number).",
      "fields": [
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "Electrons transferred"
        },
        {
          "answers": [
            "2",
            "-2",
            "2-"
          ],
          "format": "text",
          "label": "Charge on oxide ion"
        }
      ],
      "explanation": "Mg loses 2 electrons (2,8,2 → 2,8); O gains them (2,6 → 2,8), forming O²⁻.",
      "form": "calculation"
    },
    {
      "id": "ionic-bonding.p-desc-nacl",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how sodium and chlorine atoms form the ionic compound sodium chloride.",
      "modelAnswer": "Sodium atoms lose one electron each to form Na⁺ ions.\nChlorine atoms gain one electron each to form Cl⁻ ions.\nThe oppositely charged ions are held together by strong electrostatic attraction (ionic bonds).",
      "form": "descriptive"
    },
    {
      "id": "ionic-bonding.p-d-nacl",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows the ions in sodium chloride. Why does the chloride ion have one dot among its crosses?",
      "options": [
        {
          "text": "It's a shared pair",
          "feedback": "Ionic diagrams show no sharing."
        },
        {
          "text": "It's a mistake",
          "feedback": "It shows the gained electron."
        },
        {
          "text": "The dot is the electron transferred from sodium",
          "correct": true,
          "feedback": "Yes. Dots and crosses show which atom each electron came from."
        },
        {
          "text": "Chlorine has one proton missing",
          "feedback": "Protons aren't shown."
        }
      ],
      "figure": {
        "alt": "Dot-and-cross diagram of sodium chloride: [Na]⁺ with a full outer shell of 8 dots, and [Cl]⁻ with a full outer shell of 7 crosses and 1 dot (the electron gained from sodium).",
        "panels": [
          {
            "type": "scene",
            "w": 205,
            "h": 100,
            "items": [
              {
                "text": "Na",
                "at": [
                  45,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  45,
                  50,
                  24
                ]
              },
              {
                "text": "•",
                "at": [
                  40.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  50.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  21.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  50.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  40.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  21.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  12,
                  17,
                  12,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  12,
                  17,
                  18,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  12,
                  83,
                  18,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  17,
                  78,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  17,
                  72,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  83,
                  72,
                  83
                ],
                "thin": true
              },
              {
                "text": "+",
                "at": [
                  82,
                  21
                ],
                "anchor": "start"
              },
              {
                "text": "Cl",
                "at": [
                  140,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  140,
                  50,
                  24
                ]
              },
              {
                "text": "×",
                "at": [
                  135.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  163.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  145.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  116.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  145.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  163.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  135.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  116.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  107,
                  17,
                  107,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  107,
                  17,
                  113,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  107,
                  83,
                  113,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  17,
                  173,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  17,
                  167,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  83,
                  167,
                  83
                ],
                "thin": true
              },
              {
                "text": "−",
                "at": [
                  177,
                  21
                ],
                "anchor": "start"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "ionic-bonding.p-d-mgo",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Look at the diagram of magnesium oxide. How many electrons are in the outer shell of each ion, and how many electrons did oxygen gain?",
      "fields": [
        {
          "answers": [
            "8"
          ],
          "format": "denary",
          "label": "Outer electrons on each ion"
        },
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "Electrons gained by oxygen"
        }
      ],
      "explanation": "Both ions have 8 outer electrons; the 2 dots on the oxide ion came from magnesium.",
      "form": "diagram",
      "figure": {
        "alt": "Dot-and-cross diagram of magnesium oxide: [Mg]²⁺ with a full outer shell of 8 dots, and [O]²⁻ with 6 crosses and 2 dots (two electrons gained from magnesium).",
        "panels": [
          {
            "type": "scene",
            "w": 205,
            "h": 100,
            "items": [
              {
                "text": "Mg",
                "at": [
                  45,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  45,
                  50,
                  24
                ]
              },
              {
                "text": "•",
                "at": [
                  40.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  50.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  21.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  50.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  40.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  21.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  12,
                  17,
                  12,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  12,
                  17,
                  18,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  12,
                  83,
                  18,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  17,
                  78,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  17,
                  72,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  83,
                  72,
                  83
                ],
                "thin": true
              },
              {
                "text": "2+",
                "at": [
                  82,
                  21
                ],
                "anchor": "start"
              },
              {
                "text": "O",
                "at": [
                  140,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  140,
                  50,
                  24
                ]
              },
              {
                "text": "×",
                "at": [
                  135.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  163.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  145.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  116.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  145.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  163.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  135.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  116.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  107,
                  17,
                  107,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  107,
                  17,
                  113,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  107,
                  83,
                  113,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  17,
                  173,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  17,
                  167,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  83,
                  167,
                  83
                ],
                "thin": true
              },
              {
                "text": "2−",
                "at": [
                  177,
                  21
                ],
                "anchor": "start"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "ionic-bonding.p-st-kcl",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Potassium (2,8,8,1) reacts with chlorine (2,8,7) to form potassium chloride.",
      "parts": [
        {
          "kind": "mcq",
          "id": "ionic-bonding.p-st-kcl-1",
          "question": "What happens to the potassium atom?",
          "options": [
            {
              "text": "It loses one electron",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It gains one electron",
              "feedback": "Metals lose electrons."
            },
            {
              "text": "It gains seven electrons",
              "feedback": "Losing one is easier."
            },
            {
              "text": "It shares one electron",
              "feedback": "That's covalent."
            }
          ]
        },
        {
          "kind": "typed",
          "id": "ionic-bonding.p-st-kcl-2",
          "question": "Give the electronic configurations of the potassium ion and the chloride ion.",
          "fields": [
            {
              "answers": [
                "2,8,8"
              ],
              "format": "config",
              "label": "K⁺"
            },
            {
              "answers": [
                "2,8,8"
              ],
              "format": "config",
              "label": "Cl⁻"
            }
          ],
          "explanation": "Both are 2,8,8, the configuration of argon.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "ionic-bonding.p-st-kcl-3",
          "question": "Explain what holds the ions together in potassium chloride.",
          "modelAnswer": "There is a strong electrostatic attraction\nbetween the oppositely charged K⁺ and Cl⁻ ions (an ionic bond).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "ionic-bonding.p-o-ion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An oxygen atom (2,6) forms an ion. What is its configuration and charge?",
      "options": [
        {
          "text": "2,8 and 2+",
          "feedback": "Gaining electrons gives a negative charge."
        },
        {
          "text": "2,6 and 2+",
          "feedback": "Non-metals gain electrons."
        },
        {
          "text": "2,4 and 2+",
          "feedback": "It gains, not loses."
        },
        {
          "text": "2,8 and 2−",
          "correct": true,
          "feedback": "Yes. It gains two electrons."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-al",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What ion does aluminium (2,8,3) form?",
      "options": [
        {
          "text": "Al⁺",
          "feedback": "It loses all three outer electrons."
        },
        {
          "text": "Al⁵⁻",
          "feedback": "Losing 3 is easier than gaining 5."
        },
        {
          "text": "Al³⁺",
          "correct": true,
          "feedback": "Yes. It loses three electrons."
        },
        {
          "text": "Al³⁻",
          "feedback": "Metals lose electrons."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-noble",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why do Na⁺ and F⁻ ions both have the configuration 2,8?",
      "options": [
        {
          "text": "They share electrons",
          "feedback": "Ionic bonding transfers electrons."
        },
        {
          "text": "They have the same number of protons",
          "feedback": "Na has 11, F has 9."
        },
        {
          "text": "Each atom loses or gains electrons to reach the configuration of a noble gas (neon)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are both from Group I",
          "feedback": "F is in Group VII."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-cacl2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In calcium chloride, how many chloride ions are there for each calcium ion?",
      "options": [
        {
          "text": "2",
          "correct": true,
          "feedback": "Yes. Ca²⁺ needs two Cl⁻ to balance the charge: CaCl₂."
        },
        {
          "text": "½",
          "feedback": "Each Ca gives away two electrons."
        },
        {
          "text": "3",
          "feedback": "Ca²⁺ only balances two 1− charges."
        },
        {
          "text": "1",
          "feedback": "The charges wouldn't balance."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-s-ion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the formula of the ion formed by sulfur (Group VI)?",
      "options": [
        {
          "text": "S⁻",
          "feedback": "It needs two electrons."
        },
        {
          "text": "S²⁻",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "S²⁺",
          "feedback": "Non-metals gain electrons."
        },
        {
          "text": "S⁶⁺",
          "feedback": "It gains two rather than losing six."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-def-cation",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a positive ion (cation), and how one forms.",
      "modelAnswer": "A particle with a positive charge, formed when an atom loses one or more electrons.",
      "form": "definition"
    },
    {
      "id": "ionic-bonding.p-short-noble",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why calcium forms Ca²⁺ ions and not Ca⁺ ions.",
      "modelAnswer": "Calcium (2,8,8,2) has two outer electrons.\nIt loses both to get a full outer shell (2,8,8, like argon), giving a 2+ charge.",
      "form": "short"
    },
    {
      "id": "ionic-bonding.p-c-al2o3",
      "kind": "typed",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** aluminium forms Al³⁺ ions and oxygen forms O²⁻ ions. Give the number of each ion needed for the charges to balance, and the formula.",
      "fields": [
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "Al³⁺ ions"
        },
        {
          "answers": [
            "3"
          ],
          "format": "denary",
          "label": "O²⁻ ions"
        },
        {
          "answers": [
            "Al2O3",
            "Al₂O₃"
          ],
          "format": "text",
          "label": "Formula"
        }
      ],
      "explanation": "2 × (+3) = +6 and 3 × (−2) = −6, so Al₂O₃.",
      "form": "calculation",
      "extended": true
    },
    {
      "id": "ionic-bonding.p-desc-mgo",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe, in terms of electrons, the formation of magnesium oxide from magnesium (2,8,2) and oxygen (2,6).",
      "modelAnswer": "Each magnesium atom loses two electrons to form Mg²⁺ (2,8).\nEach oxygen atom gains these two electrons to form O²⁻ (2,8).\nThe oppositely charged ions attract strongly, forming a giant ionic lattice.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "ionic-bonding.p-d-k2o",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** the diagram shows the ions in an ionic compound of potassium and oxygen. Give its formula and the number of electrons transferred in total.",
      "fields": [
        {
          "answers": [
            "K2O",
            "K₂O"
          ],
          "format": "text",
          "label": "Formula"
        },
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "Electrons transferred"
        }
      ],
      "explanation": "Two K atoms each lose one electron; one O atom gains both: K₂O.",
      "form": "diagram",
      "figure": {
        "alt": "Dot-and-cross diagram of an ionic compound: two [K]⁺ ions, each with 8 dots, and one [O]²⁻ ion with 6 crosses and 2 dots.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 100,
            "items": [
              {
                "text": "K",
                "at": [
                  45,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  45,
                  50,
                  24
                ]
              },
              {
                "text": "•",
                "at": [
                  40.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  50.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  21.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  50.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  40.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  21.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  12,
                  17,
                  12,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  12,
                  17,
                  18,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  12,
                  83,
                  18,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  17,
                  78,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  17,
                  72,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  83,
                  72,
                  83
                ],
                "thin": true
              },
              {
                "text": "+",
                "at": [
                  82,
                  21
                ],
                "anchor": "start"
              },
              {
                "text": "O",
                "at": [
                  140,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  140,
                  50,
                  24
                ]
              },
              {
                "text": "×",
                "at": [
                  135.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  163.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  145.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  116.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  145.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  163.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  135.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  116.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  107,
                  17,
                  107,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  107,
                  17,
                  113,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  107,
                  83,
                  113,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  17,
                  173,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  17,
                  167,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  83,
                  167,
                  83
                ],
                "thin": true
              },
              {
                "text": "2−",
                "at": [
                  177,
                  21
                ],
                "anchor": "start"
              },
              {
                "text": "K",
                "at": [
                  235,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  235,
                  50,
                  24
                ]
              },
              {
                "text": "•",
                "at": [
                  230.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  258.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  240.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  211.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  240.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  258.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  230.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  211.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  202,
                  17,
                  202,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  202,
                  17,
                  208,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  202,
                  83,
                  208,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  268,
                  17,
                  268,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  268,
                  17,
                  262,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  268,
                  83,
                  262,
                  83
                ],
                "thin": true
              },
              {
                "text": "+",
                "at": [
                  272,
                  21
                ],
                "anchor": "start"
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "ionic-bonding.p-d-wrong",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A student drew this diagram for sodium chloride. What is wrong with it?",
      "options": [
        {
          "text": "Sodium should have 1 outer electron",
          "feedback": "Na⁺ has a full outer shell after losing it."
        },
        {
          "text": "The charges should be swapped",
          "feedback": "Na⁺ and Cl⁻ are correct."
        },
        {
          "text": "The brackets should be removed",
          "feedback": "Ions are drawn in brackets."
        },
        {
          "text": "The chloride ion should have 8 outer electrons (7 crosses and 1 dot)",
          "correct": true,
          "feedback": "Yes. The electron from sodium is missing."
        }
      ],
      "figure": {
        "alt": "Dot-and-cross diagram labelled sodium chloride: [Na]⁺ with 8 dots, and [Cl]⁻ with only 7 crosses in its outer shell.",
        "panels": [
          {
            "type": "scene",
            "w": 205,
            "h": 100,
            "items": [
              {
                "text": "Na",
                "at": [
                  45,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  45,
                  50,
                  24
                ]
              },
              {
                "text": "•",
                "at": [
                  40.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  50.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  21.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  50.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  40.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  21.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  12,
                  17,
                  12,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  12,
                  17,
                  18,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  12,
                  83,
                  18,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  17,
                  78,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  17,
                  72,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  83,
                  72,
                  83
                ],
                "thin": true
              },
              {
                "text": "+",
                "at": [
                  82,
                  21
                ],
                "anchor": "start"
              },
              {
                "text": "Cl",
                "at": [
                  140,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  140,
                  50,
                  24
                ]
              },
              {
                "text": "×",
                "at": [
                  135.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  163.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  145.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  116.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  145.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  163.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  135.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  107,
                  17,
                  107,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  107,
                  17,
                  113,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  107,
                  83,
                  113,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  17,
                  173,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  17,
                  167,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  83,
                  167,
                  83
                ],
                "thin": true
              },
              {
                "text": "−",
                "at": [
                  177,
                  21
                ],
                "anchor": "start"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "ionic-bonding.p-st-cao",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Calcium (proton number 20) reacts with oxygen (proton number 8) to form calcium oxide.",
      "parts": [
        {
          "kind": "typed",
          "id": "ionic-bonding.p-st-cao-1",
          "question": "Give the electronic configurations of a calcium atom and an oxygen atom.",
          "fields": [
            {
              "answers": [
                "2,8,8,2"
              ],
              "format": "config",
              "label": "Ca"
            },
            {
              "answers": [
                "2,6"
              ],
              "format": "config",
              "label": "O"
            }
          ],
          "explanation": "Ca: 2,8,8,2. O: 2,6.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "ionic-bonding.p-st-cao-2",
          "question": "Describe the electron transfer that takes place.",
          "modelAnswer": "Each calcium atom loses its two outer electrons.\nEach oxygen atom gains two electrons.",
          "marks": 2
        },
        {
          "kind": "typed",
          "id": "ionic-bonding.p-st-cao-3",
          "question": "Give the formulae of the two ions.",
          "fields": [
            {
              "answers": [
                "Ca2+",
                "Ca²⁺"
              ],
              "format": "text",
              "label": "Calcium ion"
            },
            {
              "answers": [
                "O2-",
                "O²⁻",
                "O2−"
              ],
              "format": "text",
              "label": "Oxide ion"
            }
          ],
          "explanation": "Ca²⁺ and O²⁻.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "ionic-bonding.p-transfer",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** when lithium reacts with nitrogen to form Li₃N, how many electrons does each nitrogen atom gain?",
      "options": [
        {
          "text": "5",
          "feedback": "N has 5 outer electrons and needs 3 more."
        },
        {
          "text": "8",
          "feedback": "It needs only 3 to fill its shell."
        },
        {
          "text": "3",
          "correct": true,
          "feedback": "Yes. N (2,5) gains 3 to become N³⁻; three Li each lose 1."
        },
        {
          "text": "1",
          "feedback": "Three Li atoms each give one."
        }
      ],
      "extended": true
    },
    {
      "id": "ionic-bonding.p-isoelectronic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which ion does NOT have the same electronic configuration as neon?",
      "options": [
        {
          "text": "Al³⁺",
          "feedback": "Al³⁺ is 2,8."
        },
        {
          "text": "O²⁻",
          "feedback": "O²⁻ is 2,8."
        },
        {
          "text": "Na⁺",
          "feedback": "Na⁺ is 2,8."
        },
        {
          "text": "K⁺",
          "correct": true,
          "feedback": "Yes. K⁺ is 2,8,8, like argon."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** element X forms X³⁺ ions and element Y forms Y²⁻ ions. What is the formula of the compound?",
      "options": [
        {
          "text": "X₃Y₂",
          "feedback": "That's +9 and −4."
        },
        {
          "text": "XY",
          "feedback": "+3 and −2 don't balance."
        },
        {
          "text": "X₂Y",
          "feedback": "+6 and −2 don't balance."
        },
        {
          "text": "X₂Y₃",
          "correct": true,
          "feedback": "Yes. 2 × (+3) balances 3 × (−2)."
        }
      ],
      "extended": true
    },
    {
      "id": "ionic-bonding.p-not-ionic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which compound is NOT held together by ionic bonds?",
      "options": [
        {
          "text": "Lithium oxide, Li₂O",
          "feedback": "Metal + non-metal: ionic."
        },
        {
          "text": "Calcium fluoride, CaF₂",
          "feedback": "Ionic."
        },
        {
          "text": "Magnesium chloride, MgCl₂",
          "feedback": "Ionic."
        },
        {
          "text": "Hydrogen chloride, HCl",
          "correct": true,
          "feedback": "Yes. Two non-metals: covalent."
        }
      ]
    },
    {
      "id": "ionic-bonding.p-dc-cacl2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in a dot-and-cross diagram of calcium chloride, how many dots (calcium's electrons) appear on the chloride ions altogether?",
      "options": [
        {
          "text": "2",
          "correct": true,
          "feedback": "Yes. One on each Cl⁻."
        },
        {
          "text": "8",
          "feedback": "That's the number on the Ca²⁺ ion."
        },
        {
          "text": "1",
          "feedback": "There are two chloride ions."
        },
        {
          "text": "0",
          "feedback": "Each Cl⁻ gained one of Ca's electrons."
        }
      ],
      "extended": true
    },
    {
      "id": "ionic-bonding.p-def-anion",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a negative ion (anion), and which type of element usually forms one.",
      "modelAnswer": "A particle with a negative charge, formed when an atom gains electrons; usually formed by non-metals.",
      "form": "definition"
    },
    {
      "id": "ionic-bonding.p-short-why-ions",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why a metal atom and a non-metal atom react by transferring electrons, using lithium (2,1) and fluorine (2,7) as an example.",
      "modelAnswer": "Lithium loses its single outer electron and fluorine gains one electron.\nBoth then have a full outer shell (2 and 2,8), noble gas configurations.",
      "form": "short"
    },
    {
      "id": "ionic-bonding.p-c-ratio",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** give the formulae of the ionic compounds formed between: magnesium and nitrogen (Mg²⁺, N³⁻); and lithium and oxygen (Li⁺, O²⁻).",
      "fields": [
        {
          "answers": [
            "Mg3N2",
            "Mg₃N₂"
          ],
          "format": "text",
          "label": "Magnesium nitride"
        },
        {
          "answers": [
            "Li2O",
            "Li₂O"
          ],
          "format": "text",
          "label": "Lithium oxide"
        }
      ],
      "explanation": "3 × (+2) = +6 balances 2 × (−3) = −6: Mg₃N₂. 2 × (+1) balances −2: Li₂O.",
      "form": "calculation",
      "extended": true
    },
    {
      "id": "ionic-bonding.p-desc-cacl2",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** describe the formation of calcium chloride, CaCl₂, in terms of electron transfer, and explain the formula.",
      "modelAnswer": "Each calcium atom (2,8,8,2) loses two electrons to form Ca²⁺.\nEach chlorine atom (2,8,7) gains one electron to form Cl⁻, so two chlorine atoms are needed for each calcium atom.\nThe charges balance (+2 and 2 × −1), giving the formula CaCl₂.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "ionic-bonding.p-d-cacl2",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** the diagram shows calcium chloride. Give the total number of electrons shown on the outer shells of all three ions, and the number transferred from calcium.",
      "fields": [
        {
          "answers": [
            "24"
          ],
          "format": "denary",
          "label": "Outer electrons shown"
        },
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "Electrons transferred"
        }
      ],
      "explanation": "Each ion shows 8: 3 × 8 = 24. Calcium transferred 2 (one dot on each Cl⁻).",
      "form": "diagram",
      "figure": {
        "alt": "Dot-and-cross diagram of calcium chloride: one [Ca]²⁺ ion with 8 dots and two [Cl]⁻ ions, each with 7 crosses and 1 dot.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 100,
            "items": [
              {
                "text": "Cl",
                "at": [
                  45,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  45,
                  50,
                  24
                ]
              },
              {
                "text": "×",
                "at": [
                  40.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  68.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  50.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  21.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  50.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  68.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  40.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  21.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  12,
                  17,
                  12,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  12,
                  17,
                  18,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  12,
                  83,
                  18,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  17,
                  78,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  17,
                  72,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  78,
                  83,
                  72,
                  83
                ],
                "thin": true
              },
              {
                "text": "−",
                "at": [
                  82,
                  21
                ],
                "anchor": "start"
              },
              {
                "text": "Ca",
                "at": [
                  140,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  140,
                  50,
                  24
                ]
              },
              {
                "text": "•",
                "at": [
                  135.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  163.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  145.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  116.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  145.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  163.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  135.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  116.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  107,
                  17,
                  107,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  107,
                  17,
                  113,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  107,
                  83,
                  113,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  17,
                  173,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  17,
                  167,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  173,
                  83,
                  167,
                  83
                ],
                "thin": true
              },
              {
                "text": "2+",
                "at": [
                  177,
                  21
                ],
                "anchor": "start"
              },
              {
                "text": "Cl",
                "at": [
                  235,
                  55
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  235,
                  50,
                  24
                ]
              },
              {
                "text": "×",
                "at": [
                  230.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  258.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  240.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  211.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  240.0,
                  30.5
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  258.5,
                  59.0
                ],
                "anchor": "middle"
              },
              {
                "text": "×",
                "at": [
                  230.0,
                  77.5
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  211.5,
                  49.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  202,
                  17,
                  202,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  202,
                  17,
                  208,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  202,
                  83,
                  208,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  268,
                  17,
                  268,
                  83
                ],
                "thin": true
              },
              {
                "line": [
                  268,
                  17,
                  262,
                  17
                ],
                "thin": true
              },
              {
                "line": [
                  268,
                  83,
                  262,
                  83
                ],
                "thin": true
              },
              {
                "text": "−",
                "at": [
                  272,
                  21
                ],
                "anchor": "start"
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "ionic-bonding.p-st-unknown",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "**Extended:** element M is in Group II, Period 3. Element Z is in Group VII, Period 2.",
      "parts": [
        {
          "kind": "typed",
          "id": "ionic-bonding.p-st-unknown-1",
          "question": "Give the configurations of M and Z atoms.",
          "fields": [
            {
              "answers": [
                "2,8,2"
              ],
              "format": "config",
              "label": "M"
            },
            {
              "answers": [
                "2,7"
              ],
              "format": "config",
              "label": "Z"
            }
          ],
          "explanation": "M is magnesium (2,8,2); Z is fluorine (2,7).",
          "marks": 2
        },
        {
          "kind": "typed",
          "id": "ionic-bonding.p-st-unknown-2",
          "question": "Give the formula of the compound of M and Z, using the symbols M and Z.",
          "fields": [
            {
              "answers": [
                "MZ2",
                "MZ₂"
              ],
              "format": "text",
              "label": "Formula"
            }
          ],
          "explanation": "M²⁺ and Z⁻: two Z⁻ for each M²⁺, MZ₂.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "ionic-bonding.p-st-unknown-3",
          "question": "Describe the electron transfer when M and Z react.",
          "modelAnswer": "Each M atom loses two electrons to form M²⁺.\nEach Z atom gains one electron to form Z⁻, so two Z atoms react with each M atom.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "ionic-bonding.p-st-unknown-4",
          "question": "Predict two properties of the compound.",
          "modelAnswer": "High melting point.\nConducts electricity when molten or dissolved, but not as a solid.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
