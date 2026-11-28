import type { Topic } from "../../schema";

export const meltingBoilingEvaporation: Topic = {
  id: "melting-boiling-evaporation",
  title: "Melting, boiling and evaporation",
  summary: "Boiling water stays at 100 °C however high the flame, and wet skin feels cold in the wind. Changes of state, evaporation and why it cools.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["You step out of a swimming pool on a breezy day and shiver, even though the air is warm."],
      question: {
        kind: "mcq",
        id: "melting-boiling-evaporation.shiver",
        question: "Why do you feel cold?",
        options: [
          { text: "Water evaporating from your skin cools it down", correct: true, feedback: "Yes. Evaporation causes cooling, and the breeze speeds it up." },
          { text: "Pool water is always colder than air", feedback: "Even warm water feels cold as it evaporates." },
          { text: "The wind is colder than the air", feedback: "The wind is the same air; it speeds up evaporation." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When a solid melts or a liquid boils, energy is supplied but the **temperature doesn't change**: the energy is used to change the state, not to raise the temperature.",
        "At standard atmospheric pressure, pure water melts (and freezes) at **0 °C** and boils at **100 °C**.",
      ],
    },
    {
      type: "visual",
      visual: "heating-curve-water",
      caption: "Move through the heating. The flat parts are melting and boiling: energy goes in, but the temperature stays the same.",
    },
    {
      type: "chat",
      messages: [
        "In reverse: in **condensation**, gas particles lose energy, slow down and are pulled close together into a liquid. In **solidification** (freezing), liquid particles lose energy until they settle into fixed positions in a regular arrangement.",
      ],
    },
    {
      type: "name-it",
      term: "Evaporation",
      statement: "Evaporation is the escape of more-energetic particles from the surface of a liquid. Because the most energetic particles leave, the average kinetic energy of the particles left behind falls, so evaporation causes cooling.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "melting-boiling-evaporation.dry",
        question: "**Extended:** which dries a towel fastest?",
        options: [
          { text: "Spread out on a line on a warm, windy day", correct: true, feedback: "Yes. Higher temperature, larger surface area and air movement all speed up evaporation." },
          { text: "Folded up on a warm, still day", feedback: "Folding reduces the surface area, and still air lets vapour build up." },
          { text: "Spread out on a cold, still day", feedback: "Low temperature and still air both slow evaporation." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended: boiling versus evaporation.** Boiling happens at one temperature (the boiling point), throughout the liquid, with bubbles of vapour forming inside it, and needs a continuous energy supply. Evaporation happens at any temperature, only at the surface, and causes cooling.",
        "**Extended: factors.** Evaporation is faster at a higher temperature (more particles have enough energy to escape), with a larger surface area (more particles at the surface), and with air movement over the surface (vapour particles are carried away, so fewer return to the liquid).",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a doctor wipes alcohol on your arm before an injection. The patch of skin feels cold."],
      question: {
        kind: "mcq",
        id: "melting-boiling-evaporation.alcohol",
        question: "How does the evaporating alcohol cool your skin?",
        options: [
          { text: "The most energetic alcohol particles escape; the liquid left is cooler, and energy flows from your skin into it", correct: true, feedback: "Yes. The object in contact with an evaporating liquid loses energy to it." },
          { text: "Alcohol is stored in a fridge", feedback: "Even room-temperature alcohol feels cold as it evaporates." },
          { text: "Alcohol absorbs cold from the air", feedback: "\"Cold\" isn't absorbed; energy flows from your skin to the cooling liquid." },
          { text: "Evaporation adds energy to your skin", feedback: "It removes energy from your skin." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "melting-boiling-evaporation.teach",
      prompt: "Teach it: explain why evaporation causes cooling, and describe three ways to make a puddle evaporate faster.",
      modelAnswer:
        "In a liquid, the particles have a range of energies. Only the more-energetic particles near the surface have enough energy to escape, so when they leave, the average kinetic energy of the particles left behind decreases, and the liquid's temperature falls. A puddle evaporates faster at a higher temperature (more particles have enough energy), with a larger surface area (more particles at the surface), and with wind blowing over it (vapour is carried away).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "melting-boiling-evaporation.exam-water",
          question: "At standard atmospheric pressure, what is the boiling point of pure water?",
          options: [
            { text: "100 °C", correct: true, feedback: "Yes." },
            { text: "0 °C", feedback: "That's the melting point." },
            { text: "373 °C", feedback: "373 is the boiling point in kelvin, not °C." },
            { text: "37 °C", feedback: "That's body temperature." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "melting-boiling-evaporation.exam-melting",
          question: "Explain why the temperature of ice stays at 0 °C while it melts, even though it is being heated. [2]",
          modelAnswer: "The energy supplied is used to change the state (to overcome the forces holding the particles in fixed positions).\nIt does not increase the kinetic energy of the particles, so the temperature does not rise.",
        },
        {
          format: "structured",
          kind: "written",
          id: "melting-boiling-evaporation.exam-differences",
          question: "**Extended:** state two differences between boiling and evaporation. [2]",
          modelAnswer: "Boiling happens only at the boiling point, but evaporation happens at any temperature.\nBoiling happens throughout the liquid (with bubbles), but evaporation only at the surface.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Evaporation", meaning: "The escape of more-energetic particles from the surface of a liquid." }],
      points: [
        "Melting and boiling: energy input without a change in temperature.",
        "Water: melts at 0 °C, boils at 100 °C (standard atmospheric pressure).",
        "Condensation: gas particles lose energy and come together. Solidification: particles settle into fixed positions.",
        "Evaporation causes cooling: the most energetic particles leave.",
        "Extended: faster evaporation with higher temperature, larger surface area, air movement.",
        "Extended: boiling at one temperature, throughout, with bubbles; evaporation at any temperature, at the surface.",
      ],
      mistakes: [
        "Don't say evaporation happens only at 100 °C.",
        "Don't say \"cold is absorbed\": energy flows out.",
      ],
      examTips: [
        "Explain cooling by evaporation with \"more-energetic particles escape, so the average kinetic energy of the remaining particles falls\".",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "melting-boiling-evaporation.p-water-mp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "At standard atmospheric pressure, at what temperature does pure ice melt?",
      "options": [
        {
          "text": "100 °C",
          "feedback": "That's the boiling point."
        },
        {
          "text": "0 °C",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "4 °C",
          "feedback": "Ice melts at 0 °C."
        },
        {
          "text": "−273 °C",
          "feedback": "That's absolute zero."
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-boiling-temp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Water is boiling in a pan. The flame is turned up. What happens to the temperature of the water?",
      "options": [
        {
          "text": "It stays at 100 °C",
          "correct": true,
          "feedback": "Yes. The extra energy boils it faster."
        },
        {
          "text": "It rises to 200 °C",
          "feedback": "It stays at 100 °C."
        },
        {
          "text": "It falls",
          "feedback": "It stays at 100 °C."
        },
        {
          "text": "It rises above 100 °C",
          "feedback": "Boiling water stays at 100 °C."
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-evap-cool",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What effect does evaporation have on a liquid?",
      "options": [
        {
          "text": "It cools the liquid",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It makes it boil",
          "feedback": "Boiling needs the boiling point."
        },
        {
          "text": "It has no effect",
          "feedback": "It cools it."
        },
        {
          "text": "It warms the liquid",
          "feedback": "Evaporation removes the most energetic particles, so it cools."
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-evap-where",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where does evaporation take place?",
      "options": [
        {
          "text": "Only at 100 °C",
          "feedback": "At any temperature."
        },
        {
          "text": "Throughout the liquid",
          "feedback": "That's boiling."
        },
        {
          "text": "Only at the bottom",
          "feedback": "At the surface."
        },
        {
          "text": "At the surface of a liquid",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-solidify",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When a liquid solidifies, what happens to its particles?",
      "options": [
        {
          "text": "They speed up",
          "feedback": "They lose energy."
        },
        {
          "text": "They escape from the surface",
          "feedback": "That's evaporation."
        },
        {
          "text": "They move further apart",
          "feedback": "They stay close and become fixed."
        },
        {
          "text": "They settle into fixed positions in a regular arrangement",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-melt-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "While ice is melting, energy is supplied but the temperature stays at 0 °C. Where does the energy go?",
      "options": [
        {
          "text": "Into making the ice hotter",
          "feedback": "The temperature doesn't change."
        },
        {
          "text": "Into changing the state from solid to liquid",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nowhere: no energy is supplied",
          "feedback": "Energy is supplied."
        },
        {
          "text": "Into making the particles bigger",
          "feedback": "Particles don't change size."
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-def-evaporation",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by evaporation.",
      "modelAnswer": "The escape of more-energetic particles from the surface of a liquid (changing it into a gas).",
      "form": "definition"
    },
    {
      "id": "melting-boiling-evaporation.p-short-sweat",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain how sweating helps to cool the body.",
      "modelAnswer": "Sweat on the skin evaporates.\nEvaporation causes cooling, so energy is taken from the skin.",
      "form": "short"
    },
    {
      "id": "melting-boiling-evaporation.p-short-water-points",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the melting point and boiling point of pure water at standard atmospheric pressure.",
      "modelAnswer": "Melting point: 0 °C.\nBoiling point: 100 °C.",
      "form": "short"
    },
    {
      "id": "melting-boiling-evaporation.p-desc-condense",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe, in terms of particles, what happens when water vapour condenses.",
      "modelAnswer": "The water vapour particles lose energy and slow down.\nThey move closer together.\nThe forces between them hold them close, so they form a liquid.",
      "form": "descriptive"
    },
    {
      "id": "melting-boiling-evaporation.p-desc-melt",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe what happens to the temperature of ice at −10 °C as it is heated steadily until it has all melted.",
      "modelAnswer": "The temperature rises from −10 °C to 0 °C.\nIt then stays at 0 °C while the ice melts.\nThe energy supplied during melting is used to change the state, not to raise the temperature.",
      "form": "descriptive"
    },
    {
      "id": "melting-boiling-evaporation.p-x-thermo",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Read the temperature of the boiling water shown on the thermometer.",
      "answer": 98,
      "tolerance": 0.6,
      "explanation": "The column is 2 small marks below 100 °C: 98 °C (slightly below 100 °C, for example because of lower air pressure or an impurity).",
      "form": "practical",
      "unit": "°C",
      "units": [
        "C",
        "oC"
      ],
      "decimals": 0,
      "figure": {
        "alt": "A thermometer scaled from 80 °C to 110 °C, with a mark every 1 °C and numbers every 10 °C. The top of the liquid column is at 98 °C.",
        "panels": [
          {
            "type": "scene",
            "w": 180,
            "h": 226,
            "items": [
              {
                "poly": [
                  [
                    82,
                    6
                  ],
                  [
                    98,
                    6
                  ],
                  [
                    98,
                    202
                  ],
                  [
                    82,
                    202
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  90,
                  212,
                  12
                ],
                "fill": "solid"
              },
              {
                "poly": [
                  [
                    87,
                    202
                  ],
                  [
                    87,
                    88.0
                  ],
                  [
                    93,
                    88.0
                  ],
                  [
                    93,
                    202
                  ]
                ],
                "closed": true,
                "fill": "soft",
                "accent": true
              },
              {
                "line": [
                  98,
                  196.0,
                  112,
                  196.0
                ],
                "thin": true
              },
              {
                "text": "80",
                "at": [
                  116,
                  200.0
                ]
              },
              {
                "line": [
                  98,
                  190.0,
                  104,
                  190.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  184.0,
                  104,
                  184.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  178.0,
                  104,
                  178.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  172.0,
                  104,
                  172.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  166.0,
                  108,
                  166.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  160.0,
                  104,
                  160.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  154.0,
                  104,
                  154.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  148.0,
                  104,
                  148.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  142.0,
                  104,
                  142.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  136.0,
                  112,
                  136.0
                ],
                "thin": true
              },
              {
                "text": "90",
                "at": [
                  116,
                  140.0
                ]
              },
              {
                "line": [
                  98,
                  130.0,
                  104,
                  130.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  124.0,
                  104,
                  124.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  118.0,
                  104,
                  118.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  112.0,
                  104,
                  112.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  106.0,
                  108,
                  106.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  100.0,
                  104,
                  100.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  94.0,
                  104,
                  94.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  88.0,
                  104,
                  88.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  82.0,
                  104,
                  82.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  76.0,
                  112,
                  76.0
                ],
                "thin": true
              },
              {
                "text": "100",
                "at": [
                  116,
                  80.0
                ]
              },
              {
                "line": [
                  98,
                  70.00000000000001,
                  104,
                  70.00000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  64.0,
                  104,
                  64.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  58.0,
                  104,
                  58.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  52.0,
                  104,
                  52.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  46.0,
                  108,
                  46.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  40.0,
                  104,
                  40.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  34.0,
                  104,
                  34.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  28.0,
                  104,
                  28.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  22.0,
                  104,
                  22.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  16.0,
                  112,
                  16.0
                ],
                "thin": true
              },
              {
                "text": "110",
                "at": [
                  116,
                  20.0
                ]
              },
              {
                "text": "°C",
                "at": [
                  116,
                  8
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "melting-boiling-evaporation.p-x-stir",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why should water be stirred before its temperature is read?",
      "options": [
        {
          "text": "To cool it down",
          "feedback": "It's to get an even temperature."
        },
        {
          "text": "So the temperature is the same throughout",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To make it boil",
          "feedback": "Stirring evens out the temperature."
        },
        {
          "text": "To dissolve the thermometer",
          "feedback": "Thermometers don't dissolve."
        }
      ],
      "form": "practical"
    },
    {
      "id": "melting-boiling-evaporation.p-d-heat-b",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The graph shows a solid being heated steadily. In which section is it melting?",
      "options": [
        {
          "text": "C",
          "feedback": "C is the liquid warming up."
        },
        {
          "text": "None of them",
          "feedback": "B is the flat melting section."
        },
        {
          "text": "B",
          "correct": true,
          "feedback": "Yes. The flat part: temperature constant while the state changes."
        },
        {
          "text": "A",
          "feedback": "A is the solid warming up."
        }
      ],
      "figure": {
        "alt": "Temperature against time for a solid heated steadily: it rises from 20 °C to 80 °C (0–4 min, section A), stays at 80 °C (4–9 min, section B), then rises to 120 °C (9–12 min, section C).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / min",
              "max": 12,
              "ticks": [
                0,
                3,
                6,
                9,
                12
              ]
            },
            "y": {
              "label": "temperature / °C",
              "max": 130,
              "ticks": [
                0,
                40,
                80,
                120
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    20
                  ],
                  [
                    4,
                    80
                  ],
                  [
                    9,
                    80
                  ],
                  [
                    12,
                    120
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  2,
                  58
                ],
                "text": "A"
              },
              {
                "at": [
                  6.5,
                  88
                ],
                "text": "B"
              },
              {
                "at": [
                  10.5,
                  112
                ],
                "text": "C"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "melting-boiling-evaporation.p-d-sketch-cool",
      "kind": "sketch",
      "marks": 3,
      "level": "easy",
      "question": "Water at 20 °C is put in a freezer. It cools to 0 °C in 10 min, freezes for the next 20 min, then the ice cools to −10 °C by 40 min. Sketch its temperature against time.",
      "x": {
        "label": "time / min",
        "max": 40,
        "ticks": [
          0,
          10,
          20,
          30,
          40
        ]
      },
      "y": {
        "label": "temperature / °C",
        "max": 25,
        "ticks": [
          0,
          10,
          20
        ],
        "min": -15
      },
      "segments": [
        {
          "from": 0,
          "to": 9.5,
          "shape": "fall",
          "label": "Water cools to 0 °C"
        },
        {
          "from": 11,
          "to": 29,
          "shape": "flat",
          "label": "Flat at 0 °C while it freezes"
        },
        {
          "from": 31,
          "to": 40,
          "shape": "fall",
          "label": "Ice cools below 0 °C"
        }
      ],
      "model": [
        [
          0,
          20
        ],
        [
          10,
          0
        ],
        [
          30,
          0
        ],
        [
          40,
          -10
        ]
      ],
      "explanation": "The temperature falls, stays at 0 °C while the water freezes (energy is released as it solidifies), then falls again.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 20,
          "tolX": 1.5,
          "tolY": 4,
          "label": "Starts at 20 °C"
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-st-puddle",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A puddle forms after rain and dries up in the afternoon.",
      "parts": [
        {
          "kind": "written",
          "id": "melting-boiling-evaporation.p-st-puddle-1",
          "question": "Name the process by which the puddle dries.",
          "modelAnswer": "Evaporation.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "melting-boiling-evaporation.p-st-puddle-2",
          "question": "Describe this process in terms of particles.",
          "modelAnswer": "The more-energetic water particles at the surface have enough energy to escape.\nThey leave the liquid and become water vapour.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "melting-boiling-evaporation.p-st-puddle-3",
          "question": "State the effect of this process on the temperature of the remaining water.",
          "modelAnswer": "The remaining water cools (its temperature falls).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "melting-boiling-evaporation.p-boil-vs-evap",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which statement is true of boiling but not of evaporation?",
      "options": [
        {
          "text": "It happens only at the surface",
          "feedback": "That's evaporation."
        },
        {
          "text": "It happens at any temperature",
          "feedback": "That's evaporation."
        },
        {
          "text": "It happens at one fixed temperature",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It cools the liquid",
          "feedback": "That's evaporation."
        }
      ],
      "extended": true
    },
    {
      "id": "melting-boiling-evaporation.p-factor",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which change makes washing on a line dry fastest?",
      "options": [
        {
          "text": "Hanging it indoors in still air",
          "feedback": "Air movement helps."
        },
        {
          "text": "Folding the washing",
          "feedback": "That reduces surface area."
        },
        {
          "text": "A warm, windy day",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A cold, still day",
          "feedback": "Both slow evaporation."
        }
      ],
      "extended": true
    },
    {
      "id": "melting-boiling-evaporation.p-surface",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** water in a wide dish evaporates faster than the same water in a narrow glass because…",
      "options": [
        {
          "text": "it has a larger surface area",
          "correct": true,
          "feedback": "Yes. More particles are at the surface."
        },
        {
          "text": "the dish is cleaner",
          "feedback": "Surface area matters."
        },
        {
          "text": "it is hotter",
          "feedback": "Both are at the same temperature."
        },
        {
          "text": "it has more water",
          "feedback": "The amount is the same."
        }
      ],
      "extended": true
    },
    {
      "id": "melting-boiling-evaporation.p-condense-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When steam condenses, energy is…",
      "options": [
        {
          "text": "unchanged",
          "feedback": "Energy is released."
        },
        {
          "text": "taken in",
          "feedback": "That's when water evaporates."
        },
        {
          "text": "given out",
          "correct": true,
          "feedback": "Yes. The particles lose energy."
        },
        {
          "text": "destroyed",
          "feedback": "Energy isn't destroyed."
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-cool-graph",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The cooling curve is flat at 54 °C from 5 to 11 minutes. What is happening?",
      "options": [
        {
          "text": "The thermometer stopped working",
          "feedback": "The flat part is a change of state."
        },
        {
          "text": "The liquid is solidifying at 54 °C",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No energy is being lost",
          "feedback": "Energy is lost but released by solidifying."
        },
        {
          "text": "The liquid is boiling",
          "feedback": "It's cooling, so it is solidifying."
        }
      ],
      "figure": {
        "alt": "Cooling curve of a liquid: temperature falls from 90 °C to 54 °C (0–5 min), stays at 54 °C (5–11 min), then falls to 30 °C at 16 min.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / min",
              "max": 16,
              "ticks": [
                0,
                4,
                8,
                12,
                16
              ]
            },
            "y": {
              "label": "temperature / °C",
              "max": 100,
              "ticks": [
                0,
                20,
                40,
                60,
                80,
                100
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    90
                  ],
                  [
                    5,
                    54
                  ],
                  [
                    11,
                    54
                  ],
                  [
                    16,
                    30
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "melting-boiling-evaporation.p-b-point-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Pure water boils at 100 °C at standard pressure. What is this in kelvin?",
      "options": [
        {
          "text": "373 K",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "−173 K",
          "feedback": "Kelvin is never negative."
        },
        {
          "text": "173 K",
          "feedback": "Add 273, don't subtract."
        },
        {
          "text": "100 K",
          "feedback": "Add 273."
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-def-boiling",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by boiling.",
      "modelAnswer": "The change from liquid to gas that happens throughout the liquid, at its boiling point.",
      "form": "definition"
    },
    {
      "id": "melting-boiling-evaporation.p-short-factors",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why air movement over a liquid increases the rate of evaporation.",
      "modelAnswer": "Moving air carries away the vapour particles above the surface.\nSo fewer vapour particles return to the liquid, and the net rate of evaporation increases.",
      "form": "short",
      "extended": true
    },
    {
      "id": "melting-boiling-evaporation.p-desc-evap-cool",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain why evaporation causes the temperature of a liquid to fall.",
      "modelAnswer": "The particles in a liquid have a range of energies.\nOnly the more-energetic particles at the surface escape.\nSo the average kinetic energy of the particles left behind falls, and the temperature falls.",
      "form": "descriptive"
    },
    {
      "id": "melting-boiling-evaporation.p-prac-evap",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** plan an experiment to show that a larger surface area increases the rate of evaporation.",
      "modelAnswer": "Put the same volume of water in containers with different surface areas (e.g. a narrow glass and a wide dish).\nKeep them at the same temperature, in the same still air.\nMeasure the mass of each container at the start and after the same time (e.g. 24 hours); the larger loss of mass shows faster evaporation.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "melting-boiling-evaporation.p-d-sketch-boil",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "Water at 20 °C is heated steadily. It reaches 100 °C after 8 minutes and then boils for 8 more minutes. Sketch its temperature against time.",
      "x": {
        "label": "time / min",
        "max": 16,
        "ticks": [
          0,
          4,
          8,
          12,
          16
        ]
      },
      "y": {
        "label": "temperature / °C",
        "max": 120,
        "ticks": [
          0,
          20,
          40,
          60,
          80,
          100,
          120
        ]
      },
      "segments": [
        {
          "from": 0,
          "to": 7.5,
          "shape": "rise",
          "label": "Temperature rises from 20 °C to 100 °C"
        },
        {
          "from": 8.5,
          "to": 16,
          "shape": "flat",
          "label": "Flat at 100 °C while boiling"
        }
      ],
      "model": [
        [
          0,
          20
        ],
        [
          8,
          100
        ],
        [
          16,
          100
        ]
      ],
      "explanation": "The temperature rises steadily until the water boils; then it stays at 100 °C, because the energy is used to change the state.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 20,
          "tolX": 1,
          "tolY": 8,
          "label": "Starts at 20 °C"
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-st-boil-evap",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "**Extended:** a pan of water is left on a table, and another pan of water is boiled on a cooker.",
      "parts": [
        {
          "kind": "written",
          "id": "melting-boiling-evaporation.p-st-boil-evap-1",
          "question": "State two differences between boiling and evaporation.",
          "modelAnswer": "Boiling happens only at the boiling point; evaporation at any temperature.\nBoiling happens throughout the liquid (with bubbles); evaporation only at the surface.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "melting-boiling-evaporation.p-st-boil-evap-2",
          "question": "State three factors that increase the rate of evaporation from the pan on the table.",
          "modelAnswer": "A higher temperature.\nA larger surface area.\nAir moving over the surface (a draught).",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "melting-boiling-evaporation.p-st-boil-evap-3",
          "question": "The water on the table becomes slightly cooler than the room. Why?",
          "options": [
            {
              "text": "Cold air sinks into it",
              "feedback": "It's due to evaporation."
            },
            {
              "text": "The more-energetic particles escape, lowering the average kinetic energy of those left",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "The table conducts heat into it",
              "feedback": "That would warm it."
            },
            {
              "text": "Water is always colder than air",
              "feedback": "It cools by evaporating."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "melting-boiling-evaporation.p-evap-explain",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** an object in contact with an evaporating liquid cools because…",
      "options": [
        {
          "text": "cold flows from the liquid into the object",
          "feedback": "Energy flows; cold doesn't."
        },
        {
          "text": "the object loses mass",
          "feedback": "It loses energy."
        },
        {
          "text": "energy flows from the object into the cooled liquid",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the liquid boils",
          "feedback": "Evaporation, not boiling."
        }
      ],
      "extended": true
    },
    {
      "id": "melting-boiling-evaporation.p-no-temp-change",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "During boiling, the energy supplied to the water is used to…",
      "options": [
        {
          "text": "split the water molecules",
          "feedback": "Molecules stay intact."
        },
        {
          "text": "heat the air above",
          "feedback": "It changes the state of the water."
        },
        {
          "text": "increase the average kinetic energy of the particles",
          "feedback": "The temperature doesn't change."
        },
        {
          "text": "overcome the forces between particles so they can separate",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-pressure-bp",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "On a high mountain, water boils below 100 °C. Why is 100 °C described as the boiling point of water \\\"at standard atmospheric pressure\\\"?",
      "options": [
        {
          "text": "Because the boiling point depends on the pressure",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Because ice melts differently on mountains",
          "feedback": "This is about boiling."
        },
        {
          "text": "Because water only boils at sea level",
          "feedback": "It boils at lower temperatures where pressure is lower."
        },
        {
          "text": "Because thermometers are inaccurate",
          "feedback": "It's about pressure."
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-sweat-humid",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why does sweating cool you less well on a hot, humid, still day?",
      "options": [
        {
          "text": "The temperature is too low",
          "feedback": "It's a hot day."
        },
        {
          "text": "Humidity makes sweat colder",
          "feedback": "It slows evaporation."
        },
        {
          "text": "The air already holds a lot of vapour and isn't moving, so evaporation is slow",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Sweat can't form on humid days",
          "feedback": "It forms, but evaporates slowly."
        }
      ],
      "extended": true
    },
    {
      "id": "melting-boiling-evaporation.p-cool-graph-2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Using the cooling curve, for how long is the substance solidifying?",
      "options": [
        {
          "text": "16 minutes",
          "feedback": "That's the whole graph."
        },
        {
          "text": "6 minutes",
          "correct": true,
          "feedback": "Yes. From 5 to 11 minutes."
        },
        {
          "text": "5 minutes",
          "feedback": "The flat part runs from 5 to 11 minutes."
        },
        {
          "text": "11 minutes",
          "feedback": "That's when it ends."
        }
      ],
      "figure": {
        "alt": "Cooling curve of a liquid: temperature falls from 90 °C to 54 °C (0–5 min), stays at 54 °C (5–11 min), then falls to 30 °C at 16 min.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / min",
              "max": 16,
              "ticks": [
                0,
                4,
                8,
                12,
                16
              ]
            },
            "y": {
              "label": "temperature / °C",
              "max": 100,
              "ticks": [
                0,
                20,
                40,
                60,
                80,
                100
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    90
                  ],
                  [
                    5,
                    54
                  ],
                  [
                    11,
                    54
                  ],
                  [
                    16,
                    30
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "melting-boiling-evaporation.p-def-solidification",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Describe solidification in terms of particles.",
      "modelAnswer": "The particles lose energy and slow down until the forces between them hold them in fixed positions in a regular arrangement.",
      "form": "definition"
    },
    {
      "id": "melting-boiling-evaporation.p-short-alcohol",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why your skin feels cold when alcohol is wiped on it.",
      "modelAnswer": "The more-energetic alcohol particles escape, so the remaining alcohol cools.\nEnergy flows from the warmer skin into the cooler alcohol, so the skin cools.",
      "form": "short",
      "extended": true
    },
    {
      "id": "melting-boiling-evaporation.p-desc-factors",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** describe and explain how temperature, surface area and air movement affect the rate of evaporation.",
      "modelAnswer": "A higher temperature means more particles have enough energy to escape, so evaporation is faster.\nA larger surface area means more particles are at the surface and able to escape.\nAir movement carries vapour away, so fewer particles return to the liquid.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "melting-boiling-evaporation.p-x-boil-reading",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student measures the boiling point of tap water as 100.5 °C. What is the most likely reason it is above 100 °C?",
      "options": [
        {
          "text": "Dissolved impurities (such as salts) in the water",
          "correct": true,
          "feedback": "Yes. Impurities raise the boiling point."
        },
        {
          "text": "The flame was too hot",
          "feedback": "Boiling water stays at its boiling point."
        },
        {
          "text": "The water was evaporating",
          "feedback": "That doesn't raise the boiling point."
        },
        {
          "text": "The water was too deep",
          "feedback": "Depth isn't the reason."
        }
      ],
      "form": "practical"
    },
    {
      "id": "melting-boiling-evaporation.p-d-sketch-solid",
      "kind": "sketch",
      "marks": 3,
      "level": "difficult",
      "question": "A liquid wax at 80 °C cools. It reaches its freezing point, 55 °C, at 5 min, solidifies until 12 min, then the solid cools to 30 °C by 20 min. Sketch its cooling curve.",
      "x": {
        "label": "time / min",
        "max": 20,
        "ticks": [
          0,
          5,
          10,
          15,
          20
        ]
      },
      "y": {
        "label": "temperature / °C",
        "max": 90,
        "ticks": [
          0,
          30,
          60,
          90
        ]
      },
      "segments": [
        {
          "from": 0,
          "to": 4.7,
          "shape": "fall",
          "label": "Liquid cooling to 55 °C"
        },
        {
          "from": 5.4,
          "to": 11.6,
          "shape": "flat",
          "label": "Flat at 55 °C while solidifying"
        },
        {
          "from": 12.4,
          "to": 20,
          "shape": "fall",
          "label": "Solid cooling"
        }
      ],
      "model": [
        [
          0,
          80
        ],
        [
          5,
          55
        ],
        [
          12,
          55
        ],
        [
          20,
          30
        ]
      ],
      "explanation": "Temperature falls, stays at the freezing point while it solidifies (releasing energy), then falls again.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 80,
          "tolX": 1,
          "tolY": 6,
          "label": "Starts at 80 °C"
        },
        {
          "x": 8.5,
          "y": 55,
          "tolX": 2,
          "tolY": 5,
          "label": "Flat at 55 °C"
        }
      ]
    },
    {
      "id": "melting-boiling-evaporation.p-d-cool-start",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "From the cooling curve, at what temperature does the substance solidify?",
      "options": [
        {
          "text": "54 °C",
          "correct": true,
          "feedback": "Yes. The temperature of the flat part."
        },
        {
          "text": "30 °C",
          "feedback": "That's the final temperature."
        },
        {
          "text": "5 °C",
          "feedback": "Read the temperature axis, not the time."
        },
        {
          "text": "90 °C",
          "feedback": "That's the starting temperature."
        }
      ],
      "figure": {
        "alt": "Cooling curve of a liquid: temperature falls from 90 °C to 54 °C (0–5 min), stays at 54 °C (5–11 min), then falls to 30 °C at 16 min.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / min",
              "max": 16,
              "ticks": [
                0,
                4,
                8,
                12,
                16
              ]
            },
            "y": {
              "label": "temperature / °C",
              "max": 100,
              "ticks": [
                0,
                20,
                40,
                60,
                80,
                100
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    90
                  ],
                  [
                    5,
                    54
                  ],
                  [
                    11,
                    54
                  ],
                  [
                    16,
                    30
                  ]
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "melting-boiling-evaporation.p-st-cooler",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** in hot countries, water is kept cool in unglazed clay pots. Water seeps through the clay and evaporates from the outside.",
      "parts": [
        {
          "kind": "written",
          "id": "melting-boiling-evaporation.p-st-cooler-1",
          "question": "Explain how the evaporation cools the water inside.",
          "modelAnswer": "The more-energetic water particles escape from the pot's surface, so the water there cools.\nEnergy flows from the water inside to the cooler outer surface.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "melting-boiling-evaporation.p-st-cooler-2",
          "question": "Explain why the pot works better in a breeze.",
          "modelAnswer": "Moving air carries the vapour away, increasing the rate of evaporation.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "melting-boiling-evaporation.p-st-cooler-3",
          "question": "Explain why the pot works less well on a humid day.",
          "modelAnswer": "The air already holds a lot of water vapour, so evaporation is slower.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "melting-boiling-evaporation.p-st-cooler-4",
          "question": "State two differences between evaporation and boiling.",
          "modelAnswer": "Evaporation happens at any temperature; boiling only at the boiling point.\nEvaporation happens at the surface; boiling throughout the liquid.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
