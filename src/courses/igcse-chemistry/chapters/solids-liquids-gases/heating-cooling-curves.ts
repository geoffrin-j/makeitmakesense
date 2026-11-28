import type { Topic } from "../../schema";

export const heatingCoolingCurves: Topic = {
  id: "heating-cooling-curves",
  title: "Heating and cooling curves",
  summary: "Turn the flame up under boiling water and it boils faster, but it stays at 100 °C. Extended: reading the flat parts of heating and cooling curves.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A pan of water is boiling on a cooker. You turn the flame up high."],
      question: {
        kind: "mcq",
        id: "heating-cooling-curves.flame",
        question: "What happens to the temperature of the boiling water?",
        options: [
          { text: "It stays at 100 °C; the water just boils away faster", correct: true, feedback: "Yes. While a pure liquid boils, its temperature stays at the boiling point, however hard you heat it." },
          { text: "It rises above 100 °C", feedback: "Surprisingly, no. The extra energy turns more water into steam; the temperature stays at 100 °C." },
          { text: "It drops, because steam carries heat away", feedback: "The water keeps boiling at 100 °C. Its temperature doesn't drop while it's heated." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended:** heat some ice from −20 °C at a steady rate and plot its temperature against time. That graph is a **heating curve**.",
        "It isn't a straight line. The temperature rises, then stays flat at 0 °C while the ice melts, rises again, then stays flat at 100 °C while the water boils.",
      ],
    },
    {
      type: "visual",
      visual: "heating-curve-water",
      caption: "Move the slider through the heating. Notice the two flat stretches, and what the particles are doing in each part.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "heating-cooling-curves.flat",
        question: "During a flat stretch, energy is still going in, but the temperature doesn't change. Where does that energy go?",
        options: [
          { text: "Into overcoming the forces of attraction between the particles", correct: true, feedback: "Yes. The energy changes the state instead of making the particles move faster." },
          { text: "Nowhere: the heater stops working", feedback: "The heater keeps supplying energy at a steady rate. It's used to change the state." },
          { text: "Into making the particles bigger", feedback: "Particles never get bigger. The energy is used to overcome the forces of attraction between them." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Flat parts of a heating curve",
      statement: "During a change of state the temperature stays constant. The energy supplied is used to overcome the forces of attraction between the particles, not to increase their kinetic energy. The temperature of the first flat part is the melting point; the second is the boiling point.",
    },
    {
      type: "chat",
      messages: [
        "In the sloping parts, the energy increases the particles' kinetic energy, so the temperature rises.",
        "The boiling stretch is longer than the melting stretch. Melting only loosens the particles; boiling must separate them completely, so it takes more energy.",
      ],
    },
    {
      type: "trap",
      messages: [
        "A **cooling curve** is the same idea in reverse. Molten stearic acid (a waxy solid used in candles) is left to cool and its temperature recorded every minute. The curve falls, stays flat at 69 °C for several minutes, then falls again.",
      ],
      question: {
        kind: "mcq",
        id: "heating-cooling-curves.cooling",
        question: "What is happening during the flat part at 69 °C?",
        options: [
          { text: "The stearic acid is freezing; energy is released as the particles are pulled into fixed positions, so the temperature stays constant", correct: true, feedback: "Yes. 69 °C is the freezing point (the same as the melting point). The energy given out as it freezes balances the energy lost to the room." },
          { text: "The stearic acid has stopped losing energy", feedback: "It is still losing energy to the room, but freezing releases energy at the same rate, so the temperature holds steady." },
          { text: "The stearic acid is boiling", feedback: "Cooling a liquid like this can only freeze. Boiling needs heating, at a much higher temperature." },
          { text: "The thermometer is broken", feedback: "Flat parts are real: they show a change of state." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A student heats a solid and records its temperature every minute: 20, 38, 55, 70, 79, 79, 79, 79, 92, 104 °C (from 0 to 9 minutes). Find the melting point, and how long the solid takes to melt.",
      steps: [
        "Look for the flat part: the temperature stays at 79 °C from 4 minutes to 7 minutes.",
        "That constant temperature is the melting point: 79 °C.",
        "The melting lasts from 4 to 7 minutes: 7 − 4 = 3 minutes.",
      ],
      answer: "Melting point 79 °C; melting takes about 3 minutes.",
    },
    {
      type: "explain-it",
      id: "heating-cooling-curves.teach",
      prompt: "Teach it: sketch (in words) a heating curve for ice heated from −20 °C to 120 °C, and explain why it has two flat parts.",
      modelAnswer:
        "The temperature rises from −20 °C to 0 °C, then stays flat at 0 °C while the ice melts, rises from 0 °C to 100 °C, stays flat at 100 °C while the water boils, then rises again as the steam is heated. In the flat parts the energy supplied is used to overcome the forces of attraction between the particles (to change the state), not to increase their kinetic energy, so the temperature stays constant. The boiling part is longer because more energy is needed to separate the particles completely.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "heating-cooling-curves.exam-read",
          question: "A cooling curve for a pure substance is flat at 54 °C from 6 min to 11 min. What happens during this time?",
          options: [
            { text: "The liquid freezes at its freezing point, 54 °C", correct: true, feedback: "Yes. A flat part on a cooling curve is a change of state; on cooling a liquid, that's freezing." },
            { text: "The liquid boils at 54 °C", feedback: "Boiling needs heating. On a cooling curve the liquid freezes." },
            { text: "The substance stops losing energy", feedback: "It still loses energy; freezing releases energy, so the temperature stays constant." },
            { text: "The solid melts at 54 °C", feedback: "Melting happens when you heat a solid. This is cooling, so it's freezing." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "heating-cooling-curves.exam-flat",
          question: "**Extended:** a solid is heated at a constant rate. Explain why its temperature stays the same while it melts. [2]",
          modelAnswer: "The energy supplied is used to overcome the forces of attraction between the particles.\nIt does not increase the kinetic energy of the particles, so the temperature does not rise.",
        },
        {
          format: "structured",
          kind: "written",
          id: "heating-cooling-curves.exam-boil",
          question: "**Extended:** on a heating curve for water, the flat part at 100 °C is much longer than the flat part at 0 °C. Suggest why. [2]",
          modelAnswer: "Boiling needs more energy than melting.\nIn boiling, the forces of attraction between the particles must be overcome completely so that the particles move far apart; melting only loosens the particles from fixed positions.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Heating curve", meaning: "A graph of temperature against time for a substance heated at a steady rate." },
        { term: "Cooling curve", meaning: "A graph of temperature against time for a substance left to cool." },
      ],
      points: [
        "Extended: flat parts are changes of state. On a heating curve: melting point, then boiling point. On a cooling curve: condensing, then freezing.",
        "Extended: in a flat part the energy supplied overcomes the forces of attraction between particles, so the temperature stays constant.",
        "Extended: in a sloping part the energy increases the kinetic energy of the particles, so the temperature rises.",
        "Extended: the boiling stretch is longer than the melting stretch: separating particles completely takes more energy.",
        "Extended: on cooling, the temperature stays constant while freezing because energy is released as the particles are held in fixed positions.",
      ],
      mistakes: [
        "Don't say no energy goes in during a flat part: energy goes in, but it changes the state.",
        "Don't read the melting point from a sloping part: it's the temperature of the flat part.",
      ],
      examTips: [
        "To read a melting or freezing point from a curve, quote the temperature of the flat part, with °C.",
        "Label each part of a curve with the state(s) present: solid, solid + liquid, liquid, liquid + gas, gas.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "heating-cooling-curves.p-x-thermo",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Read the temperature shown on the thermometer.",
      "answer": 23,
      "tolerance": 0.5,
      "explanation": "The top of the liquid column is 3 small marks above 20 °C, and each small mark is 1 °C, so the reading is 23 °C. Read with your eye level with the top of the column.",
      "form": "practical",
      "unit": "°C",
      "units": [
        "C",
        "oC"
      ],
      "decimals": 0,
      "figure": {
        "alt": "A thermometer scaled from 0 °C to 50 °C, with a mark every 1 °C and numbers every 10 °C. The top of the liquid column is at 23 °C.",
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
                    113.2
                  ],
                  [
                    93,
                    113.2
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
                "text": "0",
                "at": [
                  116,
                  200.0
                ]
              },
              {
                "line": [
                  98,
                  192.4,
                  104,
                  192.4
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  188.8,
                  104,
                  188.8
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  185.2,
                  104,
                  185.2
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  181.6,
                  104,
                  181.6
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  178.0,
                  108,
                  178.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  174.4,
                  104,
                  174.4
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  170.8,
                  104,
                  170.8
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  167.2,
                  104,
                  167.2
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  163.6,
                  104,
                  163.6
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  160.0,
                  112,
                  160.0
                ],
                "thin": true
              },
              {
                "text": "10",
                "at": [
                  116,
                  164.0
                ]
              },
              {
                "line": [
                  98,
                  156.4,
                  104,
                  156.4
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  152.8,
                  104,
                  152.8
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  149.2,
                  104,
                  149.2
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  145.6,
                  104,
                  145.6
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  142.0,
                  108,
                  142.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  138.4,
                  104,
                  138.4
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  134.8,
                  104,
                  134.8
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  131.2,
                  104,
                  131.2
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  127.6,
                  104,
                  127.6
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  124.0,
                  112,
                  124.0
                ],
                "thin": true
              },
              {
                "text": "20",
                "at": [
                  116,
                  128.0
                ]
              },
              {
                "line": [
                  98,
                  120.4,
                  104,
                  120.4
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  116.8,
                  104,
                  116.8
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  113.2,
                  104,
                  113.2
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  109.60000000000001,
                  104,
                  109.60000000000001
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
                  102.39999999999999,
                  104,
                  102.39999999999999
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  98.8,
                  104,
                  98.8
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  95.19999999999999,
                  104,
                  95.19999999999999
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  91.60000000000001,
                  104,
                  91.60000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  88.0,
                  112,
                  88.0
                ],
                "thin": true
              },
              {
                "text": "30",
                "at": [
                  116,
                  92.0
                ]
              },
              {
                "line": [
                  98,
                  84.4,
                  104,
                  84.4
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  80.8,
                  104,
                  80.8
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  77.19999999999999,
                  104,
                  77.19999999999999
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  73.6,
                  104,
                  73.6
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  70.00000000000001,
                  108,
                  70.00000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  66.4,
                  104,
                  66.4
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  62.80000000000001,
                  104,
                  62.80000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  59.19999999999999,
                  104,
                  59.19999999999999
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  55.599999999999994,
                  104,
                  55.599999999999994
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  52.0,
                  112,
                  52.0
                ],
                "thin": true
              },
              {
                "text": "40",
                "at": [
                  116,
                  56.0
                ]
              },
              {
                "line": [
                  98,
                  48.400000000000006,
                  104,
                  48.400000000000006
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  44.80000000000001,
                  104,
                  44.80000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  41.19999999999999,
                  104,
                  41.19999999999999
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  37.599999999999994,
                  104,
                  37.599999999999994
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  34.0,
                  108,
                  34.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  30.400000000000006,
                  104,
                  30.400000000000006
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  26.80000000000001,
                  104,
                  26.80000000000001
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  23.200000000000017,
                  104,
                  23.200000000000017
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  19.599999999999994,
                  104,
                  19.599999999999994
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
      "id": "heating-cooling-curves.p-prac-apparatus",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A student wants to find the melting point of a solid by heating it in a water bath and taking readings every minute. Name two measuring instruments she needs.",
      "modelAnswer": "A thermometer, to measure the temperature.\nA stopwatch (or clock), to time each minute.",
      "form": "practical"
    },
    {
      "id": "heating-cooling-curves.p-x-heading",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student records the temperature of a liquid every minute in a table. Which is the best heading for the temperature column?",
      "options": [
        {
          "text": "temp in degrees / minute",
          "feedback": "That mixes in the time unit. Give the quantity and its unit: temperature / °C."
        },
        {
          "text": "temperature / °C",
          "correct": true,
          "feedback": "Yes. The quantity, a solidus, then the unit: this is the Cambridge convention."
        },
        {
          "text": "°C",
          "feedback": "A heading needs the quantity as well as the unit."
        },
        {
          "text": "temperature",
          "feedback": "The unit is missing: it belongs in the heading."
        }
      ],
      "form": "practical"
    },
    {
      "id": "heating-cooling-curves.p-read-flat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the heating curve shows water heated at a steady rate. At which point is the water boiling?",
      "options": [
        {
          "text": "S",
          "correct": true,
          "feedback": "Yes. S is on the flat part at 100 °C: the boiling point."
        },
        {
          "text": "P",
          "feedback": "P is on the first slope: ice warming up."
        },
        {
          "text": "Q",
          "feedback": "Q is on the flat part at 0 °C: the ice is melting."
        },
        {
          "text": "R",
          "feedback": "R is on a slope: liquid water warming up."
        }
      ],
      "figure": {
        "alt": "Heating curve for water, heated at a steady rate: temperature rises from −20 °C to 0 °C (0 to 2 min), is flat at 0 °C (2 to 6 min), rises to 100 °C (6 to 11 min), is flat at 100 °C (11 to 21 min), then rises to 120 °C (21 to 23 min). Points P (1 min), Q (4 min), R (8 min), S (16 min) are marked.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / min",
              "max": 23,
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
              "max": 130,
              "ticks": [
                -20,
                0,
                20,
                40,
                60,
                80,
                100,
                120
              ],
              "min": -30
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    -20
                  ],
                  [
                    2,
                    0
                  ],
                  [
                    6,
                    0
                  ],
                  [
                    11,
                    100
                  ],
                  [
                    21,
                    100
                  ],
                  [
                    23,
                    120
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  1,
                  -2
                ],
                "text": "P"
              },
              {
                "at": [
                  4,
                  8
                ],
                "text": "Q"
              },
              {
                "at": [
                  8,
                  52
                ],
                "text": "R"
              },
              {
                "at": [
                  16,
                  108
                ],
                "text": "S"
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "heating-cooling-curves.p-states-q",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which state or states are present at point Q on the heating curve for water?",
      "options": [
        {
          "text": "liquid and gas",
          "feedback": "That's the flat part at 100 °C (S)."
        },
        {
          "text": "liquid only",
          "feedback": "Liquid only is the slope from 0 °C to 100 °C (R)."
        },
        {
          "text": "solid only",
          "feedback": "Solid only is the first slope (P). At Q the ice is melting."
        },
        {
          "text": "solid and liquid",
          "correct": true,
          "feedback": "Yes. Q is on the flat part at 0 °C, while the ice melts: ice and water together."
        }
      ],
      "figure": {
        "alt": "Heating curve for water, heated at a steady rate: temperature rises from −20 °C to 0 °C (0 to 2 min), is flat at 0 °C (2 to 6 min), rises to 100 °C (6 to 11 min), is flat at 100 °C (11 to 21 min), then rises to 120 °C (21 to 23 min). Points P (1 min), Q (4 min), R (8 min), S (16 min) are marked.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / min",
              "max": 23,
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
              "max": 130,
              "ticks": [
                -20,
                0,
                20,
                40,
                60,
                80,
                100,
                120
              ],
              "min": -30
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    -20
                  ],
                  [
                    2,
                    0
                  ],
                  [
                    6,
                    0
                  ],
                  [
                    11,
                    100
                  ],
                  [
                    21,
                    100
                  ],
                  [
                    23,
                    120
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  1,
                  -2
                ],
                "text": "P"
              },
              {
                "at": [
                  4,
                  8
                ],
                "text": "Q"
              },
              {
                "at": [
                  8,
                  52
                ],
                "text": "R"
              },
              {
                "at": [
                  16,
                  108
                ],
                "text": "S"
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "heating-cooling-curves.p-calc-time-melt",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A student heats a solid and records its temperature every minute: 22, 41, 58, 66, 66, 66, 66, 66, 80, 93 °C (at 0, 1, 2 … 9 minutes). Calculate how long the solid takes to melt.",
      "modelAnswer": "The temperature stays at 66 °C from 3 minutes to 7 minutes.\nTime taken to melt = 7 − 3 = 4 minutes.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Time to melt",
            "value": 4.0,
            "unit": "min"
          }
        ],
        "method": [
          {
            "text": "Finds the flat part (66 °C from 3 to 7 minutes): 7 − 3",
            "sub": "7-3"
          }
        ]
      }
    },
    {
      "id": "heating-cooling-curves.p-calc-rate-rise",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A beaker of water is heated steadily. Its temperature rises from 24 °C to 60 °C in 9.0 minutes. Calculate the average rate of temperature rise, in °C per minute.",
      "modelAnswer": "Rise in temperature = 60 − 24 = 36 °C.\nRate = 36 ÷ 9.0, so the temperature rises by 4.0 °C per minute.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Rate of temperature rise",
            "value": 4.0,
            "unit": "°C/min",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Rise in temperature = 60 − 24 = 36 °C",
            "sub": "60-24",
            "value": 36.0
          }
        ]
      }
    },
    {
      "id": "heating-cooling-curves.p-x-thermo-2",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "Read the temperature shown on the thermometer, to the nearest 0.5 °C.",
      "answer": 78.5,
      "tolerance": 0.3,
      "explanation": "The column is between 78 °C and 79 °C, halfway: 78.5 °C. Each small mark is 1 °C, so estimating to half a mark gives 0.5 °C precision.",
      "form": "practical",
      "unit": "°C",
      "units": [
        "C",
        "oC"
      ],
      "decimals": 1,
      "figure": {
        "alt": "A thermometer scaled from 70 °C to 90 °C, with a mark every 1 °C and numbers every 5 °C. The top of the liquid column is at 78.5 °C.",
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
                    119.5
                  ],
                  [
                    93,
                    119.5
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
                "text": "70",
                "at": [
                  116,
                  200.0
                ]
              },
              {
                "line": [
                  98,
                  187.0,
                  104,
                  187.0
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
                  169.0,
                  104,
                  169.0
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
                  151.0,
                  112,
                  151.0
                ],
                "thin": true
              },
              {
                "text": "75",
                "at": [
                  116,
                  155.0
                ]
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
                  133.0,
                  104,
                  133.0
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
                  115.0,
                  104,
                  115.0
                ],
                "thin": true
              },
              {
                "line": [
                  98,
                  106.0,
                  112,
                  106.0
                ],
                "thin": true
              },
              {
                "text": "80",
                "at": [
                  116,
                  110.0
                ]
              },
              {
                "line": [
                  98,
                  96.99999999999999,
                  104,
                  96.99999999999999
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
                  79.0,
                  104,
                  79.0
                ],
                "thin": true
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
                  61.0,
                  112,
                  61.0
                ],
                "thin": true
              },
              {
                "text": "85",
                "at": [
                  116,
                  65.0
                ]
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
                  43.0,
                  104,
                  43.0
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
                  25.0,
                  104,
                  25.0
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
                "text": "90",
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
      "id": "heating-cooling-curves.p-prac-water-bath",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A student finds the melting point of a solid by heating it in a test-tube in a beaker of water. Give two reasons for using a water bath rather than heating the test-tube directly in a flame.",
      "modelAnswer": "The water bath heats the solid slowly and evenly, so the melting point can be read accurately.\nIt is safer: the solid will not overheat, catch fire or spit out of the tube (the water cannot rise above 100 °C).",
      "form": "practical"
    },
    {
      "id": "heating-cooling-curves.p-prac-stir",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student heats a beaker of crushed ice and records the temperature every 30 seconds. Suggest three things she should do to get reliable readings.",
      "modelAnswer": "Stir the ice (and water) so the temperature is the same all through it.\nKeep the thermometer bulb in the middle of the ice, not touching the bottom of the beaker.\nRead the thermometer with her eye level with the top of the column, at exactly each 30 s interval.",
      "form": "practical"
    },
    {
      "id": "heating-cooling-curves.p-d-sketch-water",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** ice at −20 °C is heated at a steady rate. It warms to 0 °C in 2 minutes, melts for the next 4 minutes, warms to 100 °C over 5 minutes, then boils. Sketch the heating curve for the first 15 minutes.",
      "x": {
        "label": "time / min",
        "max": 15,
        "ticks": [
          0,
          5,
          10,
          15
        ]
      },
      "y": {
        "label": "temperature / °C",
        "max": 120,
        "ticks": [
          0,
          50,
          100
        ],
        "min": -30
      },
      "segments": [
        {
          "from": 0,
          "to": 2,
          "shape": "rise",
          "label": "Ice warming from −20 °C to 0 °C"
        },
        {
          "from": 2.3,
          "to": 5.7,
          "shape": "flat",
          "label": "Flat at 0 °C while the ice melts"
        },
        {
          "from": 6.3,
          "to": 10.7,
          "shape": "rise",
          "label": "Water warming from 0 °C to 100 °C"
        },
        {
          "from": 11.3,
          "to": 15,
          "shape": "flat",
          "label": "Flat at 100 °C while the water boils"
        }
      ],
      "model": [
        [
          0,
          -20
        ],
        [
          2,
          0
        ],
        [
          6,
          0
        ],
        [
          11,
          100
        ],
        [
          15,
          100
        ]
      ],
      "explanation": "The temperature rises while one state is heated, and stays constant during each change of state, because the energy is used to overcome the forces of attraction between the particles.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": -20,
          "tolX": 1,
          "tolY": 12,
          "label": "Starts at −20 °C"
        }
      ],
      "extended": true
    },
    {
      "id": "heating-cooling-curves.p-longer-flat",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** on a heating curve for water, why is the flat part at 100 °C longer than the flat part at 0 °C?",
      "options": [
        {
          "text": "Boiling needs more energy than melting, to separate the particles completely",
          "correct": true,
          "feedback": "Yes. Melting only loosens particles from fixed positions; boiling must overcome the forces of attraction completely."
        },
        {
          "text": "The thermometer is slower at 100 °C",
          "feedback": "The flat parts are real changes of state, not instrument errors."
        },
        {
          "text": "Water is heated less strongly at 100 °C",
          "feedback": "The heating rate is steady; the boiling part needs more energy in total."
        },
        {
          "text": "Boiling only happens at the surface",
          "feedback": "Boiling happens throughout the liquid."
        }
      ],
      "extended": true
    },
    {
      "id": "heating-cooling-curves.p-cool-freeze",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the cooling curve shows substance X cooling. Between 4 and 10 minutes the temperature stays at 74 °C. What is happening?",
      "options": [
        {
          "text": "X is freezing, releasing energy as its particles are held in fixed positions",
          "correct": true,
          "feedback": "Yes. The energy released as it freezes balances the energy it loses, so the temperature stays constant."
        },
        {
          "text": "X is a gas condensing at 74 °C",
          "feedback": "X starts at 95 °C and ends as a solid; the flat part is freezing."
        },
        {
          "text": "X has stopped losing energy",
          "feedback": "It keeps losing energy to the surroundings; freezing releases energy at the same time."
        },
        {
          "text": "X is boiling at 74 °C",
          "feedback": "It's cooling, so it can't be boiling; a liquid that cools freezes."
        }
      ],
      "figure": {
        "alt": "Cooling curve for substance X: temperature falls from 95 °C at 0 min to 74 °C at 4 min, stays at 74 °C from 4 to 10 min, then falls to 50 °C at 15 min.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / min",
              "max": 15,
              "ticks": [
                0,
                5,
                10,
                15
              ]
            },
            "y": {
              "label": "temperature / °C",
              "max": 100,
              "ticks": [
                40,
                50,
                60,
                70,
                80,
                90,
                100
              ],
              "min": 40
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    95
                  ],
                  [
                    2,
                    83
                  ],
                  [
                    4,
                    74
                  ],
                  [
                    10,
                    74
                  ],
                  [
                    12,
                    63
                  ],
                  [
                    15,
                    50
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true
    },
    {
      "id": "heating-cooling-curves.p-flat-particles",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** ice is melting at 0 °C while being heated steadily. Which statement about its particles is correct?",
      "options": [
        {
          "text": "Their average kinetic energy increases while forces of attraction between them are overcome",
          "feedback": "If kinetic energy increased, the temperature would rise. It stays at 0 °C."
        },
        {
          "text": "They break apart into hydrogen and oxygen atoms",
          "feedback": "Melting is a change of state; the water molecules stay whole."
        },
        {
          "text": "Their average kinetic energy stays the same and nothing else changes",
          "feedback": "Something does change: the forces holding the particles in fixed positions are being overcome."
        },
        {
          "text": "Their average kinetic energy stays the same while forces of attraction between them are overcome",
          "correct": true,
          "feedback": "Yes. The temperature (average kinetic energy) is constant; the energy goes into changing the state."
        }
      ],
      "extended": true
    },
    {
      "id": "heating-cooling-curves.p-def-cooling-curve",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state what the flat part of a cooling curve shows.",
      "modelAnswer": "It shows a change of state (the liquid freezing, or a gas condensing) at constant temperature.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "heating-cooling-curves.p-short-flat-energy",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a solid is heated at a constant rate. Its temperature stays constant while it melts. Explain this.",
      "modelAnswer": "The energy supplied is used to overcome the forces of attraction between the particles.\nIt is not used to increase the kinetic energy of the particles, so the temperature stays the same.",
      "form": "short",
      "extended": true
    },
    {
      "id": "heating-cooling-curves.p-calc-cool-graph",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** use the cooling curve to find the freezing point of substance X, and calculate how long it takes to freeze.",
      "modelAnswer": "The freezing point is the temperature of the flat part: 74 °C.\nTime to freeze = 10 − 4 = 6 minutes.",
      "figure": {
        "alt": "Cooling curve for substance X: temperature falls from 95 °C at 0 min to 74 °C at 4 min, stays at 74 °C from 4 to 10 min, then falls to 50 °C at 15 min.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / min",
              "max": 15,
              "ticks": [
                0,
                5,
                10,
                15
              ]
            },
            "y": {
              "label": "temperature / °C",
              "max": 100,
              "ticks": [
                40,
                50,
                60,
                70,
                80,
                90,
                100
              ],
              "min": 40
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    95
                  ],
                  [
                    2,
                    83
                  ],
                  [
                    4,
                    74
                  ],
                  [
                    10,
                    74
                  ],
                  [
                    12,
                    63
                  ],
                  [
                    15,
                    50
                  ]
                ]
              }
            ]
          }
        ]
      },
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Freezing point",
            "value": 74.0,
            "unit": "°C",
            "tol": 1
          },
          {
            "label": "Time to freeze",
            "value": 6.0,
            "unit": "min",
            "tol": 0.5
          }
        ]
      }
    },
    {
      "id": "heating-cooling-curves.p-x-stopwatch-melt",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A student starts a stopwatch when a solid starts to melt and stops it when all of it has melted. The stopwatch shows the reading in the diagram. Record the melting time in seconds.",
      "answer": 185,
      "tolerance": 1,
      "explanation": "03:05 means 3 minutes and 5 seconds: 3 × 60 + 5 = 185 s.",
      "form": "practical",
      "unit": "s",
      "figure": {
        "alt": "A digital stopwatch display reading 03:05.00 (minutes : seconds).",
        "panels": [
          {
            "type": "scene",
            "w": 120,
            "h": 46,
            "items": [
              {
                "poly": [
                  [
                    6,
                    4
                  ],
                  [
                    114,
                    4
                  ],
                  [
                    114,
                    42
                  ],
                  [
                    6,
                    42
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "03:05.00",
                "at": [
                  60,
                  26
                ],
                "anchor": "middle"
              },
              {
                "text": "min : s",
                "at": [
                  60,
                  39
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "heating-cooling-curves.p-prac-plan-curve",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** plan an experiment to find the freezing point of stearic acid by drawing a cooling curve. Stearic acid melts at about 69 °C.",
      "modelAnswer": "Melt the stearic acid in a test-tube in a beaker of hot water (above 70 °C), with a thermometer in it.\nTake the tube out of the water bath and let it cool, recording the temperature every 30 seconds (with a stopwatch) until it is about 55 °C.\nStir gently with the thermometer while it is still liquid, and read at eye level.\nPlot temperature against time; the temperature of the flat part of the curve is the freezing point.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "heating-cooling-curves.p-d-sketch-cool",
      "kind": "sketch",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a liquid at 90 °C cools. It reaches its freezing point, 60 °C, after 4 minutes, freezes for the next 5 minutes, then the solid cools to 40 °C by 15 minutes. Sketch its cooling curve.",
      "x": {
        "label": "time / min",
        "max": 15,
        "ticks": [
          0,
          5,
          10,
          15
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
      "segments": [
        {
          "from": 0,
          "to": 3.8,
          "shape": "fall",
          "label": "Liquid cooling to 60 °C"
        },
        {
          "from": 4.3,
          "to": 8.7,
          "shape": "flat",
          "label": "Flat at 60 °C while the liquid freezes"
        },
        {
          "from": 9.3,
          "to": 15,
          "shape": "fall",
          "label": "Solid cooling below 60 °C"
        }
      ],
      "model": [
        [
          0,
          90
        ],
        [
          4,
          60
        ],
        [
          9,
          60
        ],
        [
          15,
          40
        ]
      ],
      "explanation": "The temperature falls while the liquid cools, stays at the freezing point while it freezes (energy is released as the particles are held in fixed positions), then falls again as the solid cools.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 90,
          "tolX": 1,
          "tolY": 8,
          "label": "Starts at 90 °C"
        },
        {
          "x": 6.5,
          "y": 60,
          "tolX": 2,
          "tolY": 6,
          "label": "Flat at 60 °C"
        }
      ],
      "extended": true
    },
    {
      "id": "heating-cooling-curves.p-st-unknown-y",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "A student heats a sample of a solid, substance Y, at a steady rate and plots the heating curve shown.",
      "parts": [
        {
          "kind": "written",
          "id": "heating-cooling-curves.p-st-unknown-y-1",
          "question": "Use the graph to state the melting point of Y.",
          "modelAnswer": "The melting point of Y is 54 °C.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "heating-cooling-curves.p-st-unknown-y-2",
          "question": "Calculate how long Y takes to melt.",
          "modelAnswer": "Y takes 7 − 3 = 4 minutes to melt.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Time to melt",
                "value": 4.0,
                "unit": "min",
                "tol": 0.5
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "heating-cooling-curves.p-st-unknown-y-3",
          "question": "**Extended:** explain why the temperature stays constant from 3 to 7 minutes.",
          "modelAnswer": "The energy supplied is used to overcome the forces of attraction between the particles (to change the state).\nIt does not increase the kinetic energy of the particles, so the temperature stays constant.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "heating-cooling-curves.p-st-unknown-y-4",
          "question": "State the states of Y present at 5 minutes.",
          "modelAnswer": "Solid and liquid are both present.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "heating-cooling-curves.p-st-unknown-y-5",
          "question": "Which describes the particles of Y at 9 minutes?",
          "options": [
            {
              "text": "touching, regular arrangement, not moving",
              "feedback": "Particles always move, and Y is a liquid by then."
            },
            {
              "text": "touching, regular arrangement, vibrating about fixed positions",
              "feedback": "That's a solid; by 9 minutes Y has melted."
            },
            {
              "text": "touching, irregular arrangement, moving around each other",
              "correct": true,
              "feedback": "Yes. At 9 minutes Y is a liquid, warming up."
            },
            {
              "text": "far apart, random, moving quickly",
              "feedback": "That's a gas; Y hasn't reached its boiling point."
            }
          ]
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Heating curve for substance Y: temperature rises from 20 °C at 0 min to 54 °C at 3 min, stays at 54 °C from 3 to 7 min, then rises to 90 °C at 10 min.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / min",
              "max": 10,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10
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
              ],
              "min": 0
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    20
                  ],
                  [
                    3,
                    54
                  ],
                  [
                    7,
                    54
                  ],
                  [
                    10,
                    90
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true
    },
  ],
  // practice-bank:end
};
