import type { Topic } from "../../schema";

export const electronConfiguration: Topic = {
  id: "electron-configuration",
  title: "Electron shells and the Periodic Table",
  summary: "Electrons fill shells in a set order: 2, then 8, then 8. Writing configurations like 2,8,3, and how they tell you an element's group and period.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Sodium, potassium and lithium are all soft metals that react violently with water, and they sit in the same column of the Periodic Table."],
      question: {
        kind: "mcq",
        id: "electron-configuration.same",
        question: "What do their atoms have in common?",
        options: [
          { text: "The same number of electrons in their outer shell (one)", correct: true, feedback: "Yes. Elements in the same group have the same number of outer electrons, so they react in similar ways." },
          { text: "The same number of protons", feedback: "Each element has a different number of protons." },
          { text: "The same mass number", feedback: "Their mass numbers are different." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Electrons are arranged in **shells** around the nucleus. For the first 20 elements: the first shell holds up to **2** electrons, the second up to **8**, the third up to **8** (and the 19th and 20th electrons go into the fourth shell).",
        "Fill the shells from the inside out. Aluminium has 13 electrons: 2 in the first shell, 8 in the second, 3 in the third. We write the **electronic configuration** as 2,8,3.",
      ],
    },
    {
      type: "visual",
      visual: "atom-builder",
      caption: "Change the number of electrons and watch the shells fill: 2, then 8, then 8.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "electron-configuration.ca",
        question: "Calcium has 20 electrons. What is its electronic configuration?",
        options: [
          { text: "2,8,8,2", correct: true, feedback: "Yes. 2 + 8 + 8 + 2 = 20." },
          { text: "2,8,10", feedback: "For the first 20 elements the third shell holds 8; the next 2 go into the fourth shell." },
          { text: "2,18", feedback: "The second shell holds only 8." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Configuration and the Periodic Table",
      statement: "The number of occupied shells equals the period number. In Groups I to VII, the number of outer-shell electrons equals the group number. Group VIII noble gases have a full outer shell.",
    },
    {
      type: "chat",
      messages: [
        "So chlorine (2,8,7) has 3 shells, so it is in Period 3, and 7 outer electrons, so it is in Group VII. Neon (2,8) and argon (2,8,8) have full outer shells, which is why noble gases are so unreactive.",
        "**Ions** have gained or lost electrons. Sodium (2,8,1) loses one electron to form Na⁺: 2,8. Chlorine (2,8,7) gains one to form Cl⁻: 2,8,8. Both now have full outer shells, like a noble gas.",
      ],
    },
    {
      type: "trap",
      messages: ["An element has the configuration 2,8,6."],
      question: {
        kind: "mcq",
        id: "electron-configuration.group",
        question: "Which group and period is it in?",
        options: [
          { text: "Group VI, Period 3", correct: true, feedback: "Yes. 6 outer electrons, 3 occupied shells. It's sulfur." },
          { text: "Group III, Period 6", feedback: "That swaps them. Outer electrons = group; shells = period." },
          { text: "Group VIII, Period 3", feedback: "It has 6 outer electrons, not a full shell." },
          { text: "Group VI, Period 16", feedback: "16 is the proton number; the period is the number of shells, 3." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write the electronic configurations of a magnesium atom (proton number 12) and a magnesium ion, Mg²⁺.",
      steps: [
        "Mg atom: 12 electrons: 2 in shell 1, 8 in shell 2, 2 in shell 3: 2,8,2.",
        "Mg²⁺ has lost 2 electrons, so it has 10 electrons.",
        "Mg²⁺: 2,8 (a full outer shell, like neon).",
      ],
      answer: "Mg: 2,8,2. Mg²⁺: 2,8.",
    },
    {
      type: "explain-it",
      id: "electron-configuration.teach",
      prompt: "Teach it: explain how to work out the electronic configuration of phosphorus (proton number 15), and how it tells you phosphorus's group and period.",
      modelAnswer:
        "Phosphorus has 15 protons, so a neutral atom has 15 electrons. Fill the shells from the inside: 2 in the first shell, 8 in the second, and the remaining 5 in the third, giving 2,8,5. There are three occupied shells, so phosphorus is in Period 3. It has 5 electrons in its outer shell, so it is in Group V.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "electron-configuration.exam-o",
          question: "Oxygen has proton number 8. What is the electronic configuration of an oxide ion, O²⁻?",
          options: [
            { text: "2,8", correct: true, feedback: "Yes. 8 + 2 = 10 electrons." },
            { text: "2,6", feedback: "That's the oxygen atom." },
            { text: "2,4", feedback: "The ion has gained, not lost, electrons." },
            { text: "2,8,2", feedback: "O²⁻ has 10 electrons." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "electron-configuration.exam-k",
          question: "Potassium has proton number 19. Give its electronic configuration and state its group and period. [3]",
          modelAnswer: "2,8,8,1.\nGroup I (one outer electron).\nPeriod 4 (four occupied shells).",
        },
        {
          format: "structured",
          kind: "written",
          id: "electron-configuration.exam-noble",
          question: "State one feature of the electronic configurations of the Group VIII noble gases. [1]",
          modelAnswer: "They have a full outer electron shell.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Electronic configuration", meaning: "The arrangement of electrons in shells, e.g. 2,8,3." }],
      points: [
        "Shell capacities for elements 1–20: 2, 8, 8, then the fourth shell.",
        "Number of occupied shells = period number.",
        "Outer-shell electrons = group number (Groups I–VII).",
        "Group VIII noble gases have full outer shells.",
        "Ions: positive ions have lost electrons (Na⁺ 2,8); negative ions have gained them (Cl⁻ 2,8,8).",
      ],
      mistakes: [
        "Don't put more than 8 electrons in the third shell for elements 1–20.",
        "Don't confuse group (outer electrons) with period (shells).",
      ],
      examTips: [
        "Check your configuration adds up to the number of electrons.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electron-configuration.p-shell1",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many electrons can the first shell hold?",
      "options": [
        {
          "text": "18",
          "feedback": "It holds 2."
        },
        {
          "text": "8",
          "feedback": "That's the second (and third) shell for elements 1–20."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "1",
          "feedback": "It holds 2."
        }
      ]
    },
    {
      "id": "electron-configuration.p-config-na",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the electronic configuration of sodium (proton number 11)?",
      "options": [
        {
          "text": "8,2,1",
          "feedback": "Fill from the inside: 2 first."
        },
        {
          "text": "2,9",
          "feedback": "The second shell holds 8."
        },
        {
          "text": "2,8,2",
          "feedback": "That's 12 electrons: magnesium."
        },
        {
          "text": "2,8,1",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "electron-configuration.p-group-from",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An element has 5 electrons in its outer shell. Which group is it in?",
      "options": [
        {
          "text": "Group II",
          "feedback": "Group = outer electrons."
        },
        {
          "text": "Group V",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Period 5",
          "feedback": "Outer electrons give the group, not the period."
        },
        {
          "text": "Group VIII",
          "feedback": "Group VIII has full shells."
        }
      ]
    },
    {
      "id": "electron-configuration.p-noble",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which describes the noble gases in Group VIII?",
      "options": [
        {
          "text": "They have 7 outer electrons",
          "feedback": "That's Group VII."
        },
        {
          "text": "They have no electrons",
          "feedback": "They have electrons, in full shells."
        },
        {
          "text": "They have a full outer shell of electrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They have one outer electron",
          "feedback": "That's Group I."
        }
      ]
    },
    {
      "id": "electron-configuration.p-short-period",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Magnesium has the configuration 2,8,2. State its group and its period, and explain how you know.",
      "modelAnswer": "Group II, because it has 2 electrons in its outer shell.\nPeriod 3, because it has 3 occupied shells.",
      "form": "short"
    },
    {
      "id": "electron-configuration.p-c-config-al",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Write the electronic configuration of aluminium (proton number 13).",
      "fields": [
        {
          "answers": [
            "2,8,3"
          ],
          "format": "config",
          "label": "Configuration"
        }
      ],
      "explanation": "13 electrons: 2 in the first shell, 8 in the second and 3 in the third: 2,8,3.",
      "form": "calculation"
    },
    {
      "id": "electron-configuration.p-desc-config",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how the electronic configuration of an element is related to its position in the Periodic Table.",
      "modelAnswer": "The number of occupied shells equals the period number.\nIn Groups I to VII, the number of outer-shell electrons equals the group number.\nThe Group VIII noble gases have a full outer shell.",
      "form": "descriptive"
    },
    {
      "id": "electron-configuration.p-d-shell",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows the electron shells of an atom. Which element is it?",
      "options": [
        {
          "text": "Carbon",
          "feedback": "Carbon is 2,4."
        },
        {
          "text": "Neon",
          "feedback": "Neon is 2,8."
        },
        {
          "text": "Oxygen",
          "correct": true,
          "feedback": "Yes. 2,6: 8 electrons, so 8 protons."
        },
        {
          "text": "Sulfur",
          "feedback": "Sulfur is 2,8,6."
        }
      ],
      "figure": {
        "alt": "A shell diagram of an atom: 2 electrons in the first shell and 6 in the second.",
        "panels": [
          {
            "type": "scene",
            "w": 96,
            "h": 96,
            "items": [
              {
                "text": "?",
                "at": [
                  48,
                  53
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  48,
                  48,
                  16
                ]
              },
              {
                "text": "•",
                "at": [
                  44.7,
                  36.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  63.7,
                  48.7
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  48,
                  48,
                  30
                ]
              },
              {
                "text": "•",
                "at": [
                  41.8,
                  22.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  77.3,
                  45.8
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  54.2,
                  81.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  18.7,
                  58.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  54.2,
                  22.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  77.3,
                  58.2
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
      "id": "electron-configuration.p-d-read",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Write the electronic configuration shown in the diagram, and the proton number of this neutral atom.",
      "fields": [
        {
          "answers": [
            "2,8,7"
          ],
          "format": "config",
          "label": "Configuration"
        },
        {
          "answers": [
            "17"
          ],
          "format": "denary",
          "label": "Proton number"
        }
      ],
      "explanation": "The shells hold 2, 8 and 7 electrons: 2,8,7. A neutral atom has as many protons as electrons: 17 (chlorine).",
      "form": "diagram",
      "figure": {
        "alt": "A shell diagram of an atom with 2, 8 and 7 electrons in its three shells.",
        "panels": [
          {
            "type": "scene",
            "w": 124,
            "h": 124,
            "items": [
              {
                "text": "?",
                "at": [
                  62,
                  67
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  62,
                  16
                ]
              },
              {
                "text": "•",
                "at": [
                  58.7,
                  50.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  77.7,
                  62.7
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  62,
                  30
                ]
              },
              {
                "text": "•",
                "at": [
                  55.8,
                  36.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  91.3,
                  59.8
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.2,
                  95.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  32.7,
                  72.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.2,
                  36.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  91.3,
                  72.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  55.8,
                  95.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  32.7,
                  59.8
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  62,
                  44
                ]
              },
              {
                "text": "•",
                "at": [
                  52.9,
                  23.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  105.0,
                  56.9
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  71.1,
                  109.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  19.0,
                  75.1
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  71.1,
                  23.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  105.0,
                  75.1
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  52.9,
                  109.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "electron-configuration.p-st-argon",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Argon has proton number 18.",
      "parts": [
        {
          "kind": "typed",
          "id": "electron-configuration.p-st-argon-1",
          "question": "Write the electronic configuration of argon.",
          "fields": [
            {
              "answers": [
                "2,8,8"
              ],
              "format": "config",
              "label": "Configuration"
            }
          ],
          "explanation": "2,8,8.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "electron-configuration.p-st-argon-2",
          "question": "Which group is argon in?",
          "options": [
            {
              "text": "Group VI",
              "feedback": "It has 8 outer electrons."
            },
            {
              "text": "Group III",
              "feedback": "It has 8 outer electrons."
            },
            {
              "text": "Group I",
              "feedback": "That's 1 outer electron."
            },
            {
              "text": "Group VIII",
              "correct": true,
              "feedback": "Yes. Full outer shell."
            }
          ]
        },
        {
          "kind": "written",
          "id": "electron-configuration.p-st-argon-3",
          "question": "Explain why argon is very unreactive.",
          "modelAnswer": "It has a full outer shell of electrons, so it does not need to gain, lose or share electrons.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "electron-configuration.p-ion-config",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the electronic configuration of a chloride ion, Cl⁻? (Cl: proton number 17)",
      "options": [
        {
          "text": "2,8,8",
          "correct": true,
          "feedback": "Yes. 18 electrons."
        },
        {
          "text": "2,8,7",
          "feedback": "That's the atom."
        },
        {
          "text": "2,8",
          "feedback": "That's 10 electrons."
        },
        {
          "text": "2,8,6",
          "feedback": "The ion has gained an electron."
        }
      ]
    },
    {
      "id": "electron-configuration.p-same-group",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which pair of elements are in the same group?",
      "options": [
        {
          "text": "2,8,1 and 2,8,2",
          "feedback": "Different outer electrons."
        },
        {
          "text": "2,8,1 and 2,8,8,1",
          "correct": true,
          "feedback": "Yes. Both have 1 outer electron."
        },
        {
          "text": "2,1 and 2,8",
          "feedback": "Different outer electrons."
        },
        {
          "text": "2,8,3 and 2,8,4",
          "feedback": "Different outer electrons."
        }
      ]
    },
    {
      "id": "electron-configuration.p-period",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An element has 4 occupied electron shells. Which period is it in?",
      "options": [
        {
          "text": "Period 4",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Group IV",
          "feedback": "Shells give the period."
        },
        {
          "text": "Period 2",
          "feedback": "It has 4 shells."
        },
        {
          "text": "Period 8",
          "feedback": "The period is the number of shells."
        }
      ]
    },
    {
      "id": "electron-configuration.p-mg-ion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the electronic configuration of a magnesium ion, Mg²⁺? (Mg: proton number 12)",
      "options": [
        {
          "text": "2,6",
          "feedback": "That's 8 electrons."
        },
        {
          "text": "2,8,4",
          "feedback": "It loses electrons."
        },
        {
          "text": "2,8",
          "correct": true,
          "feedback": "Yes. It has lost 2 electrons."
        },
        {
          "text": "2,8,2",
          "feedback": "That's the atom."
        }
      ]
    },
    {
      "id": "electron-configuration.p-outer-ca",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many electrons are in the outer shell of a calcium atom (proton number 20)?",
      "options": [
        {
          "text": "8",
          "feedback": "That's the third shell."
        },
        {
          "text": "10",
          "feedback": "Shells hold 2, 8, 8, 2."
        },
        {
          "text": "20",
          "feedback": "That's the total."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "Yes. 2,8,8,2."
        }
      ]
    },
    {
      "id": "electron-configuration.p-def-config",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by the electronic configuration of an atom.",
      "modelAnswer": "The arrangement of its electrons in shells (the number of electrons in each shell), e.g. 2,8,3.",
      "form": "definition"
    },
    {
      "id": "electron-configuration.p-short-ions",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A sodium atom (2,8,1) forms a sodium ion. Give the configuration of the ion and explain why it is stable.",
      "modelAnswer": "Na⁺ has the configuration 2,8.\nIt has a full outer shell, like the noble gas neon.",
      "form": "short"
    },
    {
      "id": "electron-configuration.p-c-config-k",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Write the electronic configurations of a potassium atom (proton number 19) and of a sulfide ion, S²⁻ (proton number 16).",
      "fields": [
        {
          "answers": [
            "2,8,8,1"
          ],
          "format": "config",
          "label": "K"
        },
        {
          "answers": [
            "2,8,8"
          ],
          "format": "config",
          "label": "S²⁻"
        }
      ],
      "explanation": "K: 19 electrons, 2,8,8,1. S²⁻: 16 + 2 = 18 electrons, 2,8,8.",
      "form": "calculation"
    },
    {
      "id": "electron-configuration.p-desc-cl",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Chlorine has proton number 17. Describe the arrangement of electrons in a chlorine atom and explain its position in the Periodic Table.",
      "modelAnswer": "It has 17 electrons arranged 2,8,7.\nIt has 3 occupied shells, so it is in Period 3.\nIt has 7 outer electrons, so it is in Group VII.",
      "form": "descriptive"
    },
    {
      "id": "electron-configuration.p-d-which-ion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The diagram shows the electron shells of a particle with 12 protons. What is it?",
      "options": [
        {
          "text": "A magnesium ion, Mg²⁺",
          "correct": true,
          "feedback": "Yes. 12 protons but only 10 electrons (2,8)."
        },
        {
          "text": "A magnesium atom",
          "feedback": "An atom would have 12 electrons."
        },
        {
          "text": "An oxide ion",
          "feedback": "Oxygen has 8 protons."
        },
        {
          "text": "A neon atom",
          "feedback": "Neon has 10 protons."
        }
      ],
      "figure": {
        "alt": "A shell diagram of a particle whose nucleus is labelled 12p, with 2 and 8 electrons in its shells.",
        "panels": [
          {
            "type": "scene",
            "w": 96,
            "h": 96,
            "items": [
              {
                "text": "12p",
                "at": [
                  48,
                  53
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  48,
                  48,
                  16
                ]
              },
              {
                "text": "•",
                "at": [
                  44.7,
                  36.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  63.7,
                  48.7
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  48,
                  48,
                  30
                ]
              },
              {
                "text": "•",
                "at": [
                  41.8,
                  22.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  77.3,
                  45.8
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  54.2,
                  81.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  18.7,
                  58.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  54.2,
                  22.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  77.3,
                  58.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  41.8,
                  81.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  18.7,
                  45.8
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
      "id": "electron-configuration.p-d-count",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "The diagram shows an atom of an element. How many electrons are in its outer shell, and which group is it in (give the number)?",
      "fields": [
        {
          "answers": [
            "3"
          ],
          "format": "denary",
          "label": "Outer electrons"
        },
        {
          "answers": [
            "3",
            "III",
            "iii"
          ],
          "format": "text",
          "label": "Group"
        }
      ],
      "explanation": "The outer shell has 3 electrons, so it is in Group III (2,8,3: aluminium).",
      "form": "diagram",
      "figure": {
        "alt": "A shell diagram with 2, 8 and 3 electrons.",
        "panels": [
          {
            "type": "scene",
            "w": 124,
            "h": 124,
            "items": [
              {
                "text": "?",
                "at": [
                  62,
                  67
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  62,
                  16
                ]
              },
              {
                "text": "•",
                "at": [
                  58.7,
                  50.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  77.7,
                  62.7
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  62,
                  30
                ]
              },
              {
                "text": "•",
                "at": [
                  55.8,
                  36.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  91.3,
                  59.8
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.2,
                  95.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  32.7,
                  72.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.2,
                  36.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  91.3,
                  72.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  55.8,
                  95.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  32.7,
                  59.8
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  62,
                  44
                ]
              },
              {
                "text": "•",
                "at": [
                  52.9,
                  23.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  105.0,
                  56.9
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  71.1,
                  109.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "electron-configuration.p-st-period3",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The elements in Period 3 run from sodium (proton number 11) to argon (proton number 18).",
      "parts": [
        {
          "kind": "typed",
          "id": "electron-configuration.p-st-period3-1",
          "question": "Write the electronic configuration of phosphorus (proton number 15).",
          "fields": [
            {
              "answers": [
                "2,8,5"
              ],
              "format": "config",
              "label": "Configuration"
            }
          ],
          "explanation": "2,8,5.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "electron-configuration.p-st-period3-2",
          "question": "Explain why all Period 3 elements have three occupied shells.",
          "modelAnswer": "The period number equals the number of occupied electron shells.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "electron-configuration.p-st-period3-3",
          "question": "State how the number of outer-shell electrons changes across Period 3 from sodium to argon.",
          "modelAnswer": "It increases by one for each element.\nFrom 1 (sodium) to 8 (argon, a full outer shell).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "electron-configuration.p-fourth-shell",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why do potassium and calcium start a fourth shell, even though the third shell can hold more for larger atoms?",
      "options": [
        {
          "text": "For elements 1–20, the third shell takes 8 electrons, then the fourth shell starts",
          "correct": true,
          "feedback": "Yes. That's the pattern the syllabus uses."
        },
        {
          "text": "The third shell is full at 2",
          "feedback": "It takes 8 before the fourth starts."
        },
        {
          "text": "Potassium has no third shell",
          "feedback": "It has: 2,8,8,1."
        },
        {
          "text": "The fourth shell fills first",
          "feedback": "Inner shells fill first."
        }
      ]
    },
    {
      "id": "electron-configuration.p-most-reactive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which configuration belongs to a Group VII element in Period 2?",
      "options": [
        {
          "text": "2,8,7",
          "feedback": "That's Period 3 (chlorine)."
        },
        {
          "text": "2,8",
          "feedback": "That's neon."
        },
        {
          "text": "7,2",
          "feedback": "Fill from the inside."
        },
        {
          "text": "2,7",
          "correct": true,
          "feedback": "Yes. 2 shells, 7 outer electrons: fluorine."
        }
      ]
    },
    {
      "id": "electron-configuration.p-ion-group",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An ion X²⁺ has the configuration 2,8. Which group is X in?",
      "options": [
        {
          "text": "Group II",
          "correct": true,
          "feedback": "Yes. X atom is 2,8,2: magnesium."
        },
        {
          "text": "Group VIII",
          "feedback": "That's the ion's configuration, not the atom's."
        },
        {
          "text": "Group VI",
          "feedback": "Negative ions come from Group VI."
        },
        {
          "text": "Group I",
          "feedback": "It lost 2 electrons."
        }
      ]
    },
    {
      "id": "electron-configuration.p-h-he",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Hydrogen (1) and helium (2) are both in Period 1. Why?",
      "options": [
        {
          "text": "Both have one proton",
          "feedback": "Helium has two."
        },
        {
          "text": "Both have one occupied shell",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Both are gases",
          "feedback": "State doesn't decide the period."
        },
        {
          "text": "Both have full shells",
          "feedback": "Hydrogen's shell isn't full."
        }
      ]
    },
    {
      "id": "electron-configuration.p-def-noble",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what the Group VIII noble gases have in common in their electronic configurations.",
      "modelAnswer": "They all have a full outer electron shell.",
      "form": "definition"
    },
    {
      "id": "electron-configuration.p-short-similar",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain, using electronic configurations, why lithium and sodium have similar chemical properties.",
      "modelAnswer": "Lithium (2,1) and sodium (2,8,1) both have one electron in their outer shell.\nChemical properties depend on the outer electrons, so they react similarly (same group).",
      "form": "short"
    },
    {
      "id": "electron-configuration.p-c-config-ca",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Write the electronic configurations of a calcium ion, Ca²⁺ (proton number 20), and a nitride ion, N³⁻ (proton number 7).",
      "fields": [
        {
          "answers": [
            "2,8,8"
          ],
          "format": "config",
          "label": "Ca²⁺"
        },
        {
          "answers": [
            "2,8"
          ],
          "format": "config",
          "label": "N³⁻"
        }
      ],
      "explanation": "Ca²⁺: 20 − 2 = 18 electrons, 2,8,8. N³⁻: 7 + 3 = 10 electrons, 2,8.",
      "form": "calculation"
    },
    {
      "id": "electron-configuration.p-desc-ions-noble",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain, using electronic configurations, why sodium forms Na⁺ ions and fluorine forms F⁻ ions.",
      "modelAnswer": "Sodium (2,8,1) loses its one outer electron to form Na⁺ (2,8).\nFluorine (2,7) gains one electron to form F⁻ (2,8).\nBoth ions then have a full outer shell, the same configuration as the noble gas neon.",
      "form": "descriptive"
    },
    {
      "id": "electron-configuration.p-d-period",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The diagram shows an atom of an element. Which period and group is it in?",
      "options": [
        {
          "text": "Period 3, Group II",
          "feedback": "There are four shells."
        },
        {
          "text": "Period 4, Group II",
          "correct": true,
          "feedback": "Yes. 2,8,8,2: four shells, two outer electrons (calcium)."
        },
        {
          "text": "Period 4, Group VIII",
          "feedback": "It has 2 outer electrons."
        },
        {
          "text": "Period 2, Group IV",
          "feedback": "Shells give the period; outer electrons the group."
        }
      ],
      "figure": {
        "alt": "A shell diagram with 2, 8, 8 and 2 electrons in four shells.",
        "panels": [
          {
            "type": "scene",
            "w": 152,
            "h": 152,
            "items": [
              {
                "text": "?",
                "at": [
                  76,
                  81
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  76,
                  76,
                  16
                ]
              },
              {
                "text": "•",
                "at": [
                  72.7,
                  64.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  91.7,
                  76.7
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  76,
                  76,
                  30
                ]
              },
              {
                "text": "•",
                "at": [
                  69.8,
                  50.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  105.3,
                  73.8
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  82.2,
                  109.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  46.7,
                  86.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  82.2,
                  50.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  105.3,
                  86.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  69.8,
                  109.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  46.7,
                  73.8
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  76,
                  76,
                  44
                ]
              },
              {
                "text": "•",
                "at": [
                  66.9,
                  37.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  119.0,
                  70.9
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  85.1,
                  123.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  33.0,
                  89.1
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  85.1,
                  37.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  119.0,
                  89.1
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  66.9,
                  123.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  33.0,
                  70.9
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  76,
                  76,
                  58
                ]
              },
              {
                "text": "•",
                "at": [
                  63.9,
                  23.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  132.7,
                  67.9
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
      "id": "electron-configuration.p-d-ion-read",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "The diagram shows an ion of chlorine (proton number 17). Give the ion's charge as a number with its sign (e.g. +2), and its configuration.",
      "fields": [
        {
          "answers": [
            "-1",
            "−1",
            "1-"
          ],
          "format": "text",
          "label": "Charge"
        },
        {
          "answers": [
            "2,8,8"
          ],
          "format": "config",
          "label": "Configuration"
        }
      ],
      "explanation": "The diagram shows 18 electrons (2,8,8) but chlorine has 17 protons, so the charge is −1: Cl⁻.",
      "form": "diagram",
      "figure": {
        "alt": "A shell diagram of chlorine with 2, 8 and 8 electrons.",
        "panels": [
          {
            "type": "scene",
            "w": 124,
            "h": 124,
            "items": [
              {
                "text": "Cl",
                "at": [
                  62,
                  67
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  62,
                  16
                ]
              },
              {
                "text": "•",
                "at": [
                  58.7,
                  50.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  77.7,
                  62.7
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  62,
                  30
                ]
              },
              {
                "text": "•",
                "at": [
                  55.8,
                  36.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  91.3,
                  59.8
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.2,
                  95.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  32.7,
                  72.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  68.2,
                  36.7
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  91.3,
                  72.2
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  55.8,
                  95.3
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  32.7,
                  59.8
                ],
                "anchor": "middle"
              },
              {
                "circle": [
                  62,
                  62,
                  44
                ]
              },
              {
                "text": "•",
                "at": [
                  52.9,
                  23.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  105.0,
                  56.9
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  71.1,
                  109.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  19.0,
                  75.1
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  71.1,
                  23.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  105.0,
                  75.1
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  52.9,
                  109.0
                ],
                "anchor": "middle"
              },
              {
                "text": "•",
                "at": [
                  19.0,
                  56.9
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "electron-configuration.p-st-trends",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Lithium (3), sodium (11) and potassium (19) are in Group I.",
      "parts": [
        {
          "kind": "typed",
          "id": "electron-configuration.p-st-trends-1",
          "question": "Write the electronic configurations of lithium and potassium.",
          "fields": [
            {
              "answers": [
                "2,1"
              ],
              "format": "config",
              "label": "Li"
            },
            {
              "answers": [
                "2,8,8,1"
              ],
              "format": "config",
              "label": "K"
            }
          ],
          "explanation": "Li: 2,1. K: 2,8,8,1.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "electron-configuration.p-st-trends-2",
          "question": "State what their configurations have in common.",
          "modelAnswer": "Each has one electron in its outer shell.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "electron-configuration.p-st-trends-3",
          "question": "Explain why they are in different periods.",
          "modelAnswer": "They have different numbers of occupied shells (2, 3 and 4).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "electron-configuration.p-st-trends-4",
          "question": "Which ion do all three form?",
          "options": [
            {
              "text": "A 2+ ion",
              "feedback": "They have one outer electron."
            },
            {
              "text": "A 1+ ion",
              "correct": true,
              "feedback": "Yes. They lose one electron."
            },
            {
              "text": "A 1− ion",
              "feedback": "Metals lose electrons."
            },
            {
              "text": "No ions",
              "feedback": "They form 1+ ions."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
