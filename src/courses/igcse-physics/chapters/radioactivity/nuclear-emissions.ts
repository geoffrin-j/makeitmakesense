import type { Topic } from "../../schema";

export const nuclearEmissions: Topic = {
  id: "nuclear-emissions",
  title: "Alpha, beta and gamma",
  summary: "Smoke alarms use a source that a sheet of paper would stop; hospitals use one that passes through the body. The three kinds of nuclear emission, how far they penetrate and how strongly they ionise.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A radioactive source's count rate falls from 300 to 20 counts/minute when a sheet of paper is put in front of the detector, but doesn't fall any further with a sheet of aluminium."],
      question: {
        kind: "mcq",
        id: "nuclear-emissions.paper",
        question: "What does the source emit?",
        options: [
          { text: "Alpha particles only", correct: true, feedback: "Yes. Paper stops α; what's left (20 counts/minute) is background." },
          { text: "Gamma rays only", feedback: "Gamma would pass through paper and aluminium." },
          { text: "Beta particles only", feedback: "Beta passes through paper." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Unstable nuclei give out radiation **spontaneously** (nothing triggers it) and **randomly** in direction (and in time).",
        "There are three kinds:\n- **alpha (α) particle**: a helium nucleus, 2 protons + 2 neutrons, charge +2\n- **beta (β) particle**: a fast-moving electron emitted from the nucleus, charge −1\n- **gamma (γ) radiation**: a high-energy electromagnetic wave, no charge, no mass.",
      ],
    },
    {
      type: "visual",
      visual: "penetration",
      caption: "Fire each kind of radiation at paper, aluminium and lead.",
    },
    {
      type: "chat",
      messages: [
        "**Ionising effect** (how strongly it knocks electrons out of atoms): α **most** ionising, β moderate, γ **least**.\n**Penetrating ability** (how far it gets through materials): α **least** (stopped by paper or a few cm of air), β moderate (stopped by a few mm of aluminium), γ **most** (only reduced by thick lead or concrete).",
        "The more strongly a radiation ionises, the more quickly it loses its energy, so the less far it penetrates.",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** why does α ionise so strongly?",
      term: "Ionising effects explained",
      statement: "Extended: α-particles have a large charge (+2) and a lot of kinetic energy, and move relatively slowly, so they interact strongly with the atoms they pass and ionise heavily. β-particles have a smaller charge (−1) and ionise less. γ-radiation has no charge, so it ionises least.",
    },
    {
      type: "visual",
      visual: "deflection",
      caption: "Extended: how the three radiations behave in electric and magnetic fields.",
    },
    {
      type: "chat",
      messages: [
        "**Extended: deflection in fields.** γ-radiation is uncharged, so it isn't deflected by electric or magnetic fields. α (positive) and β (negative) are deflected in **opposite** directions. β-particles are deflected **much more**, because their mass is very much smaller.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says gamma radiation is the most dangerous inside the body because it is the most penetrating."],
      question: {
        kind: "mcq",
        id: "nuclear-emissions.inside",
        question: "Which source is most dangerous if swallowed?",
        options: [
          { text: "An alpha source, because α is the most strongly ionising and all its energy is absorbed by nearby cells", correct: true, feedback: "Yes. Outside the body α is stopped by skin, but inside it does the most damage." },
          { text: "A gamma source", feedback: "Most γ passes straight out of the body." },
          { text: "A beta source", feedback: "β ionises less than α." },
          { text: "They are all equally dangerous", feedback: "α is the most ionising." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "nuclear-emissions.teach",
      prompt: "Teach it: compare alpha, beta and gamma radiation: what each one is, how strongly it ionises, and what stops it.",
      modelAnswer:
        "An alpha particle is a helium nucleus (two protons and two neutrons). It is the most strongly ionising but the least penetrating: a sheet of paper or a few centimetres of air stops it. A beta particle is a fast electron from the nucleus; it is moderately ionising and is stopped by a few millimetres of aluminium. Gamma radiation is a high-energy electromagnetic wave; it is the least ionising and the most penetrating, and is only reduced by thick lead or concrete.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "nuclear-emissions.exam-stop",
          question: "Which radiation is stopped by a few millimetres of aluminium but passes through paper?",
          options: [
            { text: "Beta", correct: true, feedback: "Yes." },
            { text: "Alpha", feedback: "Paper stops alpha." },
            { text: "Gamma", feedback: "Gamma passes through aluminium." },
            { text: "All three", feedback: "Only beta." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "nuclear-emissions.exam-nature",
          question: "State the nature of (a) an α-particle and (b) γ-radiation. [2]",
          modelAnswer: "(a) A helium nucleus (2 protons and 2 neutrons).\n(b) An electromagnetic wave (high-energy, short wavelength).",
        },
        {
          format: "structured",
          kind: "written",
          id: "nuclear-emissions.exam-deflect",
          question: "**Extended:** explain why β-particles are deflected more than α-particles in a magnetic field. [1]",
          modelAnswer: "β-particles have a much smaller mass than α-particles (so the same size of force changes their direction much more).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "α-particle", meaning: "A helium nucleus: 2 protons + 2 neutrons, charge +2." },
        { term: "β-particle", meaning: "A fast electron emitted from the nucleus, charge −1." },
        { term: "γ-radiation", meaning: "A high-energy electromagnetic wave from the nucleus; no charge." },
      ],
      points: [
        "Emission is spontaneous and random in direction.",
        "Ionising: α > β > γ. Penetrating: γ > β > α.",
        "Stopped by: α paper/few cm air; β few mm aluminium; γ reduced by thick lead or concrete.",
        "Extended: γ not deflected; α and β deflected in opposite directions; β more (smaller mass).",
        "Extended: α ionises most: large charge and kinetic energy.",
      ],
      mistakes: ["Most penetrating is not the same as most ionising.", "β-particles come from the nucleus, not from the electron shells."],
      examTips: ["Use \"absorbed by\" or \"stopped by\" with a named material and thickness."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "nuclear-emissions.p-random",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Radioactive emission from a nucleus is…",
      "options": [
        {
          "text": "predictable for each nucleus",
          "feedback": "It's random."
        },
        {
          "text": "always in the same direction",
          "feedback": "It's random in direction."
        },
        {
          "text": "spontaneous and random",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "caused by heating",
          "feedback": "Heating doesn't affect it."
        }
      ]
    },
    {
      "id": "nuclear-emissions.p-alpha-is",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is an alpha particle?",
      "options": [
        {
          "text": "An electromagnetic wave",
          "feedback": "That's γ."
        },
        {
          "text": "A neutron",
          "feedback": "α is a helium nucleus."
        },
        {
          "text": "A helium nucleus (2 protons and 2 neutrons)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "An electron",
          "feedback": "That's β."
        }
      ]
    },
    {
      "id": "nuclear-emissions.p-beta-is",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a beta particle?",
      "options": [
        {
          "text": "A fast electron emitted from the nucleus",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A helium nucleus",
          "feedback": "That's α."
        },
        {
          "text": "A proton",
          "feedback": "It's an electron."
        },
        {
          "text": "An electromagnetic wave",
          "feedback": "That's γ."
        }
      ]
    },
    {
      "id": "nuclear-emissions.p-gamma-is",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is gamma radiation?",
      "options": [
        {
          "text": "An electromagnetic wave",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A neutron",
          "feedback": "It's an EM wave."
        },
        {
          "text": "A helium nucleus",
          "feedback": "That's α."
        },
        {
          "text": "An electron",
          "feedback": "That's β."
        }
      ]
    },
    {
      "id": "nuclear-emissions.p-most-ionising",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which radiation is the most strongly ionising?",
      "options": [
        {
          "text": "Beta",
          "feedback": "β is moderate."
        },
        {
          "text": "Gamma",
          "feedback": "γ is the least ionising."
        },
        {
          "text": "Alpha",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are all equal",
          "feedback": "α is the most ionising."
        }
      ]
    },
    {
      "id": "nuclear-emissions.p-paper",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which radiation is stopped by a sheet of paper?",
      "options": [
        {
          "text": "Alpha",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "None of them",
          "feedback": "Paper stops α."
        },
        {
          "text": "Gamma",
          "feedback": "γ passes through paper."
        },
        {
          "text": "Beta",
          "feedback": "β passes through paper."
        }
      ]
    },
    {
      "id": "nuclear-emissions.p-def-alpha",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what an α-particle is.",
      "modelAnswer": "A helium nucleus: 2 protons and 2 neutrons.",
      "form": "definition"
    },
    {
      "id": "nuclear-emissions.p-short-stop",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State what can stop (a) β-particles and (b) α-particles.",
      "modelAnswer": "(a) A few millimetres of aluminium.\n(b) A sheet of paper (or a few cm of air).",
      "form": "short"
    },
    {
      "id": "nuclear-emissions.p-desc-compare",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the penetrating abilities of α, β and γ radiation.",
      "modelAnswer": "α is the least penetrating: stopped by paper (or a few cm of air).\nβ is stopped by a few mm of aluminium.\nγ is the most penetrating: only reduced by thick lead or concrete.",
      "form": "descriptive"
    },
    {
      "id": "nuclear-emissions.p-x-absorbers",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In the set-up shown, the count rate falls sharply when paper is added, but not when aluminium is added after that. What does the source emit?",
      "options": [
        {
          "text": "Alpha only",
          "correct": true,
          "feedback": "Yes. Paper stops α; nothing else is left except background."
        },
        {
          "text": "Gamma only",
          "feedback": "γ would pass through paper and aluminium."
        },
        {
          "text": "Beta only",
          "feedback": "β would pass through paper."
        },
        {
          "text": "Alpha and gamma",
          "feedback": "γ would still be detected through aluminium."
        }
      ],
      "figure": {
        "alt": "A radioactive source is placed in front of a detector. Absorbers are placed in turn between them: a sheet of paper, 5 mm of aluminium and 3 cm of lead.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 110,
            "items": [
              {
                "poly": [
                  [
                    10,
                    40
                  ],
                  [
                    40,
                    40
                  ],
                  [
                    40,
                    70
                  ],
                  [
                    10,
                    70
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "source",
                "at": [
                  25,
                  90
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    90,
                    20
                  ],
                  [
                    93,
                    20
                  ],
                  [
                    93,
                    90
                  ],
                  [
                    90,
                    90
                  ]
                ],
                "closed": true
              },
              {
                "text": "paper",
                "at": [
                  92,
                  105
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    140,
                    20
                  ],
                  [
                    150,
                    20
                  ],
                  [
                    150,
                    90
                  ],
                  [
                    140,
                    90
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "aluminium",
                "at": [
                  145,
                  105
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    200,
                    20
                  ],
                  [
                    230,
                    20
                  ],
                  [
                    230,
                    90
                  ],
                  [
                    200,
                    90
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "text": "lead",
                "at": [
                  215,
                  105
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    260,
                    40
                  ],
                  [
                    295,
                    40
                  ],
                  [
                    295,
                    70
                  ],
                  [
                    260,
                    70
                  ]
                ],
                "closed": true
              },
              {
                "text": "detector",
                "at": [
                  277,
                  90
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "form": "practical"
    },
    {
      "id": "nuclear-emissions.p-prac-identify",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how absorbers can be used to find whether a source emits α-particles.",
      "modelAnswer": "Measure the count rate with no absorber and then with a sheet of paper between the source and the detector.\nIf the count rate falls sharply (to about background) with paper, the source emits α-particles.",
      "form": "practical"
    },
    {
      "id": "nuclear-emissions.p-d-field-y",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** the diagram shows three radiations passing between charged plates. Which path is gamma?",
      "options": [
        {
          "text": "Y",
          "correct": true,
          "feedback": "Yes. γ is uncharged, so it isn't deflected."
        },
        {
          "text": "Z",
          "feedback": "Z is deflected, so it is charged."
        },
        {
          "text": "None of them",
          "feedback": "Y is undeflected: γ."
        },
        {
          "text": "X",
          "feedback": "X is deflected, so it is charged."
        }
      ],
      "figure": {
        "alt": "Three kinds of radiation pass between two charged plates, positive at the top and negative at the bottom. Path X bends slightly downwards, path Y goes straight on, path Z bends sharply upwards.",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 140,
            "items": [
              {
                "poly": [
                  [
                    60,
                    10
                  ],
                  [
                    240,
                    10
                  ],
                  [
                    240,
                    18
                  ],
                  [
                    60,
                    18
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  50,
                  18
                ],
                "anchor": "end"
              },
              {
                "poly": [
                  [
                    60,
                    122
                  ],
                  [
                    240,
                    122
                  ],
                  [
                    240,
                    130
                  ],
                  [
                    60,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "−",
                "at": [
                  50,
                  130
                ],
                "anchor": "end"
              },
              {
                "poly": [
                  [
                    10,
                    70
                  ],
                  [
                    60,
                    70
                  ],
                  [
                    150,
                    74
                  ],
                  [
                    270,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "text": "X",
                "at": [
                  272,
                  98
                ]
              },
              {
                "line": [
                  10,
                  70,
                  270,
                  70
                ],
                "accent": true
              },
              {
                "text": "Y",
                "at": [
                  272,
                  74
                ]
              },
              {
                "poly": [
                  [
                    10,
                    70
                  ],
                  [
                    60,
                    70
                  ],
                  [
                    130,
                    55
                  ],
                  [
                    200,
                    25
                  ]
                ],
                "accent": true
              },
              {
                "text": "Z",
                "at": [
                  205,
                  24
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "nuclear-emissions.p-st-three",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A teacher has three sources: one emits only α, one only β and one only γ.",
      "parts": [
        {
          "kind": "written",
          "id": "nuclear-emissions.p-st-three-1",
          "question": "State which radiation is the most penetrating.",
          "modelAnswer": "Gamma.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "nuclear-emissions.p-st-three-2",
          "question": "State which radiation is the most ionising.",
          "modelAnswer": "Alpha.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "nuclear-emissions.p-st-three-3",
          "question": "Describe what γ-radiation is.",
          "modelAnswer": "A high-energy electromagnetic wave (from the nucleus).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "nuclear-emissions.p-st-three-4",
          "question": "Which material would stop the β-particles?",
          "options": [
            {
              "text": "Nothing stops β",
              "feedback": "Aluminium does."
            },
            {
              "text": "A few cm of air",
              "feedback": "That stops α."
            },
            {
              "text": "A sheet of paper",
              "feedback": "β passes through paper."
            },
            {
              "text": "A few millimetres of aluminium",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "nuclear-emissions.p-ionise-why",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why is an α-particle so strongly ionising?",
      "options": [
        {
          "text": "It is very small",
          "feedback": "Its charge and energy matter."
        },
        {
          "text": "It has no charge",
          "feedback": "It has +2."
        },
        {
          "text": "It travels at the speed of light",
          "feedback": "That's γ."
        },
        {
          "text": "It has a large charge (+2) and a lot of kinetic energy",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-gamma-weak",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why is γ-radiation weakly ionising?",
      "options": [
        {
          "text": "It moves slowly",
          "feedback": "It moves at the speed of light."
        },
        {
          "text": "It has a large charge",
          "feedback": "It has no charge."
        },
        {
          "text": "It has no charge",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is very heavy",
          "feedback": "It has no mass."
        }
      ],
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-deflect-none",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which radiation is NOT deflected by a magnetic field?",
      "options": [
        {
          "text": "Alpha",
          "feedback": "α is charged."
        },
        {
          "text": "Gamma",
          "correct": true,
          "feedback": "Yes. It is uncharged."
        },
        {
          "text": "All are deflected",
          "feedback": "γ isn't."
        },
        {
          "text": "Beta",
          "feedback": "β is charged."
        }
      ],
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-deflect-more",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why are β-particles deflected more than α-particles in an electric field?",
      "options": [
        {
          "text": "β-particles have a much smaller mass",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "β-particles have a larger charge",
          "feedback": "α has the larger charge."
        },
        {
          "text": "β-particles move more slowly",
          "feedback": "They're faster, but their tiny mass is the key."
        },
        {
          "text": "β-particles are uncharged",
          "feedback": "β is negatively charged."
        }
      ],
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-opposite",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** α and β particles pass through the same electric field. Which statement is correct?",
      "options": [
        {
          "text": "They are deflected in opposite directions",
          "correct": true,
          "feedback": "Yes. They have opposite charges."
        },
        {
          "text": "They are deflected the same way",
          "feedback": "Opposite charges, opposite directions."
        },
        {
          "text": "Only α is deflected",
          "feedback": "Both are charged."
        },
        {
          "text": "Neither is deflected",
          "feedback": "Both are charged."
        }
      ],
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-def-gamma",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State the nature of γ-radiation.",
      "modelAnswer": "A high-energy electromagnetic wave (emitted from the nucleus).",
      "form": "definition"
    },
    {
      "id": "nuclear-emissions.p-short-ionising",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain the relative ionising effects of α and γ radiation in terms of charge and kinetic energy.",
      "modelAnswer": "α-particles have a large charge (+2) and high kinetic energy, so they ionise strongly.\nγ-radiation has no charge, so it ionises weakly.",
      "form": "short",
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-desc-nature",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe the nature of α, β and γ emissions.",
      "modelAnswer": "α: a helium nucleus (2 protons + 2 neutrons), charge +2.\nβ: a fast electron emitted from the nucleus, charge −1.\nγ: a high-energy electromagnetic wave, no charge.",
      "form": "descriptive"
    },
    {
      "id": "nuclear-emissions.p-x-air",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A student moves a detector away from an α-source. The count rate drops to background at about 5 cm. What does this show?",
      "options": [
        {
          "text": "α-particles are electromagnetic",
          "feedback": "They're helium nuclei."
        },
        {
          "text": "α-particles are absorbed by a few cm of air",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The detector is broken",
          "feedback": "This is expected for α."
        },
        {
          "text": "The source has decayed",
          "feedback": "It's about absorption by air."
        }
      ],
      "form": "practical"
    },
    {
      "id": "nuclear-emissions.p-d-field-z",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the diagram, which path is β?",
      "options": [
        {
          "text": "Z",
          "correct": true,
          "feedback": "Yes. Negative, so attracted to the + plate, and deflected most (small mass)."
        },
        {
          "text": "Y",
          "feedback": "Y is undeflected: γ."
        },
        {
          "text": "X",
          "feedback": "X is deflected slightly towards −: α."
        },
        {
          "text": "None",
          "feedback": "Z is β."
        }
      ],
      "figure": {
        "alt": "Three kinds of radiation pass between two charged plates, positive at the top and negative at the bottom. Path X bends slightly downwards, path Y goes straight on, path Z bends sharply upwards.",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 140,
            "items": [
              {
                "poly": [
                  [
                    60,
                    10
                  ],
                  [
                    240,
                    10
                  ],
                  [
                    240,
                    18
                  ],
                  [
                    60,
                    18
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  50,
                  18
                ],
                "anchor": "end"
              },
              {
                "poly": [
                  [
                    60,
                    122
                  ],
                  [
                    240,
                    122
                  ],
                  [
                    240,
                    130
                  ],
                  [
                    60,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "−",
                "at": [
                  50,
                  130
                ],
                "anchor": "end"
              },
              {
                "poly": [
                  [
                    10,
                    70
                  ],
                  [
                    60,
                    70
                  ],
                  [
                    150,
                    74
                  ],
                  [
                    270,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "text": "X",
                "at": [
                  272,
                  98
                ]
              },
              {
                "line": [
                  10,
                  70,
                  270,
                  70
                ],
                "accent": true
              },
              {
                "text": "Y",
                "at": [
                  272,
                  74
                ]
              },
              {
                "poly": [
                  [
                    10,
                    70
                  ],
                  [
                    60,
                    70
                  ],
                  [
                    130,
                    55
                  ],
                  [
                    200,
                    25
                  ]
                ],
                "accent": true
              },
              {
                "text": "Z",
                "at": [
                  205,
                  24
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "nuclear-emissions.p-st-absorb",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A student places different absorbers between a source and a detector. Background is 20 counts/minute. No absorber: 500; paper: 300; 5 mm aluminium: 20; 3 cm lead: 20 (all counts/minute).",
      "parts": [
        {
          "kind": "written",
          "id": "nuclear-emissions.p-st-absorb-1",
          "question": "State which radiations the source emits, and explain.",
          "modelAnswer": "α and β.\nPaper reduces the count (α stopped); aluminium reduces it to background (β stopped); no γ, since nothing passes the aluminium.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "nuclear-emissions.p-st-absorb-2",
          "question": "**Extended:** calculate the corrected count rate due to β-particles alone.",
          "modelAnswer": "300 − 20 = 280 counts/minute.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Corrected count rate due to β",
                "value": 280.0,
                "unit": "counts/minute"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "nuclear-emissions.p-st-absorb-3",
          "question": "Why does the reading never fall below 20 counts/minute?",
          "options": [
            {
              "text": "The lead is radioactive",
              "feedback": "It's background."
            },
            {
              "text": "γ passes through lead",
              "feedback": "It's background."
            },
            {
              "text": "The detector is broken",
              "feedback": "It's background."
            },
            {
              "text": "That is the background radiation",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "nuclear-emissions.p-range-air",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which radiation has a range of only a few centimetres in air?",
      "options": [
        {
          "text": "Gamma",
          "feedback": "γ travels very far."
        },
        {
          "text": "All of them",
          "feedback": "Only α."
        },
        {
          "text": "Alpha",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Beta",
          "feedback": "β travels further (about a metre)."
        }
      ]
    },
    {
      "id": "nuclear-emissions.p-magnet-curve",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** an α-particle and a β-particle enter the same magnetic field at the same speed. How do their paths compare?",
      "options": [
        {
          "text": "They curve in opposite directions, and β curves much more sharply",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They curve the same way",
          "feedback": "Opposite charges."
        },
        {
          "text": "Neither curves",
          "feedback": "Both are charged."
        },
        {
          "text": "α curves more",
          "feedback": "β has far less mass."
        }
      ],
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-penetrate-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why do strongly ionising radiations have a short range?",
      "options": [
        {
          "text": "They move slowly from the start",
          "feedback": "They lose energy in ionising."
        },
        {
          "text": "They are absorbed by electrons only",
          "feedback": "They ionise atoms and lose energy."
        },
        {
          "text": "They are electromagnetic",
          "feedback": "α is a particle."
        },
        {
          "text": "They lose energy quickly in many ionising collisions",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-smoke",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why can't β-particles be used in a smoke alarm?",
      "options": [
        {
          "text": "They ionise the air much less, and smoke wouldn't stop them, so the current wouldn't change noticeably",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "β-particles can't travel through air",
          "feedback": "They can."
        },
        {
          "text": "β-particles are uncharged",
          "feedback": "They're charged."
        },
        {
          "text": "β-particles are too dangerous",
          "feedback": "The reason is how the detector works."
        }
      ],
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-def-ionising",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by an ionising radiation.",
      "modelAnswer": "Radiation that can remove electrons from atoms (turning them into ions).",
      "form": "definition"
    },
    {
      "id": "nuclear-emissions.p-short-deflect",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why α and β are deflected in opposite directions in an electric field, and why γ is not deflected.",
      "modelAnswer": "α is positive and β is negative, so the electric forces on them are in opposite directions.\nγ has no charge, so there is no force on it.",
      "form": "short",
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-desc-ionise-penetrate",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** explain the link between the ionising effect and the penetrating ability of α, β and γ radiation.",
      "modelAnswer": "Each ionisation takes energy from the radiation.\nα has a large charge and high kinetic energy, so it ionises strongly and loses its energy quickly: short range.\nβ has a smaller charge, ionises less and travels further.\nγ has no charge, ionises weakly and so penetrates furthest.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "nuclear-emissions.p-prac-identify-all",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Plan an experiment to find which types of radiation a source emits, using a detector and absorbers.",
      "modelAnswer": "Measure the background count rate, then the count rate with the source a few cm from the detector.\nPlace a sheet of paper between them: a large fall shows α.\nAdd a few mm of aluminium: a further fall to background shows β; a count still above background shows γ.\nCheck with thick lead: the count falls to background if γ is present; subtract background throughout.",
      "form": "practical"
    },
    {
      "id": "nuclear-emissions.p-d-field-x",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in the diagram, path X is deflected only slightly towards the negative plate. Which radiation is X, and why is its deflection small?",
      "options": [
        {
          "text": "α: it is positive, and its large mass makes it hard to deflect",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "β: it is negative",
          "feedback": "β would be deflected towards +."
        },
        {
          "text": "γ: it is uncharged",
          "feedback": "γ isn't deflected."
        },
        {
          "text": "α: it is uncharged",
          "feedback": "α is positive."
        }
      ],
      "figure": {
        "alt": "Three kinds of radiation pass between two charged plates, positive at the top and negative at the bottom. Path X bends slightly downwards, path Y goes straight on, path Z bends sharply upwards.",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 140,
            "items": [
              {
                "poly": [
                  [
                    60,
                    10
                  ],
                  [
                    240,
                    10
                  ],
                  [
                    240,
                    18
                  ],
                  [
                    60,
                    18
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "+",
                "at": [
                  50,
                  18
                ],
                "anchor": "end"
              },
              {
                "poly": [
                  [
                    60,
                    122
                  ],
                  [
                    240,
                    122
                  ],
                  [
                    240,
                    130
                  ],
                  [
                    60,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "−",
                "at": [
                  50,
                  130
                ],
                "anchor": "end"
              },
              {
                "poly": [
                  [
                    10,
                    70
                  ],
                  [
                    60,
                    70
                  ],
                  [
                    150,
                    74
                  ],
                  [
                    270,
                    90
                  ]
                ],
                "accent": true
              },
              {
                "text": "X",
                "at": [
                  272,
                  98
                ]
              },
              {
                "line": [
                  10,
                  70,
                  270,
                  70
                ],
                "accent": true
              },
              {
                "text": "Y",
                "at": [
                  272,
                  74
                ]
              },
              {
                "poly": [
                  [
                    10,
                    70
                  ],
                  [
                    60,
                    70
                  ],
                  [
                    130,
                    55
                  ],
                  [
                    200,
                    25
                  ]
                ],
                "accent": true
              },
              {
                "text": "Z",
                "at": [
                  205,
                  24
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
  ],
  // practice-bank:end
};
