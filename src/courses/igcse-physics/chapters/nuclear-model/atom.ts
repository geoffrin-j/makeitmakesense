import type { Topic } from "../../schema";

export const atom: Topic = {
  id: "atom",
  title: "The atom",
  summary: "If an atom were the size of a football stadium, its nucleus would be a pea on the centre spot. The nuclear model of the atom, ions, and (Extended) the alpha-scattering evidence for it.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Scientists fired tiny, fast, positively charged α-particles at gold foil only a few hundred atoms thick. Almost all went straight through. About 1 in 8000 bounced back."],
      question: {
        kind: "mcq",
        id: "atom.foil",
        question: "What does \"almost all went straight through\" suggest about atoms?",
        options: [
          { text: "They are mostly empty space", correct: true, feedback: "Yes. The mass and positive charge are packed into a tiny nucleus." },
          { text: "They are solid balls packed tightly together", feedback: "Then the α-particles couldn't get through." },
          { text: "Gold atoms have no charge", feedback: "The few large deflections show there is a concentrated charge." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **nuclear model** of the atom: a tiny, **positively charged nucleus** at the centre, with **negatively charged electrons** in orbit around it. The nucleus contains almost all of the atom's mass. The atom as a whole is about 100 000 times wider than its nucleus, so it is mostly empty space.",
        "A neutral atom has as many electrons as there are protons in its nucleus, so the charges cancel.",
      ],
    },
    {
      type: "name-it",
      term: "Ions",
      statement: "An atom that loses one or more electrons becomes a positive ion. An atom that gains one or more electrons becomes a negative ion. The nucleus doesn't change.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "atom.ion",
        question: "A sodium atom loses one electron. What does it become?",
        options: [
          { text: "A positive ion", correct: true, feedback: "Yes. It now has one more proton than electrons." },
          { text: "A negative ion", feedback: "Losing negative electrons leaves it positive." },
          { text: "A different element", feedback: "The element depends on the nucleus, which hasn't changed." },
        ],
      },
    },
    {
      type: "visual",
      visual: "alpha-scattering",
      caption: "Extended: aim an α-particle at different distances from a gold nucleus.",
    },
    {
      type: "chat",
      messages: [
        "**Extended: what the α-scattering experiment shows.** α-particles were fired at a thin sheet of gold foil in a vacuum, and a detector was moved round to count where they went.",
        "- **Most passed straight through**: the atom is **mostly empty space**, with a **very small nucleus**.\n- **A few were deflected through large angles**: they passed close to a concentrated **positive charge** that repelled them (α-particles are positive).\n- **A very few bounced back**: they hit almost head-on a nucleus that contains **most of the mass** of the atom. A light nucleus couldn't turn a fast, heavy α-particle round.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says the α-particles that bounced back must have hit electrons."],
      question: {
        kind: "mcq",
        id: "atom.electrons",
        question: "Why is this wrong?",
        options: [
          { text: "Electrons are far too light to turn back a fast α-particle; only a massive, positive nucleus can", correct: true, feedback: "Yes. Electrons have about 1/8000 of an α-particle's mass." },
          { text: "Electrons are positive", feedback: "Electrons are negative." },
          { text: "There are no electrons in gold", feedback: "Gold atoms have 79 electrons." },
          { text: "Electrons attract α-particles, so they would speed them up", feedback: "The point is their tiny mass." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "atom.teach",
      prompt: "Teach it: describe the structure of an atom, and explain how an atom becomes a positive or a negative ion.",
      modelAnswer:
        "An atom has a tiny nucleus at its centre, which is positively charged and contains almost all of the mass. Negatively charged electrons orbit the nucleus, and most of the atom is empty space. In a neutral atom the number of electrons equals the number of protons. If the atom loses electrons it has more positive than negative charge, so it becomes a positive ion; if it gains electrons it becomes a negative ion.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "atom.exam-model",
          question: "Which describes the nuclear model of the atom?",
          options: [
            { text: "A small positive nucleus with negative electrons orbiting it", correct: true, feedback: "Yes." },
            { text: "A positive sphere with electrons embedded in it", feedback: "That's the older plum-pudding model." },
            { text: "A negative nucleus with positive electrons orbiting it", feedback: "The nucleus is positive; electrons are negative." },
            { text: "A solid ball with no empty space", feedback: "Atoms are mostly empty space." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "atom.exam-scatter",
          question: "**Extended:** in the α-scattering experiment, most α-particles passed straight through the gold foil and a very few bounced back. Explain what each observation shows. [3]",
          modelAnswer: "Most passing straight through shows the atom is mostly empty space (a very small nucleus).\nA very few bouncing back shows the nucleus contains most of the atom's mass.\nThe repulsion of the positive α-particles shows the nucleus is positively charged.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Positive ion", meaning: "An atom that has lost one or more electrons." },
        { term: "Negative ion", meaning: "An atom that has gained one or more electrons." },
      ],
      points: [
        "Atom: tiny positive nucleus (almost all the mass) with negative electrons orbiting it; mostly empty space.",
        "Extended: α-scattering: most straight through → mostly empty space, tiny nucleus; large deflections → positive nucleus; bounce-backs → nucleus has most of the mass.",
      ],
      mistakes: ["Ions form by gaining or losing electrons, never protons.", "The nucleus, not the electrons, turns α-particles back."],
      examTips: ["Link each α-scattering observation to its conclusion in one sentence."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "atom.p-centre",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is at the centre of an atom?",
      "options": [
        {
          "text": "A negatively charged nucleus",
          "feedback": "The nucleus is positive."
        },
        {
          "text": "A positively charged nucleus",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Empty space only",
          "feedback": "There is a tiny nucleus."
        },
        {
          "text": "Electrons",
          "feedback": "Electrons orbit the nucleus."
        }
      ]
    },
    {
      "id": "atom.p-electrons",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What charge do electrons have?",
      "options": [
        {
          "text": "Positive",
          "feedback": "Protons are positive."
        },
        {
          "text": "No charge",
          "feedback": "Neutrons have no charge."
        },
        {
          "text": "Negative",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It changes",
          "feedback": "Always negative."
        }
      ]
    },
    {
      "id": "atom.p-pos-ion",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An atom loses an electron. What does it become?",
      "options": [
        {
          "text": "A negative ion",
          "feedback": "Losing negative charge makes it positive."
        },
        {
          "text": "An isotope",
          "feedback": "Isotopes differ in neutrons."
        },
        {
          "text": "A positive ion",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A different element",
          "feedback": "The nucleus is unchanged."
        }
      ]
    },
    {
      "id": "atom.p-neg-ion",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An atom gains two electrons. What does it become?",
      "options": [
        {
          "text": "A neutral atom",
          "feedback": "It now has extra negative charge."
        },
        {
          "text": "A negative ion",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A new element",
          "feedback": "The nucleus is unchanged."
        },
        {
          "text": "A positive ion",
          "feedback": "Gaining negative charge makes it negative."
        }
      ]
    },
    {
      "id": "atom.p-def-ion",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State how an atom becomes a negative ion.",
      "modelAnswer": "By gaining one or more electrons.",
      "form": "definition"
    },
    {
      "id": "atom.p-short-structure",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe the structure of an atom.",
      "modelAnswer": "A small, positively charged nucleus at the centre.\nNegatively charged electrons orbiting the nucleus.",
      "form": "short"
    },
    {
      "id": "atom.p-desc-model",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the nuclear model of the atom.",
      "modelAnswer": "A tiny nucleus at the centre, which is positively charged.\nThe nucleus contains almost all the mass of the atom.\nNegatively charged electrons orbit the nucleus; most of the atom is empty space.",
      "form": "descriptive"
    },
    {
      "id": "atom.p-x-vacuum",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** in the α-scattering experiment, why was the apparatus kept in a vacuum?",
      "options": [
        {
          "text": "To keep the gold cold",
          "feedback": "It's because α is absorbed by air."
        },
        {
          "text": "Because gold reacts with air",
          "feedback": "Gold is unreactive."
        },
        {
          "text": "So the α-particles weren't stopped or scattered by air",
          "correct": true,
          "feedback": "Yes. α-particles travel only a few cm in air."
        },
        {
          "text": "To make the α-particles faster",
          "feedback": "It stops them being absorbed by air."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "atom.p-x-thin",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** why was very thin gold foil used in the α-scattering experiment?",
      "options": [
        {
          "text": "To make the α-particles bounce back",
          "feedback": "Thin foil let most pass through."
        },
        {
          "text": "So the foil would melt",
          "feedback": "It doesn't melt."
        },
        {
          "text": "So that α-particles could pass through, mostly meeting only one nucleus each",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Because gold is expensive",
          "feedback": "The thinness was needed for the α-particles to pass through."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "atom.p-d-paths",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** the diagram shows the paths of α-particles fired at gold foil. Which path happened most often?",
      "options": [
        {
          "text": "A: straight through",
          "correct": true,
          "feedback": "Yes. The atom is mostly empty space."
        },
        {
          "text": "B: deflected",
          "feedback": "Only a few were deflected."
        },
        {
          "text": "All equally often",
          "feedback": "Most went straight through."
        },
        {
          "text": "C: bounced back",
          "feedback": "Very few bounced back."
        }
      ],
      "figure": {
        "alt": "Alpha particles fired from the left at a thin gold foil. Most go straight through (paths A). Some are deflected through small or large angles (path B). A very few bounce back towards the source (path C).",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 150,
            "items": [
              {
                "poly": [
                  [
                    150,
                    10
                  ],
                  [
                    156,
                    10
                  ],
                  [
                    156,
                    140
                  ],
                  [
                    150,
                    140
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  10,
                  40,
                  250,
                  40
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  10,
                  110,
                  250,
                  110
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "A",
                "at": [
                  240,
                  34
                ]
              },
              {
                "poly": [
                  [
                    10,
                    70
                  ],
                  [
                    140,
                    70
                  ],
                  [
                    152,
                    72
                  ],
                  [
                    250,
                    20
                  ]
                ],
                "accent": true
              },
              {
                "text": "B",
                "at": [
                  240,
                  18
                ]
              },
              {
                "poly": [
                  [
                    10,
                    82
                  ],
                  [
                    148,
                    80
                  ],
                  [
                    60,
                    100
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  80,
                  96,
                  60,
                  100
                ],
                "arrow": true
              },
              {
                "text": "C",
                "at": [
                  50,
                  112
                ]
              },
              {
                "text": "gold foil",
                "at": [
                  153,
                  150
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "atom.p-st-ions",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "A chlorine atom has 17 protons and 17 electrons. It gains one electron.",
      "parts": [
        {
          "kind": "written",
          "id": "atom.p-st-ions-1",
          "question": "State the overall charge on the atom before it gains the electron.",
          "modelAnswer": "Zero (neutral).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "atom.p-st-ions-2",
          "question": "State the charge after it gains the electron.",
          "modelAnswer": "−1 (a negative ion).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "atom.p-st-ions-3",
          "question": "What happens to the number of protons?",
          "options": [
            {
              "text": "It stays the same",
              "correct": true,
              "feedback": "Yes. Ions form by gaining or losing electrons."
            },
            {
              "text": "It increases by 1",
              "feedback": "Protons don't change."
            },
            {
              "text": "It becomes 18",
              "feedback": "Still 17."
            },
            {
              "text": "It decreases by 1",
              "feedback": "Protons don't change."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "atom.p-empty",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the α-scattering experiment most α-particles passed straight through the foil. What does this show?",
      "options": [
        {
          "text": "Atoms are solid",
          "feedback": "Then they'd be stopped."
        },
        {
          "text": "Electrons are heavy",
          "feedback": "Electrons are very light."
        },
        {
          "text": "The nucleus is negative",
          "feedback": "It's positive."
        },
        {
          "text": "The atom is mostly empty space",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "atom.p-back",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a very few α-particles bounced back from the gold foil. What does this show?",
      "options": [
        {
          "text": "Electrons are positive",
          "feedback": "Electrons are negative."
        },
        {
          "text": "The nucleus contains most of the atom's mass",
          "correct": true,
          "feedback": "Yes. And it is concentrated in a tiny volume."
        },
        {
          "text": "Gold is magnetic",
          "feedback": "It's about mass and charge."
        },
        {
          "text": "The atom is mostly empty",
          "feedback": "That's from those that passed straight through."
        }
      ],
      "extended": true
    },
    {
      "id": "atom.p-positive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which observation shows the nucleus is positively charged?",
      "options": [
        {
          "text": "Gold is shiny",
          "feedback": "Irrelevant."
        },
        {
          "text": "Most α-particles passed straight through",
          "feedback": "That shows empty space."
        },
        {
          "text": "α-particles (positive) were repelled and deflected by it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The foil was thin",
          "feedback": "That's the set-up."
        }
      ],
      "extended": true
    },
    {
      "id": "atom.p-neutral",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is an atom electrically neutral?",
      "options": [
        {
          "text": "It has equal numbers of protons and neutrons",
          "feedback": "Neutrons are uncharged."
        },
        {
          "text": "It has equal numbers of protons and electrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Its nucleus has no charge",
          "feedback": "The nucleus is positive."
        },
        {
          "text": "Its electrons have no charge",
          "feedback": "They are negative."
        }
      ]
    },
    {
      "id": "atom.p-size",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How does the diameter of an atom compare with the diameter of its nucleus?",
      "options": [
        {
          "text": "The nucleus is wider",
          "feedback": "The nucleus is tiny."
        },
        {
          "text": "The atom is about 100 000 times wider",
          "correct": true,
          "feedback": "Yes. Mostly empty space."
        },
        {
          "text": "About the same",
          "feedback": "The nucleus is tiny."
        },
        {
          "text": "The atom is about 10 times wider",
          "feedback": "Far more."
        }
      ]
    },
    {
      "id": "atom.p-def-pos-ion",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State how an atom becomes a positive ion.",
      "modelAnswer": "By losing one or more electrons.",
      "form": "definition"
    },
    {
      "id": "atom.p-short-scatter",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why the α-particles that bounced back must have hit something very massive.",
      "modelAnswer": "α-particles are fast and relatively heavy, so a light object (like an electron) couldn't turn them back.\nOnly a nucleus containing most of the atom's mass could reverse them.",
      "form": "short",
      "extended": true
    },
    {
      "id": "atom.p-desc-scatter",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "**Extended:** describe the results of the α-scattering experiment and explain what each shows about the atom.",
      "modelAnswer": "Most α-particles passed straight through: the atom is mostly empty space.\nA few were deflected through large angles: they were repelled by a concentrated positive charge.\nA very few bounced back: the nucleus contains most of the mass of the atom.\nSo the nucleus is very small, positive and massive.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "atom.p-x-detector",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the α-scattering experiment, how were the deflections measured?",
      "options": [
        {
          "text": "A detector was moved to different angles around the foil and the α-particles counted at each angle",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "By weighing the foil",
          "feedback": "Counts at different angles."
        },
        {
          "text": "By photographing the nucleus",
          "feedback": "Nuclei are far too small to see."
        },
        {
          "text": "By measuring the foil's temperature",
          "feedback": "Counts at different angles."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "atom.p-d-c",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the diagram, what made path C possible?",
      "options": [
        {
          "text": "Passing through empty space",
          "feedback": "That's path A."
        },
        {
          "text": "A head-on approach to a small, massive, positive nucleus",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A collision with an electron",
          "feedback": "Electrons are too light."
        },
        {
          "text": "A gap in the foil",
          "feedback": "That would give path A."
        }
      ],
      "figure": {
        "alt": "Alpha particles fired from the left at a thin gold foil. Most go straight through (paths A). Some are deflected through small or large angles (path B). A very few bounce back towards the source (path C).",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 150,
            "items": [
              {
                "poly": [
                  [
                    150,
                    10
                  ],
                  [
                    156,
                    10
                  ],
                  [
                    156,
                    140
                  ],
                  [
                    150,
                    140
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  10,
                  40,
                  250,
                  40
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  10,
                  110,
                  250,
                  110
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "A",
                "at": [
                  240,
                  34
                ]
              },
              {
                "poly": [
                  [
                    10,
                    70
                  ],
                  [
                    140,
                    70
                  ],
                  [
                    152,
                    72
                  ],
                  [
                    250,
                    20
                  ]
                ],
                "accent": true
              },
              {
                "text": "B",
                "at": [
                  240,
                  18
                ]
              },
              {
                "poly": [
                  [
                    10,
                    82
                  ],
                  [
                    148,
                    80
                  ],
                  [
                    60,
                    100
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  80,
                  96,
                  60,
                  100
                ],
                "arrow": true
              },
              {
                "text": "C",
                "at": [
                  50,
                  112
                ]
              },
              {
                "text": "gold foil",
                "at": [
                  153,
                  150
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "atom.p-d-describe",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a student draws the paths of α-particles near a gold nucleus. Describe how the path of an α-particle changes as it is aimed closer to the nucleus.",
      "modelAnswer": "The closer it passes to the nucleus, the more it is deflected (the stronger the repulsion).\nOne aimed straight at the nucleus is turned back (deflected through 180°).",
      "form": "diagram",
      "extended": true
    },
    {
      "id": "atom.p-st-scatter",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** α-particles are fired at a thin sheet of gold foil.",
      "parts": [
        {
          "kind": "written",
          "id": "atom.p-st-scatter-1",
          "question": "State what most of the α-particles do.",
          "modelAnswer": "Pass straight through (undeflected).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "atom.p-st-scatter-2",
          "question": "State what this shows about the atom.",
          "modelAnswer": "It is mostly empty space.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "atom.p-st-scatter-3",
          "question": "Explain why some α-particles are deflected.",
          "modelAnswer": "The nucleus is positively charged, like the α-particles.\nα-particles passing close to a nucleus are repelled.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "atom.p-plum",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** before the α-scattering experiment, atoms were thought to be spheres of spread-out positive charge with electrons in them. Which result could this older model NOT explain?",
      "options": [
        {
          "text": "Atoms containing electrons",
          "feedback": "Both models include electrons."
        },
        {
          "text": "α-particles bouncing back",
          "correct": true,
          "feedback": "Yes. Spread-out charge couldn't turn back an α-particle."
        },
        {
          "text": "Atoms being neutral",
          "feedback": "Both models allow that."
        },
        {
          "text": "α-particles passing through",
          "feedback": "Both models allow that."
        }
      ],
      "extended": true
    },
    {
      "id": "atom.p-fraction",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** only about 1 in 8000 α-particles bounced back. What does this tell you about the size of the nucleus?",
      "options": [
        {
          "text": "It has no mass",
          "feedback": "Those that bounced show it is massive."
        },
        {
          "text": "It is about the size of the atom",
          "feedback": "Then many would bounce back."
        },
        {
          "text": "It is negatively charged",
          "feedback": "It is positive."
        },
        {
          "text": "It is extremely small compared with the atom",
          "correct": true,
          "feedback": "Yes. A tiny target is rarely hit head-on."
        }
      ],
      "extended": true
    },
    {
      "id": "atom.p-beta-test",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** if electrons, instead of a nucleus, held most of the atom's mass, what would the scattering experiment show?",
      "options": [
        {
          "text": "All α-particles would pass straight through",
          "feedback": "Not if the mass were spread out."
        },
        {
          "text": "Exactly the same results",
          "feedback": "The large deflections need a concentrated mass."
        },
        {
          "text": "α-particles would be scattered by many collisions spread through the atom, not a few large deflections",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The foil would become charged",
          "feedback": "It's about the scattering pattern."
        }
      ],
      "extended": true
    },
    {
      "id": "atom.p-ion-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An atom becomes a positive ion. What happens to its mass?",
      "options": [
        {
          "text": "It increases",
          "feedback": "It loses electrons."
        },
        {
          "text": "It decreases a lot",
          "feedback": "Electrons are very light."
        },
        {
          "text": "It decreases very slightly",
          "correct": true,
          "feedback": "Yes. Electrons have a tiny mass."
        },
        {
          "text": "It becomes zero",
          "feedback": "Only electrons are lost."
        }
      ]
    },
    {
      "id": "atom.p-def-nuclear-model",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State the two main features of the nucleus shown by the α-scattering experiment, apart from its charge.",
      "modelAnswer": "It is very small (compared with the atom) and contains most of the atom's mass.",
      "form": "definition"
    },
    {
      "id": "atom.p-short-gold",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why the α-scattering results show that the positive charge of an atom is concentrated in a small region.",
      "modelAnswer": "Large deflections need a strong repulsive force, which only occurs very close to a concentrated charge.\nSuch large deflections were rare, so the region of charge must be tiny.",
      "form": "short",
      "extended": true
    },
    {
      "id": "atom.p-desc-evidence",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** explain how the α-scattering experiment provides evidence for a nucleus that is very small, contains most of the mass, and is positively charged.",
      "modelAnswer": "Very small: most α-particles passed straight through, and only a tiny fraction were deflected strongly, so the nucleus is a very small target.\nMost of the mass: a few α-particles bounced straight back, which only a massive object could do.\nPositive: the α-particles (positive) were repelled, being pushed away from the nucleus.\nThe deflection was greater the closer the α-particle passed to the nucleus.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "atom.p-x-angles",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in the α-scattering experiment, the count rate at 150° was far lower than at 10°. What does this show?",
      "options": [
        {
          "text": "Most α-particles were absorbed",
          "feedback": "Most passed through."
        },
        {
          "text": "The foil was too thick",
          "feedback": "Thin foil was used."
        },
        {
          "text": "Large deflections are much rarer, because few α-particles pass very close to a nucleus",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The detector was faulty at large angles",
          "feedback": "It's a real result."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "atom.p-d-b",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in the diagram, path B is deflected upwards. Where did that α-particle pass relative to a nucleus?",
      "options": [
        {
          "text": "Through a nucleus",
          "feedback": "It was deflected, not absorbed."
        },
        {
          "text": "Just below a nucleus, so it was attracted upwards",
          "feedback": "Positive nuclei repel α-particles; they don't attract them."
        },
        {
          "text": "Far from any nucleus",
          "feedback": "Then it would go straight on."
        },
        {
          "text": "Just above a nucleus, so it was pushed upwards (away from it)",
          "correct": true,
          "feedback": "Yes. Repulsion pushes it away from the nucleus."
        }
      ],
      "figure": {
        "alt": "Alpha particles fired from the left at a thin gold foil. Most go straight through (paths A). Some are deflected through small or large angles (path B). A very few bounce back towards the source (path C).",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 150,
            "items": [
              {
                "poly": [
                  [
                    150,
                    10
                  ],
                  [
                    156,
                    10
                  ],
                  [
                    156,
                    140
                  ],
                  [
                    150,
                    140
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "line": [
                  10,
                  40,
                  250,
                  40
                ],
                "arrow": true,
                "accent": true
              },
              {
                "line": [
                  10,
                  110,
                  250,
                  110
                ],
                "arrow": true,
                "accent": true
              },
              {
                "text": "A",
                "at": [
                  240,
                  34
                ]
              },
              {
                "poly": [
                  [
                    10,
                    70
                  ],
                  [
                    140,
                    70
                  ],
                  [
                    152,
                    72
                  ],
                  [
                    250,
                    20
                  ]
                ],
                "accent": true
              },
              {
                "text": "B",
                "at": [
                  240,
                  18
                ]
              },
              {
                "poly": [
                  [
                    10,
                    82
                  ],
                  [
                    148,
                    80
                  ],
                  [
                    60,
                    100
                  ]
                ],
                "accent": true
              },
              {
                "line": [
                  80,
                  96,
                  60,
                  100
                ],
                "arrow": true
              },
              {
                "text": "C",
                "at": [
                  50,
                  112
                ]
              },
              {
                "text": "gold foil",
                "at": [
                  153,
                  150
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "atom.p-st-history",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** the α-scattering experiment changed scientists' model of the atom.",
      "parts": [
        {
          "kind": "written",
          "id": "atom.p-st-history-1",
          "question": "Explain why a very small number of α-particles were deflected through angles greater than 90°.",
          "modelAnswer": "They approached a nucleus almost head-on.\nThe strong repulsion from the tiny, massive, positive nucleus turned them back.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "atom.p-st-history-2",
          "question": "Explain why gold foil only a few atoms thick was used.",
          "modelAnswer": "So that each α-particle interacted with at most one nucleus (and could pass through).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "atom.p-st-history-3",
          "question": "State the charge and the location of most of the mass of the atom.",
          "modelAnswer": "Positive charge in the nucleus.\nMost of the mass is in the nucleus.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
