import type { Topic } from "../../schema";

export const transformers: Topic = {
  id: "transformers",
  title: "Transformers and power transmission",
  summary: "Electricity crosses the country at 400 000 V but comes out of your socket at 230 V. How transformers change voltages, Vₚ ÷ Vₛ = Nₚ ÷ Nₛ, and why power is sent at high voltage.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Overhead power lines carry electricity across the country at up to 400 000 V. Substations near towns reduce it before it reaches homes."],
      question: {
        kind: "mcq",
        id: "transformers.why-high",
        question: "Why send electricity at such a high voltage?",
        options: [
          { text: "So the current is small, and far less energy is wasted heating the cables", correct: true, feedback: "Yes. For the same power, high voltage means low current." },
          { text: "So it travels faster", feedback: "The voltage doesn't change the speed; it cuts the losses." },
          { text: "Because homes need 400 000 V", feedback: "Homes use about 230 V; it's stepped down first." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **transformer** has two coils of insulated wire wound on a **soft-iron core**: the **primary coil** (input) and the **secondary coil** (output). It changes the size of an **alternating** voltage.",
        "A **step-up** transformer has **more turns on the secondary** than the primary, so the output voltage is higher. A **step-down** transformer has **fewer turns on the secondary**, so the output voltage is lower.",
      ],
    },
    {
      type: "name-it",
      term: "The turns-ratio equation",
      statement: "Vₚ ÷ Vₛ = Nₚ ÷ Nₛ, where V is the voltage, N is the number of turns, and p and s mean primary and secondary.",
      formula: "\\frac{V_p}{V_s} = \\frac{N_p}{N_s}",
    },
    {
      type: "visual",
      visual: "transformer",
      caption: "Change the turns on each coil.",
    },
    {
      type: "worked",
      problem: "A phone charger's transformer steps 230 V down to 5.0 V. The primary has 2300 turns. How many turns are on the secondary?",
      steps: ["Nₛ = Nₚ × Vₛ ÷ Vₚ.", "Nₛ = 2300 × 5.0 ÷ 230."],
      answer: "50 turns",
    },
    {
      type: "chat",
      messages: [
        "**Extended: how it works.** An **alternating current** in the primary coil produces a **changing magnetic field** in the soft-iron core. The core carries this changing field through the secondary coil, so an **alternating e.m.f. is induced** in the secondary (electromagnetic induction). A steady d.c. would give an unchanging field, so nothing would be induced: transformers only work with a.c. Soft iron is used because it is easily magnetised and demagnetised.",
        "**Extended:** a transformer that is **100% efficient** delivers all its input power to the output: Iₚ Vₚ = Iₛ Vₛ. So stepping the voltage up steps the current down by the same factor.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**High-voltage transmission:** at the power station a **step-up** transformer raises the voltage (e.g. to 400 kV) for the long-distance cables; near homes, **step-down** transformers lower it to 230 V. Advantages of high-voltage transmission: a **smaller current**, so **less energy is lost** heating the cables, and **thinner, cheaper cables** can be used.",
      ],
    },
    {
      type: "visual",
      visual: "power-lines",
      caption: "Extended: change the transmission voltage and watch the power lost in the cables.",
    },
    {
      type: "name-it",
      intro: "**Extended:** why does a smaller current waste so much less?",
      term: "Power loss in cables: P = I²R",
      statement: "Extended: the power wasted as heat in a cable of resistance R carrying current I is P = I²R. Halving the current quarters the loss; one tenth of the current gives one hundredth of the loss.",
      formula: "P = I^2R",
    },
    {
      type: "worked",
      problem: "**Extended:** a power station sends 2.0 MW through cables of total resistance 5.0 Ω. Calculate the power lost if it is sent at (a) 20 kV and (b) 200 kV.",
      steps: ["(a) I = P ÷ V = 2 000 000 ÷ 20 000 = 100 A; loss = I²R = 100² × 5.0 = 50 000 W.", "(b) I = 2 000 000 ÷ 200 000 = 10 A; loss = 10² × 5.0 = 500 W."],
      answer: "(a) 50 kW; (b) 0.50 kW: ten times the voltage, one hundredth of the loss",
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says a step-up transformer gives you more power out than you put in, because the voltage goes up."],
      question: {
        kind: "mcq",
        id: "transformers.free-power",
        question: "What's correct?",
        options: [
          { text: "At best the power is the same (Iₚ Vₚ = Iₛ Vₛ): the voltage goes up but the current goes down", correct: true, feedback: "Yes. Energy can't be created; real transformers lose a little." },
          { text: "It does give more power", feedback: "Power out can't exceed power in." },
          { text: "The current goes up too", feedback: "Stepping up the voltage steps down the current." },
          { text: "It works on d.c. to double the power", feedback: "Transformers don't work on d.c." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "transformers.teach",
      prompt: "Teach it: describe how transformers are used in the transmission of electricity, and give two advantages of transmitting at high voltage.",
      modelAnswer:
        "At the power station, a step-up transformer increases the voltage to a very high value, such as 400 kV, for the long-distance cables of the grid. Near where the electricity is used, step-down transformers reduce the voltage in stages to a safe 230 V for homes. Transmitting at a high voltage means the current is smaller for the same power, so much less energy is wasted heating the cables, and thinner, cheaper cables can be used.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "transformers.exam-step",
          question: "A transformer has 100 turns on the primary and 2000 on the secondary. What type is it?",
          options: [
            { text: "Step-up", correct: true, feedback: "Yes. More secondary turns, higher output voltage." },
            { text: "Step-down", feedback: "The secondary has more turns." },
            { text: "Neither", feedback: "The turns differ, so the voltage changes." },
            { text: "It can't work", feedback: "It works on a.c." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "transformers.exam-calc",
          question: "A transformer has 1200 turns on the primary and 60 turns on the secondary. The primary voltage is 240 V. Calculate the secondary voltage. [2]",
          modelAnswer: "Vₛ = Vₚ × Nₛ ÷ Nₚ = 240 × 60 ÷ 1200.\nVₛ = 12 V.",
        },
        {
          format: "structured",
          kind: "written",
          id: "transformers.exam-principle",
          question: "**Extended:** explain how a transformer produces an output voltage. [3]",
          modelAnswer: "The alternating current in the primary coil produces a changing magnetic field in the iron core.\nThe core carries the changing field through the secondary coil.\nThis induces an alternating e.m.f. (voltage) in the secondary coil.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Step-up transformer", meaning: "More turns on the secondary than the primary; increases the voltage." },
        { term: "Step-down transformer", meaning: "Fewer turns on the secondary; decreases the voltage." },
      ],
      formulas: [
        { tex: "\\frac{V_p}{V_s} = \\frac{N_p}{N_s}", note: "p = primary, s = secondary." },
        { tex: "I_pV_p = I_sV_s", note: "Extended: 100% efficient transformer." },
        { tex: "P = I^2R", note: "Extended: power lost in cables." },
      ],
      points: [
        "Construction: primary and secondary coils on a soft-iron core.",
        "High-voltage transmission: smaller current, less energy lost in cables, thinner cables.",
        "Extended: a.c. in primary → changing field in core → induced alternating e.m.f. in secondary. Only works with a.c.",
      ],
      mistakes: ["Transformers don't work on d.c.", "Stepping voltage up steps current down."],
      examTips: ["Write the equation, rearrange, then substitute."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transformers.p-core",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the core of a transformer made of?",
      "options": [
        {
          "text": "Plastic",
          "feedback": "Soft iron."
        },
        {
          "text": "Steel",
          "feedback": "Soft iron is easily magnetised and demagnetised."
        },
        {
          "text": "Soft iron",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Copper",
          "feedback": "The coils are copper."
        }
      ]
    },
    {
      "id": "transformers.p-step-up",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A transformer has more turns on the secondary coil than on the primary. What type is it?",
      "options": [
        {
          "text": "It can't work",
          "feedback": "It's step-up."
        },
        {
          "text": "Step-up",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Step-down",
          "feedback": "More secondary turns: step-up."
        },
        {
          "text": "Neither",
          "feedback": "It's step-up."
        }
      ]
    },
    {
      "id": "transformers.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A transformer has 100 primary turns and 50 secondary turns. The primary voltage is 12 V. What is the secondary voltage?",
      "options": [
        {
          "text": "24 V",
          "feedback": "Fewer secondary turns: less voltage."
        },
        {
          "text": "12 V",
          "feedback": "The turns differ."
        },
        {
          "text": "6 V",
          "correct": true,
          "feedback": "Yes. Half the turns, half the voltage."
        },
        {
          "text": "600 V",
          "feedback": "Use the ratio."
        }
      ]
    },
    {
      "id": "transformers.p-transmission",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why is electricity transmitted at a very high voltage?",
      "options": [
        {
          "text": "Because transformers need it",
          "feedback": "It reduces losses."
        },
        {
          "text": "To make it travel faster",
          "feedback": "It reduces losses."
        },
        {
          "text": "Because homes use high voltage",
          "feedback": "Homes use 230 V."
        },
        {
          "text": "To reduce energy losses in the cables",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "transformers.p-ac-only",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why won't a transformer work with a battery?",
      "options": [
        {
          "text": "The core would melt",
          "feedback": "It needs a changing current."
        },
        {
          "text": "A battery gives d.c., which doesn't produce a changing magnetic field",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Batteries are too weak",
          "feedback": "It's because d.c. doesn't change."
        },
        {
          "text": "Batteries give a.c.",
          "feedback": "Batteries give d.c."
        }
      ]
    },
    {
      "id": "transformers.p-power-station",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which transformer is used at a power station before electricity goes into the transmission cables?",
      "options": [
        {
          "text": "Step-up",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "None",
          "feedback": "A step-up transformer is used."
        },
        {
          "text": "Step-down",
          "feedback": "Step-down is used near homes."
        },
        {
          "text": "Either",
          "feedback": "Step-up."
        }
      ]
    },
    {
      "id": "transformers.p-def-step-down",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a step-down transformer.",
      "modelAnswer": "A transformer with fewer turns on the secondary coil than on the primary, so it reduces the voltage.",
      "form": "definition"
    },
    {
      "id": "transformers.p-def-primary",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Name the two coils of a transformer.",
      "modelAnswer": "The primary coil (input) and the secondary coil (output).",
      "form": "definition"
    },
    {
      "id": "transformers.p-short-advantages",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two advantages of transmitting electricity at high voltage.",
      "modelAnswer": "Smaller current, so less energy is lost (heating) in the cables.\nThinner (cheaper) cables can be used.",
      "form": "short"
    },
    {
      "id": "transformers.p-calc-vs",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A transformer has 1000 turns on the primary and 50 on the secondary. The primary voltage is 230 V. Calculate the secondary voltage.",
      "modelAnswer": "Vₛ = Vₚ × Nₛ ÷ Nₚ = 230 × 50 ÷ 1000.\nVₛ = 11.5 V.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Secondary voltage",
            "value": 11.5,
            "unit": "V"
          }
        ],
        "method": [
          {
            "text": "Uses Vₚ ÷ Vₛ = Nₚ ÷ Nₛ: 230 × 50 ÷ 1000",
            "eq": "turns",
            "sub": [
              "230*50",
              "50*230",
              "230*50/1000",
              "230/20"
            ]
          }
        ]
      }
    },
    {
      "id": "transformers.p-calc-ns",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A transformer steps 240 V down to 12 V. Its primary coil has 4000 turns. Calculate the number of turns on the secondary.",
      "modelAnswer": "Nₛ = Nₚ × Vₛ ÷ Vₚ = 4000 × 12 ÷ 240.\nNₛ = 200 turns.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Secondary turns",
            "value": 200.0
          }
        ],
        "method": [
          {
            "text": "Uses Nₛ = Nₚ × Vₛ ÷ Vₚ: 4000 × 12 ÷ 240",
            "eq": "turns",
            "sub": [
              "4000*12/240",
              "4000/20"
            ]
          }
        ]
      }
    },
    {
      "id": "transformers.p-calc-vp",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A transformer gives 6.0 V from a secondary coil of 30 turns. Its primary has 1200 turns. Calculate the primary voltage.",
      "modelAnswer": "Vₚ = Vₛ × Nₚ ÷ Nₛ = 6.0 × 1200 ÷ 30.\nVₚ = 240 V.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Primary voltage",
            "value": 240.0,
            "unit": "V"
          }
        ],
        "method": [
          {
            "text": "Uses Vₚ = Vₛ × Nₚ ÷ Nₛ: 6.0 × 1200 ÷ 30",
            "eq": "turns",
            "sub": [
              "6*1200/30",
              "6*40"
            ]
          }
        ]
      }
    },
    {
      "id": "transformers.p-desc-construction",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the construction of a simple transformer.",
      "modelAnswer": "Two coils of insulated wire: a primary and a secondary.\nBoth are wound on a soft-iron core.\nThe numbers of turns on the two coils are different (to step the voltage up or down).",
      "form": "descriptive"
    },
    {
      "id": "transformers.p-x-turns",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A student winds a secondary coil with 50 turns on a transformer whose primary has 200 turns and is connected to 8.0 V a.c. What should the secondary voltage be?",
      "answer": 2.0,
      "tolerance": 0.02,
      "explanation": "Vₛ = 8.0 × 50 ÷ 200 = 2.0 V.",
      "form": "practical",
      "unit": "V"
    },
    {
      "id": "transformers.p-d-trans",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the secondary voltage of the transformer shown?",
      "options": [
        {
          "text": "12 V",
          "correct": true,
          "feedback": "Yes. 240 × 60 ÷ 1200."
        },
        {
          "text": "240 V",
          "feedback": "The turns differ."
        },
        {
          "text": "20 V",
          "feedback": "240 × 60 ÷ 1200 = 12."
        },
        {
          "text": "4800 V",
          "feedback": "Fewer secondary turns: step-down."
        }
      ],
      "figure": {
        "alt": "A transformer: a primary coil of 1200 turns connected to 240 V a.c. and a secondary coil of 60 turns, both on a soft-iron core.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 150,
            "items": [
              {
                "poly": [
                  [
                    70,
                    20
                  ],
                  [
                    190,
                    20
                  ],
                  [
                    190,
                    130
                  ],
                  [
                    70,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    95,
                    45
                  ],
                  [
                    165,
                    45
                  ],
                  [
                    165,
                    105
                  ],
                  [
                    95,
                    105
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  60,
                  32,
                  95,
                  38
                ]
              },
              {
                "line": [
                  165,
                  32,
                  200,
                  38
                ]
              },
              {
                "line": [
                  60,
                  48,
                  95,
                  54
                ]
              },
              {
                "line": [
                  165,
                  48,
                  200,
                  54
                ]
              },
              {
                "line": [
                  60,
                  64,
                  95,
                  70
                ]
              },
              {
                "line": [
                  165,
                  64,
                  200,
                  70
                ]
              },
              {
                "line": [
                  60,
                  80,
                  95,
                  86
                ]
              },
              {
                "line": [
                  165,
                  80,
                  200,
                  86
                ]
              },
              {
                "line": [
                  60,
                  96,
                  95,
                  102
                ]
              },
              {
                "line": [
                  165,
                  96,
                  200,
                  102
                ]
              },
              {
                "line": [
                  60,
                  112,
                  95,
                  118
                ]
              },
              {
                "line": [
                  165,
                  112,
                  200,
                  118
                ]
              },
              {
                "text": "Nₚ = 1200",
                "at": [
                  55,
                  145
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "Nₛ = 60",
                "at": [
                  205,
                  145
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "240 V",
                "at": [
                  30,
                  80
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "Vₛ = ?",
                "at": [
                  232,
                  80
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "transformers.p-st-charger",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A phone charger contains a transformer that steps 230 V down to 5.0 V. The primary coil has 2300 turns.",
      "parts": [
        {
          "kind": "written",
          "id": "transformers.p-st-charger-1",
          "question": "State whether this is a step-up or a step-down transformer.",
          "modelAnswer": "Step-down.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "transformers.p-st-charger-2",
          "question": "Calculate the number of turns on the secondary coil.",
          "modelAnswer": "Nₛ = Nₚ × Vₛ ÷ Vₚ = 2300 × 5.0 ÷ 230.\nNₛ = 50 turns.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Secondary turns",
                "value": 50.0
              }
            ],
            "method": [
              {
                "text": "Uses Nₛ = Nₚ × Vₛ ÷ Vₚ: 2300 × 5.0 ÷ 230",
                "eq": "turns",
                "sub": [
                  "2300*5/230",
                  "2300/46"
                ]
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "transformers.p-st-charger-3",
          "question": "What is the core made of?",
          "options": [
            {
              "text": "Aluminium",
              "feedback": "Soft iron."
            },
            {
              "text": "Copper",
              "feedback": "The coils are copper."
            },
            {
              "text": "Soft iron",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Plastic",
              "feedback": "Soft iron."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "transformers.p-how",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** how does a transformer produce a voltage in its secondary coil?",
      "options": [
        {
          "text": "The a.c. in the primary makes a changing magnetic field in the core, which induces an e.m.f. in the secondary",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The core stores charge",
          "feedback": "It carries a changing magnetic field."
        },
        {
          "text": "Current flows through the core into the secondary",
          "feedback": "The coils aren't electrically connected."
        },
        {
          "text": "The primary heats the secondary",
          "feedback": "It's induction."
        }
      ],
      "extended": true
    },
    {
      "id": "transformers.p-efficiency",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a 100% efficient transformer steps up the voltage 10 times. What happens to the current?",
      "options": [
        {
          "text": "It is 10 times larger",
          "feedback": "Power can't increase."
        },
        {
          "text": "It is 10 times smaller in the secondary",
          "correct": true,
          "feedback": "Yes. IₚVₚ = IₛVₛ."
        },
        {
          "text": "It stays the same",
          "feedback": "Power in = power out."
        },
        {
          "text": "It becomes zero",
          "feedback": "It's 10 times smaller."
        }
      ],
      "extended": true
    },
    {
      "id": "transformers.p-i2r",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the current in a transmission cable is halved. What happens to the power lost in it?",
      "options": [
        {
          "text": "It stays the same",
          "feedback": "It falls to a quarter."
        },
        {
          "text": "It halves",
          "feedback": "Loss depends on I²."
        },
        {
          "text": "It doubles",
          "feedback": "It falls."
        },
        {
          "text": "It becomes a quarter",
          "correct": true,
          "feedback": "Yes. P = I²R."
        }
      ],
      "extended": true
    },
    {
      "id": "transformers.p-step-down-near",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why are step-down transformers used near homes?",
      "options": [
        {
          "text": "To reduce the high transmission voltage to a safe 230 V",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To increase the current in the grid",
          "feedback": "They are for safety at the home end."
        },
        {
          "text": "To reduce power losses",
          "feedback": "Step-up transformers do that."
        },
        {
          "text": "To change a.c. into d.c.",
          "feedback": "Transformers don't do that."
        }
      ]
    },
    {
      "id": "transformers.p-def-step-up",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a step-up transformer.",
      "modelAnswer": "A transformer with more turns on the secondary coil than the primary, so it increases the voltage.",
      "form": "definition"
    },
    {
      "id": "transformers.p-short-why-ac",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why a transformer works only with alternating current.",
      "modelAnswer": "Only a changing current produces a changing magnetic field in the core.\nA steady (d.c.) current makes a steady field, which induces no e.m.f. in the secondary.",
      "form": "short",
      "extended": true
    },
    {
      "id": "transformers.p-calc-is",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a 100% efficient transformer has Vₚ = 240 V and Iₚ = 0.50 A. Its output voltage is 12 V. Calculate the output current.",
      "modelAnswer": "IₚVₚ = IₛVₛ, so Iₛ = 0.50 × 240 ÷ 12.\nIₛ = 10 A.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Output current",
            "value": 10.0,
            "unit": "A"
          }
        ],
        "method": [
          {
            "text": "Uses IₚVₚ = IₛVₛ: 0.50 × 240 ÷ 12",
            "eq": "ivpower",
            "sub": [
              "0.5*240/12",
              "120/12"
            ]
          }
        ]
      }
    },
    {
      "id": "transformers.p-calc-loss",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a current of 200 A flows in a transmission cable of resistance 4.0 Ω. Calculate the power lost in the cable.",
      "modelAnswer": "P = I²R = 200² × 4.0.\nP = 160 000 W.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Power lost",
            "value": 160000.0,
            "unit": "W"
          }
        ],
        "method": [
          {
            "text": "Uses P = I²R: 200² × 4.0",
            "eq": "i2r",
            "sub": [
              "200^2*4",
              "40000*4"
            ]
          }
        ]
      }
    },
    {
      "id": "transformers.p-calc-up",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A power station generator produces 25 kV. A step-up transformer has 200 primary turns and 4000 secondary turns. Calculate the output voltage.",
      "modelAnswer": "Vₛ = Vₚ × Nₛ ÷ Nₚ = 25 000 × 4000 ÷ 200.\nVₛ = 500 000 V (500 kV).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Output voltage",
            "value": 500000.0,
            "unit": "V"
          }
        ],
        "method": [
          {
            "text": "Uses Vₛ = Vₚ × Nₛ ÷ Nₚ: 25 000 × 4000 ÷ 200",
            "eq": "turns",
            "sub": [
              "25000*4000/200",
              "25000*20",
              "25*20"
            ]
          }
        ]
      }
    },
    {
      "id": "transformers.p-desc-transmission",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe how transformers are used in the transmission of electricity from a power station to homes.",
      "modelAnswer": "A step-up transformer at the power station increases the voltage to a very high value.\nElectricity is sent along the transmission cables at this high voltage and low current.\nNear towns, step-down transformers reduce the voltage in stages.\nHomes receive a safe voltage (about 230 V).",
      "form": "descriptive"
    },
    {
      "id": "transformers.p-x-plot-turns",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student keeps the primary of a transformer at 100 turns and 6.0 V a.c., and measures the secondary voltage Vₛ for different numbers of secondary turns Nₛ. Plot Vₛ against Nₛ, draw the line of best fit and find its gradient.",
      "points": [
        [
          20,
          1.1
        ],
        [
          40,
          2.3
        ],
        [
          60,
          3.5
        ],
        [
          80,
          4.6
        ],
        [
          100,
          5.8
        ],
        [
          120,
          7.0
        ]
      ],
      "x": {
        "label": "secondary turns",
        "max": 120,
        "step": 20
      },
      "y": {
        "label": "Vₛ / V",
        "max": 8,
        "step": 1
      },
      "gradientMeaning": "the voltage per turn (V)",
      "explanation": "The line is straight through the origin: Vₛ is proportional to Nₛ. The gradient, about 0.0587 V per turn, is close to Vₚ ÷ Nₚ = 6.0 ÷ 100 = 0.060 V (a little less, because real transformers lose some energy).",
      "form": "practical",
      "table": [
        [
          "20",
          "1.1"
        ],
        [
          "40",
          "2.3"
        ],
        [
          "60",
          "3.5"
        ],
        [
          "80",
          "4.6"
        ],
        [
          "100",
          "5.8"
        ],
        [
          "120",
          "7.0"
        ]
      ],
      "gradientUnit": "V"
    },
    {
      "id": "transformers.p-x-trans-v",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "A transformer has 300 primary turns and 900 secondary turns. The primary is connected to 4.0 V a.c. What should the secondary voltage be?",
      "answer": 12,
      "tolerance": 0.1,
      "explanation": "Vₛ = 4.0 × 900 ÷ 300 = 12 V.",
      "form": "practical",
      "unit": "V"
    },
    {
      "id": "transformers.p-st-grid",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "**Extended:** a power station sends 50 MW to a town through cables of total resistance 2.0 Ω.",
      "parts": [
        {
          "kind": "written",
          "id": "transformers.p-st-grid-1",
          "question": "Calculate the current if the power is sent at 25 kV.",
          "modelAnswer": "I = P ÷ V = 50 000 000 ÷ 25 000.\nI = 2000 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Current",
                "value": 2000.0,
                "unit": "A"
              }
            ],
            "method": [
              {
                "text": "Uses I = P ÷ V: 50 000 000 ÷ 25 000",
                "eq": "pvi",
                "sub": "50000000/25000"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "transformers.p-st-grid-2",
          "question": "Calculate the power lost in the cables.",
          "modelAnswer": "P = I²R = 2000² × 2.0.\nP = 8.0 × 10⁶ W.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Power lost",
                "value": 8000000.0,
                "unit": "W",
                "ecf": "p1 * p1 * 2"
              }
            ],
            "method": [
              {
                "text": "Uses P = I²R: 2000² × 2.0",
                "eq": "i2r",
                "sub": [
                  "2000^2*2",
                  "4000000*2"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "transformers.p-st-grid-3",
          "question": "The voltage is stepped up to 400 kV. Calculate the new current and explain why the loss is much less.",
          "modelAnswer": "I = 50 000 000 ÷ 400 000 = 125 A.\nThe loss depends on I², so with 16 times less current the loss is 256 times smaller.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "New current",
                "value": 125.0,
                "unit": "A"
              },
              {
                "label": "Why the loss is much less",
                "choices": [
                  "The loss depends on I², so 16 times less current gives 256 times less loss",
                  "The loss depends on the voltage, so it rises",
                  "The loss stays the same because the power is the same"
                ],
                "correct": 0
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "transformers.p-turns-ratio-up",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A transformer changes 11 kV to 275 kV. What is the turns ratio Nₛ ÷ Nₚ?",
      "options": [
        {
          "text": "0.04",
          "feedback": "That's Nₚ ÷ Nₛ."
        },
        {
          "text": "264",
          "feedback": "Divide, don't subtract."
        },
        {
          "text": "25",
          "correct": true,
          "feedback": "Yes. 275 ÷ 11."
        },
        {
          "text": "3025",
          "feedback": "Divide, don't multiply."
        }
      ]
    },
    {
      "id": "transformers.p-current-p",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a 100% efficient transformer gives 12 V and 3.0 A from a 240 V supply. What is the primary current?",
      "options": [
        {
          "text": "1.5 A",
          "feedback": "36 ÷ 240 = 0.15."
        },
        {
          "text": "3.0 A",
          "feedback": "IₚVₚ = IₛVₛ."
        },
        {
          "text": "60 A",
          "feedback": "Stepping down the voltage steps up the current, so the primary current is smaller."
        },
        {
          "text": "0.15 A",
          "correct": true,
          "feedback": "Yes. 12 × 3.0 ÷ 240."
        }
      ],
      "extended": true
    },
    {
      "id": "transformers.p-loss-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the transmission voltage is increased from 20 kV to 400 kV for the same power. By what factor is the cable power loss reduced?",
      "options": [
        {
          "text": "8000",
          "feedback": "20² = 400."
        },
        {
          "text": "20",
          "feedback": "The loss depends on I²."
        },
        {
          "text": "400",
          "correct": true,
          "feedback": "Yes. The current falls by 20; the loss by 20²."
        },
        {
          "text": "380",
          "feedback": "Use the ratio squared."
        }
      ],
      "extended": true
    },
    {
      "id": "transformers.p-soft-iron-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why is the core of a transformer made of soft iron?",
      "options": [
        {
          "text": "It is easily magnetised and demagnetised as the field changes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is non-magnetic",
          "feedback": "Soft iron is magnetic."
        },
        {
          "text": "It keeps its magnetism",
          "feedback": "That's steel."
        },
        {
          "text": "It is a good electrical conductor",
          "feedback": "The core carries the magnetic field, not current."
        }
      ],
      "extended": true
    },
    {
      "id": "transformers.p-dc-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a transformer is connected to a d.c. supply. What is the output?",
      "options": [
        {
          "text": "The same voltage",
          "feedback": "It needs a changing field."
        },
        {
          "text": "A stepped-up d.c.",
          "feedback": "Nothing is induced by d.c."
        },
        {
          "text": "An a.c. output",
          "feedback": "Nothing is induced."
        },
        {
          "text": "Zero (except a brief pulse when switched on or off)",
          "correct": true,
          "feedback": "Yes. A steady field induces nothing."
        }
      ],
      "extended": true
    },
    {
      "id": "transformers.p-heating",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why do real transformers get warm?",
      "options": [
        {
          "text": "Because of the turns ratio",
          "feedback": "Heating is from resistance and the core."
        },
        {
          "text": "Some energy is lost heating the coils (resistance) and the core",
          "correct": true,
          "feedback": "Yes. So they are not 100% efficient."
        },
        {
          "text": "They don't",
          "feedback": "They do, slightly."
        },
        {
          "text": "They produce extra energy",
          "feedback": "Energy is lost, not produced."
        }
      ],
      "extended": true
    },
    {
      "id": "transformers.p-def-100",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state the equation for a 100% efficient transformer in terms of currents and voltages.",
      "modelAnswer": "IₚVₚ = IₛVₛ (power in = power out).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "transformers.p-short-i2r",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** use P = I²R to explain why power losses in cables are smaller when the transmission voltage is greater.",
      "modelAnswer": "For the same power, P = IV, so a greater voltage means a smaller current.\nThe power lost is I²R, so a smaller current gives a much smaller loss (it depends on the square of the current).",
      "form": "short",
      "extended": true
    },
    {
      "id": "transformers.p-calc-full",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a 100% efficient transformer steps 230 V down to 11.5 V for a lamp rated at 46 W. Calculate the current in the lamp, and the current in the primary coil.",
      "modelAnswer": "Lamp current: I = P ÷ V = 46 ÷ 11.5.\nIₛ = 4.0 A.\nIₚ = P ÷ Vₚ = 46 ÷ 230 = 0.20 A.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Current in the lamp",
            "value": 4.0,
            "unit": "A"
          },
          {
            "label": "Current in the primary",
            "value": 0.2,
            "unit": "A"
          }
        ],
        "method": [
          {
            "text": "Uses I = P ÷ V for the lamp: 46 ÷ 11.5",
            "eq": "pvi",
            "sub": "46/11.5"
          }
        ]
      }
    },
    {
      "id": "transformers.p-calc-transmit",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** 20 MW is transmitted at 400 kV through cables of total resistance 5.0 Ω. Calculate the current and the power lost in the cables.",
      "modelAnswer": "I = P ÷ V = 20 000 000 ÷ 400 000.\nI = 50 A.\nP = I²R = 50² × 5.0 = 12 500 W.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Current",
            "value": 50.0,
            "unit": "A"
          },
          {
            "label": "Power lost",
            "value": 12500.0,
            "unit": "W",
            "ecf": "a1 * a1 * 5"
          }
        ],
        "method": [
          {
            "text": "Uses I = P ÷ V: 20 000 000 ÷ 400 000",
            "eq": "pvi",
            "sub": "20000000/400000"
          }
        ]
      }
    },
    {
      "id": "transformers.p-calc-turns-two",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A step-down transformer has a turns ratio Nₚ : Nₛ of 20 : 1. Its output is 11.5 V. Calculate the input voltage, and the number of secondary turns if the primary has 3000 turns.",
      "modelAnswer": "Vₚ = Vₛ × Nₚ ÷ Nₛ = 11.5 × 20.\nVₚ = 230 V.\nNₛ = 3000 ÷ 20 = 150 turns.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Input voltage",
            "value": 230.0,
            "unit": "V"
          },
          {
            "label": "Secondary turns",
            "value": 150.0
          }
        ],
        "method": [
          {
            "text": "Uses Vₚ = Vₛ × Nₚ ÷ Nₛ: 11.5 × 20",
            "eq": "turns",
            "sub": "11.5*20"
          }
        ]
      }
    },
    {
      "id": "transformers.p-desc-principle",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** explain the principle of operation of a simple iron-cored transformer, and why it changes the voltage.",
      "modelAnswer": "An alternating current in the primary coil produces an alternating (changing) magnetic field.\nThe soft-iron core concentrates this changing field and carries it through the secondary coil.\nThe changing field linking the secondary induces an alternating e.m.f. in it.\nThe e.m.f. per turn is the same in both coils, so the voltage ratio equals the turns ratio (Vₚ ÷ Vₛ = Nₚ ÷ Nₛ).",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "transformers.p-x-eff",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a transformer's primary takes 0.50 A at 240 V; its secondary gives 9.0 A at 12 V. Calculate its efficiency as a percentage.",
      "answer": 90,
      "tolerance": 1,
      "explanation": "Input power = 0.50 × 240 = 120 W; output power = 9.0 × 12 = 108 W. Efficiency = 108 ÷ 120 × 100 = 90%.",
      "form": "practical",
      "unit": "%",
      "extended": true
    },
    {
      "id": "transformers.p-prac-trans",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Plan an experiment to test the relationship Vₚ ÷ Vₛ = Nₚ ÷ Nₛ using a laboratory transformer kit.",
      "modelAnswer": "Wind primary and secondary coils with known numbers of turns on a soft-iron C-core and connect the primary to a low-voltage a.c. supply.\nMeasure Vₚ and Vₛ with a.c. voltmeters.\nRepeat with different numbers of secondary turns and compare Vₚ ÷ Vₛ with Nₚ ÷ Nₛ (or plot Vₛ against Nₛ).",
      "form": "practical"
    },
    {
      "id": "transformers.p-d-up",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is the output voltage of the transformer shown?",
      "options": [
        {
          "text": "1.25 kV",
          "feedback": "It's a step-up transformer."
        },
        {
          "text": "100 kV",
          "feedback": "25 × 20 = 500."
        },
        {
          "text": "25 kV",
          "feedback": "The turns differ."
        },
        {
          "text": "500 kV",
          "correct": true,
          "feedback": "Yes. 25 kV × 4000 ÷ 200."
        }
      ],
      "figure": {
        "alt": "A transformer with 200 turns on the primary coil and 4000 turns on the secondary coil, on a soft-iron core. The primary is connected to 25 kV a.c.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 150,
            "items": [
              {
                "poly": [
                  [
                    70,
                    20
                  ],
                  [
                    190,
                    20
                  ],
                  [
                    190,
                    130
                  ],
                  [
                    70,
                    130
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    95,
                    45
                  ],
                  [
                    165,
                    45
                  ],
                  [
                    165,
                    105
                  ],
                  [
                    95,
                    105
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  60,
                  32,
                  95,
                  38
                ]
              },
              {
                "line": [
                  165,
                  32,
                  200,
                  38
                ]
              },
              {
                "line": [
                  60,
                  48,
                  95,
                  54
                ]
              },
              {
                "line": [
                  165,
                  48,
                  200,
                  54
                ]
              },
              {
                "line": [
                  60,
                  64,
                  95,
                  70
                ]
              },
              {
                "line": [
                  165,
                  64,
                  200,
                  70
                ]
              },
              {
                "line": [
                  60,
                  80,
                  95,
                  86
                ]
              },
              {
                "line": [
                  165,
                  80,
                  200,
                  86
                ]
              },
              {
                "line": [
                  60,
                  96,
                  95,
                  102
                ]
              },
              {
                "line": [
                  165,
                  96,
                  200,
                  102
                ]
              },
              {
                "line": [
                  60,
                  112,
                  95,
                  118
                ]
              },
              {
                "line": [
                  165,
                  112,
                  200,
                  118
                ]
              },
              {
                "text": "Nₚ = 200",
                "at": [
                  55,
                  145
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "Nₛ = 4000",
                "at": [
                  205,
                  145
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "25 kV",
                "at": [
                  30,
                  80
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "Vₛ = ?",
                "at": [
                  232,
                  80
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "transformers.p-st-adapter",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** a laptop power adapter contains a transformer that steps 230 V down to 20 V. The laptop takes 3.0 A. Assume the transformer is 100% efficient.",
      "parts": [
        {
          "kind": "written",
          "id": "transformers.p-st-adapter-1",
          "question": "Calculate the turns ratio Nₚ ÷ Nₛ.",
          "modelAnswer": "230 ÷ 20 = 11.5.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Turns ratio",
                "value": 11.5
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "transformers.p-st-adapter-2",
          "question": "Calculate the current in the primary coil.",
          "modelAnswer": "Iₚ = IₛVₛ ÷ Vₚ = 3.0 × 20 ÷ 230.\nIₚ = 0.26 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Primary current",
                "value": 0.26087,
                "unit": "A"
              }
            ],
            "method": [
              {
                "text": "Uses IₚVₚ = IₛVₛ: 3.0 × 20 ÷ 230",
                "eq": "ivpower",
                "sub": [
                  "3*20/230",
                  "60/230"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "transformers.p-st-adapter-3",
          "question": "Explain why the transformer needs an a.c. supply.",
          "modelAnswer": "Only a changing current in the primary makes a changing magnetic field in the core.\nA changing field is needed to induce an e.m.f. in the secondary.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "transformers.p-st-adapter-4",
          "question": "The adapter gets slightly warm. What does this show?",
          "options": [
            {
              "text": "It is a step-up transformer",
              "feedback": "It steps down."
            },
            {
              "text": "The laptop is faulty",
              "feedback": "Transformers lose some energy as heat."
            },
            {
              "text": "It is making extra energy",
              "feedback": "Energy is wasted as heat."
            },
            {
              "text": "It is less than 100% efficient",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
