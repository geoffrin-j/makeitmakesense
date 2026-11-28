import type { Topic } from "../../schema";

export const thermalRadiation: Topic = {
  id: "thermal-radiation",
  title: "Thermal radiation",
  summary: "The Sun warms your face across 150 million km of empty space. Infrared radiation, how surface colour and texture change emission and absorption, and (Extended) Earth's energy balance.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Space between the Sun and the Earth is almost a perfect vacuum: no particles. Yet sunlight warms your face."],
      question: {
        kind: "mcq",
        id: "thermal-radiation.sun",
        question: "How does the energy cross empty space?",
        options: [
          { text: "As electromagnetic radiation, which needs no medium", correct: true, feedback: "Yes. Conduction and convection need particles; radiation doesn't." },
          { text: "By convection", feedback: "Convection needs a liquid or gas to move." },
          { text: "By conduction", feedback: "Conduction needs particles to pass energy on." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Thermal radiation** is **infrared radiation**, part of the electromagnetic spectrum. **All objects emit** infrared radiation; the hotter they are, the more they emit.",
        "Because it is a wave, not moving particles, thermal radiation **does not need a medium**: it can travel through a vacuum.",
      ],
    },
    {
      type: "name-it",
      term: "Surfaces and infrared radiation",
      statement: "Dull black surfaces are the best emitters and the best absorbers of infrared radiation. Shiny white or silver surfaces are the worst emitters and absorbers, and the best reflectors.",
    },
    {
      type: "visual",
      visual: "radiation-surfaces",
      caption: "Choose a surface and switch between emitting (a hot can cooling) and absorbing (a cold can under a lamp). Compare the rates.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "thermal-radiation.tank",
        question: "Which colour should a solar water-heating panel be painted?",
        options: [
          { text: "Dull black, to absorb as much infrared radiation as possible", correct: true, feedback: "Yes." },
          { text: "Shiny silver, to keep the water hot", feedback: "Shiny surfaces reflect radiation; the panel needs to absorb it." },
          { text: "White, to look clean", feedback: "White reflects radiation; black absorbs it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended: experiments.** For emitters, use a Leslie cube: a metal cube with four faces (dull black, shiny black, dull white, shiny silver), filled with hot water. Hold an infrared detector (or thermometer with a blackened bulb) the same distance from each face. The dull black face gives the highest reading. For absorbers, put a heater midway between a dull black plate and a shiny plate, each with a coin stuck on the back with wax: the wax on the black plate melts first.",
        "**Extended:** the rate of emission increases with the **surface temperature** and the **surface area** of the object.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a cup of coffee sits at a constant 85 °C on a heated plate."],
      question: {
        kind: "mcq",
        id: "thermal-radiation.balance",
        question: "What must be true for its temperature to stay constant?",
        options: [
          { text: "It receives energy at the same rate as it transfers energy away", correct: true, feedback: "Yes. If it received energy faster, it would warm up; slower, it would cool down." },
          { text: "It stops emitting radiation", feedback: "All objects emit infrared radiation all the time." },
          { text: "It receives no energy", feedback: "Then it would cool down." },
          { text: "It emits more energy than it receives", feedback: "Then its temperature would fall." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended: the Earth.** The Earth's temperature depends on the balance between the radiation it receives from the Sun and the radiation emitted from its surface back into space. Greenhouse gases absorb some of the infrared emitted by the surface and re-emit it, some back towards the Earth, so less escapes; if more is trapped, the balance shifts and the Earth warms until a new balance is reached. Clouds, ice and land use also change how much is reflected and absorbed.",
      ],
    },
    {
      type: "explain-it",
      id: "thermal-radiation.teach",
      prompt: "Teach it: explain why houses in hot countries are often painted white, and why a teapot might be shiny.",
      modelAnswer:
        "White surfaces are poor absorbers and good reflectors of infrared radiation, so a white house absorbs less of the Sun's radiation and stays cooler inside. A shiny teapot is a poor emitter of infrared radiation, so it loses energy by radiation more slowly and keeps the tea hot for longer.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "thermal-radiation.exam-vacuum",
          question: "Which method of thermal energy transfer can take place through a vacuum?",
          options: [
            { text: "Radiation", correct: true, feedback: "Yes." },
            { text: "Conduction", feedback: "Conduction needs particles." },
            { text: "Convection", feedback: "Convection needs a fluid." },
            { text: "None of them", feedback: "Radiation can." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "thermal-radiation.exam-surface",
          question: "Describe the effect of surface colour and texture on the absorption of infrared radiation. [2]",
          modelAnswer: "Dull (matt) black surfaces are the best absorbers of infrared radiation.\nShiny white or silver surfaces are the worst absorbers (they reflect it).",
        },
        {
          format: "structured",
          kind: "written",
          id: "thermal-radiation.exam-factors",
          question: "**Extended:** state two factors that affect the rate at which an object emits radiation. [2]",
          modelAnswer: "The temperature of the surface: hotter surfaces emit at a greater rate.\nThe surface area: a larger area emits at a greater rate (and the colour and texture of the surface).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Thermal radiation", meaning: "Infrared radiation, emitted by all objects; needs no medium." }],
      points: [
        "Dull black: best emitter and absorber. Shiny white/silver: worst emitter and absorber, best reflector.",
        "Extended: constant temperature means energy received = energy transferred away; received faster → warms, slower → cools.",
        "Extended: Earth's temperature depends on the balance of incoming solar radiation and radiation emitted from the surface.",
        "Extended: Leslie cube (emitters); wax-and-coin plates (absorbers).",
        "Extended: rate of emission increases with surface temperature and surface area.",
      ],
      mistakes: [
        "Don't say only hot objects emit radiation: all objects do.",
        "Don't mix up emitter and absorber: dull black is best at both.",
      ],
      examTips: [
        "Name colour AND texture: \"dull black\", \"shiny white\".",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "thermal-radiation.p-type",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Thermal radiation is mainly…",
      "options": [
        {
          "text": "ultraviolet radiation",
          "feedback": "Thermal radiation is infrared."
        },
        {
          "text": "sound waves",
          "feedback": "Sound needs a medium."
        },
        {
          "text": "infrared radiation",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "moving particles",
          "feedback": "It's an electromagnetic wave."
        }
      ]
    },
    {
      "id": "thermal-radiation.p-vacuum",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which method can transfer thermal energy through a vacuum?",
      "options": [
        {
          "text": "Radiation",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "All three",
          "feedback": "Only radiation."
        },
        {
          "text": "Conduction",
          "feedback": "Needs particles."
        },
        {
          "text": "Convection",
          "feedback": "Needs a fluid."
        }
      ]
    },
    {
      "id": "thermal-radiation.p-best-absorber",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which surface is the best absorber of infrared radiation?",
      "options": [
        {
          "text": "Dull white",
          "feedback": "Black absorbs better."
        },
        {
          "text": "Shiny silver",
          "feedback": "It reflects most radiation."
        },
        {
          "text": "Shiny white",
          "feedback": "It reflects most radiation."
        },
        {
          "text": "Dull black",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "thermal-radiation.p-emit-all",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which objects emit infrared radiation?",
      "options": [
        {
          "text": "Only the Sun",
          "feedback": "All objects emit."
        },
        {
          "text": "Only black objects",
          "feedback": "All objects emit."
        },
        {
          "text": "Only very hot objects",
          "feedback": "All objects emit some."
        },
        {
          "text": "All objects",
          "correct": true,
          "feedback": "Yes. Hotter ones emit more."
        }
      ]
    },
    {
      "id": "thermal-radiation.p-white-house",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why are houses in hot countries often painted white?",
      "options": [
        {
          "text": "White surfaces reflect infrared radiation, so the house absorbs less",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "White is a good conductor",
          "feedback": "It's about radiation."
        },
        {
          "text": "White paint is cheaper",
          "feedback": "It's about reflecting radiation."
        },
        {
          "text": "White absorbs more radiation",
          "feedback": "It absorbs less."
        }
      ]
    },
    {
      "id": "thermal-radiation.p-def-radiation",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what thermal radiation is.",
      "modelAnswer": "Infrared radiation (an electromagnetic wave) emitted by all objects.",
      "form": "definition"
    },
    {
      "id": "thermal-radiation.p-short-sun",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why energy from the Sun reaches the Earth by radiation, not by conduction or convection.",
      "modelAnswer": "Space is (almost) a vacuum, with no particles.\nConduction and convection need particles, but radiation does not need a medium.",
      "form": "short"
    },
    {
      "id": "thermal-radiation.p-desc-surfaces",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how the colour and texture of a surface affect its emission and absorption of infrared radiation.",
      "modelAnswer": "Dull black surfaces are the best emitters of infrared radiation.\nDull black surfaces are also the best absorbers.\nShiny white or silver surfaces are the worst emitters and absorbers, and the best reflectors.",
      "form": "descriptive"
    },
    {
      "id": "thermal-radiation.p-x-thermo",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A can of water is left under a lamp. Read the thermometer.",
      "answer": 34,
      "tolerance": 0.6,
      "explanation": "The column is 4 small marks above 30 °C: 34 °C.",
      "form": "practical",
      "unit": "°C",
      "units": [
        "C",
        "oC"
      ],
      "decimals": 0,
      "figure": {
        "alt": "A thermometer scaled from 20 °C to 50 °C, with a mark every 1 °C and numbers every 10 °C. The top of the liquid column is at 34 °C.",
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
                    112.0
                  ],
                  [
                    93,
                    112.0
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
                "text": "20",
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
                "text": "30",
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
                "text": "40",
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
                "text": "50",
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
      "id": "thermal-radiation.p-x-same",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Two cans, one black and one shiny, are filled with hot water to compare cooling. What must be the same?",
      "options": [
        {
          "text": "The final temperatures",
          "feedback": "That's what is measured."
        },
        {
          "text": "Nothing",
          "feedback": "Other factors must be kept the same."
        },
        {
          "text": "The colour of the cans",
          "feedback": "That's what is being tested."
        },
        {
          "text": "The volume and starting temperature of the water",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "thermal-radiation.p-d-sketch-cool",
      "kind": "sketch",
      "marks": 3,
      "level": "easy",
      "question": "A can of hot water at 80 °C is left to cool in a room at 20 °C for 30 minutes. Sketch its temperature against time.",
      "x": {
        "label": "time / min",
        "max": 30,
        "ticks": [
          0,
          10,
          20,
          30
        ]
      },
      "y": {
        "label": "temperature / °C",
        "max": 90,
        "ticks": [
          0,
          20,
          40,
          60,
          80
        ]
      },
      "segments": [
        {
          "from": 0,
          "to": 29,
          "shape": "fall-flattening",
          "label": "Temperature falls, quickly at first then more slowly"
        }
      ],
      "model": [
        [
          0,
          80
        ],
        [
          5,
          62
        ],
        [
          10,
          49
        ],
        [
          15,
          40
        ],
        [
          20,
          34
        ],
        [
          25,
          30
        ],
        [
          30,
          27
        ]
      ],
      "explanation": "The hotter the water compared with the room, the faster it loses energy, so the curve falls steeply at first and then levels off towards room temperature.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 80,
          "tolX": 1.5,
          "tolY": 7,
          "label": "Starts at 80 °C"
        }
      ],
      "modelSmooth": true
    },
    {
      "id": "thermal-radiation.p-d-cans",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The graph shows two identical cans of hot water cooling. One is dull black and one is shiny silver. Which is the dull black can?",
      "options": [
        {
          "text": "Both",
          "feedback": "They cool at different rates."
        },
        {
          "text": "Neither",
          "feedback": "X is black."
        },
        {
          "text": "X",
          "correct": true,
          "feedback": "Yes. It cools faster, because dull black is the better emitter."
        },
        {
          "text": "Y",
          "feedback": "Y cools more slowly: the shiny can."
        }
      ],
      "figure": {
        "alt": "Cooling curves for two identical cans of hot water, X and Y, starting at 80 °C. Can X falls to 42 °C after 20 min; can Y falls only to 58 °C.",
        "panels": [
          {
            "type": "graph",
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
                20,
                40,
                60,
                80
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    80
                  ],
                  [
                    5,
                    66
                  ],
                  [
                    10,
                    55
                  ],
                  [
                    15,
                    48
                  ],
                  [
                    20,
                    42
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    0,
                    80
                  ],
                  [
                    5,
                    74
                  ],
                  [
                    10,
                    68
                  ],
                  [
                    15,
                    63
                  ],
                  [
                    20,
                    58
                  ]
                ],
                "smooth": true,
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  19,
                  37
                ],
                "text": "X",
                "anchor": "end"
              },
              {
                "at": [
                  19,
                  63
                ],
                "text": "Y",
                "anchor": "end"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "thermal-radiation.p-st-solar",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A solar water heater has pipes on the roof.",
      "parts": [
        {
          "kind": "written",
          "id": "thermal-radiation.p-st-solar-1",
          "question": "State the best colour and texture for the pipes, and explain why.",
          "modelAnswer": "The pipes should be dull black.\nIt is the best absorber of infrared radiation from the Sun.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "thermal-radiation.p-st-solar-2",
          "question": "Name the method by which energy reaches the pipes from the Sun.",
          "modelAnswer": "Radiation.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "thermal-radiation.p-st-solar-3",
          "question": "Explain why the hot-water tank inside the house is often covered in a shiny jacket.",
          "modelAnswer": "Shiny surfaces are poor emitters, so less energy is lost by radiation.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "thermal-radiation.p-shiny-teapot",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why does a shiny teapot keep tea hot longer than a dull black one?",
      "options": [
        {
          "text": "Black teapots are thinner",
          "feedback": "Colour and texture affect emission."
        },
        {
          "text": "Shiny surfaces absorb more radiation",
          "feedback": "They absorb less."
        },
        {
          "text": "Shiny surfaces are good conductors",
          "feedback": "It's about radiation."
        },
        {
          "text": "Shiny surfaces are poor emitters of infrared radiation",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "thermal-radiation.p-leslie",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** an infrared detector is placed in front of each face of a Leslie cube full of hot water. Which face gives the highest reading?",
      "options": [
        {
          "text": "Dull black",
          "correct": true,
          "feedback": "Yes. The best emitter."
        },
        {
          "text": "Dull white",
          "feedback": "Less than dull black."
        },
        {
          "text": "Shiny silver",
          "feedback": "The worst emitter."
        },
        {
          "text": "All faces read the same",
          "feedback": "Surface affects emission."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-radiation.p-balance",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** an object receives energy faster than it transfers energy away. What happens?",
      "options": [
        {
          "text": "Its temperature rises",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Its temperature falls",
          "feedback": "It's gaining energy."
        },
        {
          "text": "It stops emitting radiation",
          "feedback": "It keeps emitting."
        },
        {
          "text": "Its temperature stays constant",
          "feedback": "Only if the rates are equal."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-radiation.p-area",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** two objects at the same temperature and with the same surface have different surface areas. Which emits radiation at the greater rate?",
      "options": [
        {
          "text": "The one with the larger surface area",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Both the same",
          "feedback": "Area affects the rate."
        },
        {
          "text": "The one with the smaller surface area",
          "feedback": "Larger area emits more."
        },
        {
          "text": "Neither emits",
          "feedback": "All objects emit."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-radiation.p-hotter-emit",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** how does the rate of emission of radiation change as an object's surface temperature increases?",
      "options": [
        {
          "text": "It decreases",
          "feedback": "Hotter objects emit more."
        },
        {
          "text": "It stays the same",
          "feedback": "It increases."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It becomes zero",
          "feedback": "It increases."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-radiation.p-def-medium",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State why thermal radiation can travel through a vacuum.",
      "modelAnswer": "It is an electromagnetic wave, so it does not need a medium (particles) to travel.",
      "form": "definition"
    },
    {
      "id": "thermal-radiation.p-short-constant",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** an object is at a constant temperature. State what this tells you about the energy it receives and the energy it transfers away.",
      "modelAnswer": "It transfers energy away at the same rate as it receives energy.\nIf it received energy faster it would warm up; if slower it would cool down.",
      "form": "short",
      "extended": true
    },
    {
      "id": "thermal-radiation.p-calc-balance",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a solar panel receives 600 W from the Sun and transfers 450 W to its surroundings. Calculate the rate at which it gains energy, and the energy it gains in 2.0 minutes.",
      "modelAnswer": "Net rate = 600 − 450 = 150 W.\nEnergy = 150 × 120 = 18 000 J.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Net rate of gaining energy",
            "value": 150.0,
            "unit": "W"
          },
          {
            "label": "Energy gained in 2.0 minutes",
            "value": 18000.0,
            "unit": "J",
            "ecf": "a1 * 120"
          }
        ]
      }
    },
    {
      "id": "thermal-radiation.p-desc-absorb",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "**Extended:** describe an experiment to show that a dull black surface is a better absorber of infrared radiation than a shiny surface.",
      "modelAnswer": "Fix a coin with wax to the back of a dull black metal plate and to the back of a shiny plate.\nPlace a heater midway between the two plates, so each receives the same radiation.\nTime how long each coin takes to fall as the wax melts.\nThe coin on the dull black plate falls first, showing it absorbs better.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "thermal-radiation.p-x-ir",
      "kind": "numeric",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** an infrared detector reads 42 units at the dull black face of a Leslie cube and 9 units at the shiny face. How many times larger is the black face's reading? Give 2 significant figures.",
      "answer": 4.7,
      "tolerance": 0.05,
      "explanation": "42 ÷ 9 = 4.67, which is 4.7 to 2 significant figures.",
      "form": "practical",
      "sigFigs": [
        2,
        2
      ],
      "extended": true
    },
    {
      "id": "thermal-radiation.p-x-lamp-plot",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A dull black can of water is placed under a lamp. Plot temperature against time for the first 5 minutes, draw the line of best fit and find its gradient.",
      "points": [
        [
          0,
          20.0
        ],
        [
          1,
          21.6
        ],
        [
          2,
          23.1
        ],
        [
          3,
          24.7
        ],
        [
          4,
          26.2
        ],
        [
          5,
          27.8
        ]
      ],
      "x": {
        "label": "time / min",
        "max": 5,
        "step": 1
      },
      "y": {
        "label": "temperature / °C",
        "max": 30,
        "step": 2,
        "min": 18
      },
      "gradientMeaning": "the rate of temperature rise",
      "explanation": "The temperature rises at a steady rate of about 1.55 °C per minute at the start. A shiny can would give a smaller gradient, because it absorbs less of the lamp's radiation.",
      "form": "practical",
      "table": [
        [
          "0",
          "20.0"
        ],
        [
          "1",
          "21.6"
        ],
        [
          "2",
          "23.1"
        ],
        [
          "3",
          "24.7"
        ],
        [
          "4",
          "26.2"
        ],
        [
          "5",
          "27.8"
        ]
      ],
      "gradientUnit": "°C/min"
    },
    {
      "id": "thermal-radiation.p-x-detector",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the Leslie cube experiment, why must the detector be the same distance from each face?",
      "options": [
        {
          "text": "It doesn't matter",
          "feedback": "It does."
        },
        {
          "text": "To keep the water hot",
          "feedback": "It's for a fair comparison."
        },
        {
          "text": "So the cube doesn't move",
          "feedback": "Distance affects the reading."
        },
        {
          "text": "The reading depends on distance as well as on the surface",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "thermal-radiation.p-d-sketch-lamp",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** a cold can at 15 °C is placed under a lamp. It warms up until it reaches a steady 45 °C after about 25 minutes. Sketch its temperature for 30 minutes.",
      "x": {
        "label": "time / min",
        "max": 30,
        "ticks": [
          0,
          10,
          20,
          30
        ]
      },
      "y": {
        "label": "temperature / °C",
        "max": 50,
        "ticks": [
          0,
          10,
          20,
          30,
          40,
          50
        ]
      },
      "segments": [
        {
          "from": 0,
          "to": 22,
          "shape": "rise-flattening",
          "label": "Temperature rises, quickly at first, then more slowly"
        },
        {
          "from": 25,
          "to": 30,
          "shape": "flat",
          "label": "Steady at 45 °C: energy received = energy transferred away"
        }
      ],
      "model": [
        [
          0,
          15
        ],
        [
          5,
          30
        ],
        [
          10,
          38
        ],
        [
          15,
          42
        ],
        [
          20,
          44
        ],
        [
          25,
          45
        ],
        [
          30,
          45
        ]
      ],
      "explanation": "As the can warms it transfers energy away faster, so its temperature rises more slowly, until it transfers energy away as fast as it receives it and stays constant.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 15,
          "tolX": 1.5,
          "tolY": 4,
          "label": "Starts at 15 °C"
        }
      ],
      "modelSmooth": true,
      "extended": true
    },
    {
      "id": "thermal-radiation.p-d-cans-2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "From the graph, by how much did can X's temperature fall in the first 10 minutes?",
      "options": [
        {
          "text": "12 °C",
          "feedback": "That's can Y's fall."
        },
        {
          "text": "55 °C",
          "feedback": "That's its temperature at 10 min."
        },
        {
          "text": "25 °C",
          "correct": true,
          "feedback": "Yes. 80 − 55 = 25 °C."
        },
        {
          "text": "38 °C",
          "feedback": "Read the graph at 10 min: 55 °C."
        }
      ],
      "figure": {
        "alt": "Cooling curves for two identical cans of hot water, X and Y, starting at 80 °C. Can X falls to 42 °C after 20 min; can Y falls only to 58 °C.",
        "panels": [
          {
            "type": "graph",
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
                20,
                40,
                60,
                80
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    80
                  ],
                  [
                    5,
                    66
                  ],
                  [
                    10,
                    55
                  ],
                  [
                    15,
                    48
                  ],
                  [
                    20,
                    42
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    0,
                    80
                  ],
                  [
                    5,
                    74
                  ],
                  [
                    10,
                    68
                  ],
                  [
                    15,
                    63
                  ],
                  [
                    20,
                    58
                  ]
                ],
                "smooth": true,
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  19,
                  37
                ],
                "text": "X",
                "anchor": "end"
              },
              {
                "at": [
                  19,
                  63
                ],
                "text": "Y",
                "anchor": "end"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "thermal-radiation.p-st-emitters",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a student fills a Leslie cube with hot water and measures the infrared emitted from each face with a detector.",
      "parts": [
        {
          "kind": "written",
          "id": "thermal-radiation.p-st-emitters-1",
          "question": "State which face gives the highest reading and which the lowest.",
          "modelAnswer": "Highest: the dull black face.\nLowest: the shiny silver (or shiny white) face.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "thermal-radiation.p-st-emitters-2",
          "question": "State two things the student must keep the same.",
          "modelAnswer": "The distance from the detector to each face.\nThe temperature of the water (take readings quickly, or the same time after filling).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "thermal-radiation.p-st-emitters-3",
          "question": "State how the reading would change if hotter water were used, and why.",
          "modelAnswer": "The readings would increase, because hotter surfaces emit radiation at a greater rate.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "thermal-radiation.p-earth",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** if the Earth's surface emitted radiation at a lower rate than it absorbed it, what would happen?",
      "options": [
        {
          "text": "The Earth's temperature would rise until a new balance was reached",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nothing would change",
          "feedback": "The balance would change."
        },
        {
          "text": "Its temperature would fall",
          "feedback": "It would gain energy."
        },
        {
          "text": "It would stop receiving radiation",
          "feedback": "It still receives radiation."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-radiation.p-greenhouse",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** greenhouse gases warm the Earth because they…",
      "options": [
        {
          "text": "reflect all sunlight away",
          "feedback": "That would cool it."
        },
        {
          "text": "absorb infrared from the surface and re-emit some back, so less escapes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "stop the Sun's radiation reaching us",
          "feedback": "Most still arrives."
        },
        {
          "text": "produce energy",
          "feedback": "They don't produce energy."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-radiation.p-cold-emit",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An ice cube at −5 °C…",
      "options": [
        {
          "text": "only absorbs radiation",
          "feedback": "It emits too."
        },
        {
          "text": "emits no radiation",
          "feedback": "All objects emit."
        },
        {
          "text": "emits infrared radiation, though less than a warmer object",
          "correct": true,
          "feedback": "Yes. All objects emit."
        },
        {
          "text": "emits only visible light",
          "feedback": "It emits infrared."
        }
      ]
    },
    {
      "id": "thermal-radiation.p-survival",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why are marathon runners wrapped in shiny foil blankets after a race?",
      "options": [
        {
          "text": "Shiny surfaces emit little infrared, reducing energy loss",
          "correct": true,
          "feedback": "Yes. They also reflect body radiation back."
        },
        {
          "text": "To dry their sweat",
          "feedback": "It reduces energy loss."
        },
        {
          "text": "Foil is a good conductor of heat into the body",
          "feedback": "It reduces radiation loss."
        },
        {
          "text": "Foil absorbs sunlight",
          "feedback": "Shiny foil reflects."
        }
      ]
    },
    {
      "id": "thermal-radiation.p-same-temp",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** two identical cans, one dull black and one shiny, are left in the sun. After many hours, both reach constant temperatures. Which is hotter?",
      "options": [
        {
          "text": "Both the same",
          "feedback": "They absorb different amounts."
        },
        {
          "text": "The shiny can",
          "feedback": "It absorbs less."
        },
        {
          "text": "The black can",
          "correct": true,
          "feedback": "Yes. It absorbs more, so it reaches balance at a higher temperature."
        },
        {
          "text": "Neither reaches a constant temperature",
          "feedback": "Both reach a balance."
        }
      ],
      "extended": true
    },
    {
      "id": "thermal-radiation.p-def-balance",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state the condition for an object to stay at a constant temperature.",
      "modelAnswer": "It must transfer energy away at the same rate as it receives energy.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "thermal-radiation.p-short-earth",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain how the Earth's temperature depends on radiation.",
      "modelAnswer": "The Earth absorbs radiation from the Sun and emits infrared radiation from its surface into space.\nIts temperature stays constant if these balance; if less is emitted (e.g. more greenhouse gases), its temperature rises.",
      "form": "short",
      "extended": true
    },
    {
      "id": "thermal-radiation.p-x-lamp-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A shiny can of water is placed under a lamp. Choose suitable scales, plot temperature against time for the first 5 minutes, draw the line of best fit and find its gradient.",
      "points": [
        [
          0,
          20.0
        ],
        [
          1,
          20.7
        ],
        [
          2,
          21.3
        ],
        [
          3,
          22.0
        ],
        [
          4,
          22.6
        ],
        [
          5,
          23.3
        ]
      ],
      "x": {
        "label": "time / min",
        "max": 5,
        "step": 1
      },
      "y": {
        "label": "temperature / °C",
        "max": 24,
        "step": 1,
        "min": 19
      },
      "gradientMeaning": "the rate of temperature rise",
      "explanation": "Suitable scales use more than half the grid. The gradient, about 0.654 °C/min, is much smaller than for a dull black can, because the shiny surface reflects most of the lamp's radiation.",
      "form": "practical",
      "scaleChoices": {
        "x": [
          1,
          2,
          5
        ],
        "y": [
          0.5,
          1,
          2
        ],
        "squares": [
          5,
          5
        ]
      },
      "table": [
        [
          "0",
          "20.0"
        ],
        [
          "1",
          "20.7"
        ],
        [
          "2",
          "21.3"
        ],
        [
          "3",
          "22.0"
        ],
        [
          "4",
          "22.6"
        ],
        [
          "5",
          "23.3"
        ]
      ],
      "gradientUnit": "°C/min"
    },
    {
      "id": "thermal-radiation.p-x-drop",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A black can cools from 78.5 °C to 61.0 °C in 10 minutes. Calculate the average rate of cooling in °C per minute.",
      "answer": 1.75,
      "tolerance": 0.01,
      "explanation": "(78.5 − 61.0) ÷ 10 = 17.5 ÷ 10 = 1.75 °C per minute.",
      "form": "practical",
      "unit": "°C/min",
      "units": [
        "C/min",
        "°C per min"
      ],
      "sigFigs": [
        3,
        3
      ]
    },
    {
      "id": "thermal-radiation.p-prac-plan",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Plan an experiment to compare how quickly a dull black can and a shiny can cool down.",
      "modelAnswer": "Use two identical cans, one painted dull black and one shiny, with the same volume of hot water from the same kettle.\nPut a thermometer in each and lids on both, and place them in the same place away from draughts.\nRecord the temperature of each every minute for 15 minutes using a stopwatch.\nPlot cooling curves: the can whose temperature falls faster is the better emitter.",
      "form": "practical"
    },
    {
      "id": "thermal-radiation.p-x-lids",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a cooling experiment with black and shiny cans, why are lids put on the cans?",
      "options": [
        {
          "text": "To reduce energy loss by evaporation and convection, so radiation is compared",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To stop radiation",
          "feedback": "Lids don't stop radiation from the sides."
        },
        {
          "text": "To make the water boil",
          "feedback": "It's to make a fair test of radiation."
        },
        {
          "text": "To hold the thermometers",
          "feedback": "Mainly to reduce other losses."
        }
      ],
      "form": "practical"
    },
    {
      "id": "thermal-radiation.p-d-sketch-balance",
      "kind": "sketch",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** an electric heater starting at 20 °C is switched on. Its temperature rises until it loses energy as fast as it gains it, at 300 °C, after about 8 minutes. Sketch its temperature for 12 minutes.",
      "x": {
        "label": "time / min",
        "max": 12,
        "ticks": [
          0,
          4,
          8,
          12
        ]
      },
      "y": {
        "label": "temperature / °C",
        "max": 350,
        "ticks": [
          0,
          100,
          200,
          300
        ]
      },
      "segments": [
        {
          "from": 0,
          "to": 7,
          "shape": "rise-flattening",
          "label": "Rises quickly at first, then more slowly"
        },
        {
          "from": 8.5,
          "to": 12,
          "shape": "flat",
          "label": "Constant at 300 °C: energy in = energy out"
        }
      ],
      "model": [
        [
          0,
          20
        ],
        [
          2,
          170
        ],
        [
          4,
          250
        ],
        [
          6,
          285
        ],
        [
          8,
          298
        ],
        [
          12,
          300
        ]
      ],
      "explanation": "As it gets hotter it emits and loses energy faster, so the rise slows; when it transfers energy away at the same rate as it receives it, its temperature stays constant.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 20,
          "tolX": 1,
          "tolY": 25,
          "label": "Starts at 20 °C"
        }
      ],
      "modelSmooth": true,
      "extended": true
    },
    {
      "id": "thermal-radiation.p-d-cans-3",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The graph shows two identical cans cooling. Which statement is supported by the graph?",
      "options": [
        {
          "text": "Can X loses energy faster than can Y throughout",
          "correct": true,
          "feedback": "Yes. X's curve is always steeper."
        },
        {
          "text": "Can Y is dull black",
          "feedback": "Y cools more slowly, so it's the shiny can."
        },
        {
          "text": "Both cans lose energy at the same rate",
          "feedback": "X falls faster."
        },
        {
          "text": "The cans start at different temperatures",
          "feedback": "Both start at 80 °C."
        }
      ],
      "figure": {
        "alt": "Cooling curves for two identical cans of hot water, X and Y, starting at 80 °C. Can X falls to 42 °C after 20 min; can Y falls only to 58 °C.",
        "panels": [
          {
            "type": "graph",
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
                20,
                40,
                60,
                80
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    80
                  ],
                  [
                    5,
                    66
                  ],
                  [
                    10,
                    55
                  ],
                  [
                    15,
                    48
                  ],
                  [
                    20,
                    42
                  ]
                ],
                "smooth": true
              },
              {
                "points": [
                  [
                    0,
                    80
                  ],
                  [
                    5,
                    74
                  ],
                  [
                    10,
                    68
                  ],
                  [
                    15,
                    63
                  ],
                  [
                    20,
                    58
                  ]
                ],
                "smooth": true,
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  19,
                  37
                ],
                "text": "X",
                "anchor": "end"
              },
              {
                "at": [
                  19,
                  63
                ],
                "text": "Y",
                "anchor": "end"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "thermal-radiation.p-st-greenhouse",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a garden greenhouse gets warm inside on a sunny day.",
      "parts": [
        {
          "kind": "written",
          "id": "thermal-radiation.p-st-greenhouse-1",
          "question": "State the condition for the temperature inside to stay constant.",
          "modelAnswer": "Energy is transferred out of the greenhouse at the same rate as it is received.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "thermal-radiation.p-st-greenhouse-2",
          "question": "Explain why the temperature inside rises in the morning.",
          "modelAnswer": "The greenhouse receives energy (radiation from the Sun) faster than it transfers energy away.\nSo its internal energy and temperature increase until the rates balance.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "thermal-radiation.p-st-greenhouse-3",
          "question": "Explain why opening the vents cools the greenhouse.",
          "modelAnswer": "Warm air, which is less dense, rises out through the vents.\nCooler air flows in to replace it, so energy is removed by convection.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
