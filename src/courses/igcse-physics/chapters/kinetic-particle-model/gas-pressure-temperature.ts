import type { Topic } from "../../schema";

export const gasPressureTemperature: Topic = {
  id: "gas-pressure-temperature",
  title: "Gases and the kelvin scale",
  summary: "A car tyre's pressure rises after a long drive; a syringe of air pushes back harder as you squeeze. Gas pressure, temperature in kelvin, and (Extended) pV = constant.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A driver checks the tyre pressure in the morning, then again after a long motorway drive. The tyres are the same size, but the pressure is higher."],
      question: {
        kind: "mcq",
        id: "gas-pressure-temperature.tyre",
        question: "Why?",
        options: [
          { text: "The air in the tyres got hotter, so its particles hit the walls faster and more often", correct: true, feedback: "Yes. At constant volume, a hotter gas has a higher pressure." },
          { text: "Air leaked into the tyres", feedback: "The tyres are sealed. The same air got hotter." },
          { text: "The tyres got smaller", feedback: "The tyres keep the same volume; the temperature changed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Temperature up, volume constant:** the particles move faster. They hit the walls more often and harder (with more force), so the **pressure increases**.",
        "**Volume down, temperature constant:** the particles move at the same speed but have less room, so they hit each part of the walls more often. The **pressure increases**.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "gas-pressure-temperature.squash",
        question: "A sealed syringe of air is squashed to half its volume at the same temperature. What happens to the speed of the particles?",
        options: [
          { text: "It stays the same; they just collide with the walls more often", correct: true, feedback: "Yes. Speed depends on temperature, which hasn't changed." },
          { text: "It doubles", feedback: "The temperature is the same, so the speed is the same." },
          { text: "It halves", feedback: "Speed depends on temperature, not volume." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Scientists measure temperature from absolute zero using the **kelvin** scale. One kelvin is the same size as one degree Celsius, but 0 K is absolute zero (−273 °C).",
        "So T (in K) = θ (in °C) + 273. Water freezes at 273 K and boils at 373 K.",
      ],
    },
    {
      type: "name-it",
      term: "Kelvin and Celsius",
      statement: "Temperature in kelvin = temperature in degrees Celsius + 273.",
      formula: "T\\ (\\text{K}) = \\theta\\ (^\\circ\\text{C}) + 273",
    },
    {
      type: "visual",
      visual: "boyle-law",
      caption: "Extended: push the plunger in and watch the pressure. The product p × V stays the same.",
    },
    {
      type: "name-it",
      intro: "**Extended:** for a fixed mass of gas at constant temperature, halving the volume doubles the pressure.",
      term: "Boyle's law",
      statement: "For a fixed mass of gas at constant temperature, pressure × volume is constant: p₁V₁ = p₂V₂. A graph of p against V is a curve; p against 1/V is a straight line through the origin.",
      formula: "pV = \\text{constant} \\qquad p_1V_1 = p_2V_2",
    },
    {
      type: "trap",
      messages: ["A student converts 27 °C to kelvin and writes −246 K."],
      question: {
        kind: "mcq",
        id: "gas-pressure-temperature.kelvin",
        question: "What's the correct value?",
        options: [
          { text: "300 K", correct: true, feedback: "Yes. Add 273: 27 + 273 = 300 K. Kelvin temperatures are never negative." },
          { text: "246 K", feedback: "That subtracts. To get kelvin, add 273." },
          { text: "−246 K", feedback: "Kelvin temperatures can't be negative: 0 K is the lowest." },
          { text: "27 K", feedback: "The scales are 273 apart." },
        ],
      },
    },
    {
      type: "worked",
      problem: "**Extended:** a gas has a volume of 60 cm³ at a pressure of 100 kPa. It is compressed slowly (constant temperature) to 20 cm³. Find the new pressure.",
      steps: [
        "Fixed mass, constant temperature: p₁V₁ = p₂V₂.",
        "100 × 60 = p₂ × 20.",
        "p₂ = 6000 ÷ 20 = 300 kPa.",
      ],
      answer: "300 kPa: a third of the volume, three times the pressure.",
    },
    {
      type: "explain-it",
      id: "gas-pressure-temperature.teach",
      prompt: "Teach it: explain, using particles, why the pressure of a gas in a sealed, rigid container increases when it is heated.",
      modelAnswer:
        "When the gas is heated, its particles gain kinetic energy and move faster. The container is rigid, so the volume can't change. The faster particles collide with the walls more often and with more force, so the force on each unit area of the walls increases, which means the pressure increases.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "gas-pressure-temperature.exam-k",
          question: "What is −73 °C in kelvin?",
          options: [
            { text: "200 K", correct: true, feedback: "Yes. −73 + 273 = 200." },
            { text: "346 K", feedback: "That adds 73. With −73, add 273 to −73." },
            { text: "−200 K", feedback: "Kelvin is never negative." },
            { text: "73 K", feedback: "Add 273 to −73." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "gas-pressure-temperature.exam-volume",
          question: "Explain, in terms of particles, why the pressure of a gas increases when its volume is decreased at constant temperature. [2]",
          modelAnswer: "The particles have less space, so they collide with the walls more often.\nMore collisions per second on each unit area means a greater pressure (their speed is unchanged because the temperature is constant).",
        },
        {
          format: "structured",
          kind: "written",
          id: "gas-pressure-temperature.exam-boyle",
          question: "**Extended:** a gas at 150 kPa occupies 0.40 m³. At constant temperature its volume becomes 1.2 m³. Calculate the new pressure. [2]",
          modelAnswer: "p₁V₁ = p₂V₂, so 150 × 0.40 = p₂ × 1.2.\np₂ = 60 ÷ 1.2 = 50 kPa.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Absolute zero", meaning: "0 K = −273 °C." }],
      formulas: [
        { tex: "T = \\theta + 273", note: "T in kelvin, θ in °C.", units: "K" },
        { tex: "pV = \\text{constant}", note: "Extended: fixed mass of gas at constant temperature; p₁V₁ = p₂V₂." },
      ],
      points: [
        "Constant volume, temperature up → particles faster, hit walls more often and harder → pressure up.",
        "Constant temperature, volume down → particles hit walls more often → pressure up.",
        "Extended: p–V graph is a curve (inverse proportion); p against 1/V is a straight line.",
      ],
      mistakes: [
        "Don't subtract 273 to get kelvin.",
        "Don't say the particles speed up when a gas is squashed at constant temperature.",
      ],
      examTips: [
        "Use any pressure and volume units in p₁V₁ = p₂V₂, as long as both sides match.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gas-pressure-temperature.p-kelvin-conv",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is 0 °C in kelvin?",
      "options": [
        {
          "text": "100 K",
          "feedback": "Add 273 to 0."
        },
        {
          "text": "−273 K",
          "feedback": "Kelvin is never negative."
        },
        {
          "text": "0 K",
          "feedback": "0 K is absolute zero."
        },
        {
          "text": "273 K",
          "correct": true,
          "feedback": "Yes. Add 273."
        }
      ]
    },
    {
      "id": "gas-pressure-temperature.p-heat-rigid",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A sealed rigid can of gas is heated. What happens to the pressure?",
      "options": [
        {
          "text": "It decreases",
          "feedback": "Heating increases it."
        },
        {
          "text": "It stays the same",
          "feedback": "Faster particles mean more pressure."
        },
        {
          "text": "It becomes zero",
          "feedback": "It increases."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. Faster particles hit the walls more often and harder."
        }
      ]
    },
    {
      "id": "gas-pressure-temperature.p-squash",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A gas is squashed into a smaller volume at constant temperature. What happens to its pressure?",
      "options": [
        {
          "text": "It stays the same",
          "feedback": "The pressure rises."
        },
        {
          "text": "The particles slow down",
          "feedback": "Temperature is constant, so their speed is unchanged."
        },
        {
          "text": "It decreases",
          "feedback": "Less room means more collisions."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. The particles hit the walls more often."
        }
      ]
    },
    {
      "id": "gas-pressure-temperature.p-short-rigid",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A sealed bottle of air is left in the sun. Describe what happens to the pressure of the air inside, and why.",
      "modelAnswer": "The pressure increases.\nThe particles move faster, so they hit the walls of the bottle more often and with more force.",
      "form": "short"
    },
    {
      "id": "gas-pressure-temperature.p-calc-37",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Convert 37 °C to kelvin.",
      "modelAnswer": "T = 37 + 273 = 310 K.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Temperature",
            "value": 310.0,
            "unit": "K"
          }
        ]
      }
    },
    {
      "id": "gas-pressure-temperature.p-calc-77k",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Liquid nitrogen boils at 77 K. Convert this temperature to °C.",
      "modelAnswer": "θ = 77 − 273 = −196 °C.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Temperature",
            "value": -196.0,
            "unit": "°C",
            "signed": true
          }
        ]
      }
    },
    {
      "id": "gas-pressure-temperature.p-calc-boyle-easy",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** a gas has a pressure of 200 kPa and a volume of 3.0 m³. At constant temperature its volume is reduced to 1.5 m³. Calculate the new pressure.",
      "modelAnswer": "p₁V₁ = p₂V₂, so 200 × 3.0 = p₂ × 1.5.\np₂ = 600 ÷ 1.5 = 400 kPa.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "New pressure",
            "value": 400.0,
            "unit": "kPa"
          }
        ],
        "method": [
          {
            "text": "Uses p₁V₁ = p₂V₂: 200 × 3.0 = p₂ × 1.5",
            "eq": "boyle",
            "sub": [
              "200*3",
              "600/1.5"
            ]
          }
        ]
      }
    },
    {
      "id": "gas-pressure-temperature.p-x-thermo",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Read the temperature on the thermometer, then convert it to kelvin.",
      "answer": 300,
      "tolerance": 0.6,
      "explanation": "The thermometer reads 27 °C. In kelvin: 27 + 273 = 300 K.",
      "form": "practical",
      "unit": "K",
      "figure": {
        "alt": "A thermometer scaled from 0 °C to 50 °C, with a mark every 1 °C and numbers every 10 °C. The top of the liquid column is at 27 °C.",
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
                    98.8
                  ],
                  [
                    93,
                    98.8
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
      "id": "gas-pressure-temperature.p-x-thermo-c",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Read the temperature shown on the thermometer.",
      "answer": 64,
      "tolerance": 0.6,
      "explanation": "The top of the column is 4 small marks above 60 °C, each mark 1 °C: 64 °C.",
      "form": "practical",
      "unit": "°C",
      "units": [
        "C",
        "oC"
      ],
      "decimals": 0,
      "figure": {
        "alt": "A thermometer scaled from 40 °C to 90 °C, with a mark every 1 °C and numbers every 10 °C. The top of the liquid column is at 64 °C.",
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
                    109.60000000000001
                  ],
                  [
                    93,
                    109.60000000000001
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
                "text": "40",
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
                "text": "50",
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
                "text": "60",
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
                "text": "70",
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
                "text": "80",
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
      "id": "gas-pressure-temperature.p-prac-safe",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A student compresses air in a sealed syringe and records the pressure on a gauge. Suggest two precautions to make the readings reliable.",
      "modelAnswer": "Push the plunger slowly, so the temperature of the air stays constant.\nMake sure the syringe is sealed so no air leaks out (and read the gauge at eye level once it is steady).",
      "form": "practical"
    },
    {
      "id": "gas-pressure-temperature.p-x-variable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student investigates how the pressure of a fixed mass of gas depends on its temperature. Which must she keep constant?",
      "options": [
        {
          "text": "The pressure",
          "feedback": "That's what she measures."
        },
        {
          "text": "The temperature",
          "feedback": "That's what she changes."
        },
        {
          "text": "The time of day",
          "feedback": "The volume must be constant."
        },
        {
          "text": "The volume of the gas",
          "correct": true,
          "feedback": "Yes. Only the temperature should change."
        }
      ],
      "form": "practical"
    },
    {
      "id": "gas-pressure-temperature.p-st-tyre",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A car tyre is pumped up on a cold morning at 7 °C.",
      "parts": [
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-tyre-1",
          "question": "Convert 7 °C to kelvin.",
          "modelAnswer": "T = 7 + 273 = 280 K.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-tyre-2",
          "question": "After a long drive the tyre is hotter but the same size. State what happens to the pressure of the air in the tyre.",
          "modelAnswer": "The pressure increases.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-tyre-3",
          "question": "Explain, in terms of particles, your answer to (b).",
          "modelAnswer": "The air particles move faster at the higher temperature.\nThey hit the inside of the tyre more often and with more force, so the pressure is greater.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "gas-pressure-temperature.p-kelvin-size",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How does the size of one kelvin compare with one degree Celsius?",
      "options": [
        {
          "text": "They are the same size",
          "correct": true,
          "feedback": "Yes. Only the zero points differ."
        },
        {
          "text": "1 K is half a degree Celsius",
          "feedback": "They're the same size."
        },
        {
          "text": "1 K is 273 times bigger",
          "feedback": "They're the same size."
        },
        {
          "text": "1 K is 100 times smaller",
          "feedback": "They're the same size."
        }
      ]
    },
    {
      "id": "gas-pressure-temperature.p-boil-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the boiling point of water in kelvin?",
      "options": [
        {
          "text": "100 K",
          "feedback": "Add 273."
        },
        {
          "text": "373 K",
          "correct": true,
          "feedback": "Yes. 100 + 273."
        },
        {
          "text": "−173 K",
          "feedback": "Kelvin is never negative."
        },
        {
          "text": "273 K",
          "feedback": "That's the melting point."
        }
      ]
    },
    {
      "id": "gas-pressure-temperature.p-pv-double",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** at constant temperature, the volume of a gas is doubled. What happens to its pressure?",
      "options": [
        {
          "text": "It stays the same",
          "feedback": "pV is constant, so p must change."
        },
        {
          "text": "It quadruples",
          "feedback": "It halves."
        },
        {
          "text": "It halves",
          "correct": true,
          "feedback": "Yes. pV is constant."
        },
        {
          "text": "It doubles",
          "feedback": "Pressure and volume are inversely proportional."
        }
      ],
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-pv-graph",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which graph is a straight line through the origin for a fixed mass of gas at constant temperature?",
      "options": [
        {
          "text": "p against 1/V",
          "correct": true,
          "feedback": "Yes. p is proportional to 1/V."
        },
        {
          "text": "V against temperature in °C",
          "feedback": "That doesn't go through the origin."
        },
        {
          "text": "p against V",
          "feedback": "That's a curve."
        },
        {
          "text": "p against time",
          "feedback": "Time isn't involved."
        }
      ],
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-speed-same",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A gas is compressed slowly at constant temperature. What happens to the average speed of its particles?",
      "options": [
        {
          "text": "It stays the same",
          "correct": true,
          "feedback": "Yes. Speed depends on temperature."
        },
        {
          "text": "It becomes zero",
          "feedback": "They keep moving."
        },
        {
          "text": "It decreases",
          "feedback": "The temperature doesn't change."
        },
        {
          "text": "It increases",
          "feedback": "The temperature doesn't change."
        }
      ]
    },
    {
      "id": "gas-pressure-temperature.p-def-kelvin",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State the equation that converts a temperature θ in °C into a temperature T in kelvin.",
      "modelAnswer": "T (in K) = θ (in °C) + 273.",
      "form": "definition"
    },
    {
      "id": "gas-pressure-temperature.p-short-volume",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain, in terms of particles, why the pressure of a gas increases when it is compressed at constant temperature.",
      "modelAnswer": "The particles are in a smaller space, so they hit the walls more often.\nMore collisions per second on each unit area means a greater pressure.",
      "form": "short"
    },
    {
      "id": "gas-pressure-temperature.p-calc-change",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Water is heated from 20 °C to 80 °C. State its final temperature in kelvin, and the temperature rise in kelvin.",
      "modelAnswer": "Final temperature = 80 + 273 = 353 K.\nRise = 80 − 20 = 60 °C, which is also 60 K.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Final temperature",
            "value": 353.0,
            "unit": "K",
            "unitGiven": true
          },
          {
            "label": "Temperature rise",
            "value": 60.0,
            "unit": "K",
            "unitGiven": true
          }
        ]
      }
    },
    {
      "id": "gas-pressure-temperature.p-calc-boyle",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a syringe contains 120 cm³ of air at 100 kPa. It is compressed slowly to 40 cm³. Calculate the new pressure.",
      "modelAnswer": "p₁V₁ = p₂V₂, so 100 × 120 = p₂ × 40.\np₂ = 12 000 ÷ 40 = 300 kPa.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "New pressure",
            "value": 300.0,
            "unit": "kPa"
          }
        ],
        "method": [
          {
            "text": "Uses p₁V₁ = p₂V₂: 100 × 120 = p₂ × 40",
            "eq": "boyle",
            "sub": [
              "100*120",
              "12000/40"
            ]
          }
        ]
      }
    },
    {
      "id": "gas-pressure-temperature.p-calc-boyle-v",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a gas occupies 2.0 litres at 250 kPa. At constant temperature its pressure falls to 100 kPa. Calculate its new volume.",
      "modelAnswer": "p₁V₁ = p₂V₂, so 250 × 2.0 = 100 × V₂.\nV₂ = 500 ÷ 100 = 5.0 litres.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "New volume",
            "value": 5.0,
            "unit": "litres",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Uses p₁V₁ = p₂V₂: 250 × 2.0 = 100 × V₂",
            "eq": "boyle",
            "sub": [
              "250*2",
              "500/100"
            ]
          }
        ]
      }
    },
    {
      "id": "gas-pressure-temperature.p-desc-temp",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe, in terms of particles, the effect on the pressure of a fixed mass of gas of increasing its temperature at constant volume.",
      "modelAnswer": "As the temperature increases, the particles move faster (gain kinetic energy).\nThey collide with the walls more often and with more force.\nSo the pressure of the gas increases.",
      "form": "descriptive"
    },
    {
      "id": "gas-pressure-temperature.p-x-boyle-plot",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "**Extended:** a student measures the pressure of a fixed mass of air at different volumes, at constant temperature, and calculates 1/V. Plot p against 1/V, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.01,
          98
        ],
        [
          0.02,
          201
        ],
        [
          0.03,
          299
        ],
        [
          0.04,
          402
        ],
        [
          0.05,
          500
        ]
      ],
      "x": {
        "label": "1/V / cm⁻³",
        "max": 0.06,
        "step": 0.01
      },
      "y": {
        "label": "pressure / kPa",
        "max": 600,
        "step": 100
      },
      "gradientMeaning": "the constant pV for this gas (in kPa cm³)",
      "explanation": "The points lie on a straight line through the origin, so p is proportional to 1/V: pV is constant. The gradient, about 1e+04 kPa cm³, is the value of pV.",
      "form": "practical",
      "table": [
        [
          "0.01",
          "98"
        ],
        [
          "0.02",
          "201"
        ],
        [
          "0.03",
          "299"
        ],
        [
          "0.04",
          "402"
        ],
        [
          "0.05",
          "500"
        ]
      ],
      "gradientUnit": "kPa cm³",
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-x-gauge",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a sealed syringe holds 50 cm³ of air at 100 kPa. The plunger is pushed in until the gauge shows the pressure has doubled. What volume is the air now?",
      "answer": 25,
      "tolerance": 0.5,
      "explanation": "pV is constant: doubling p halves V, so 100 × 50 = 200 × V gives V = 25 cm³.",
      "form": "practical",
      "unit": "cm³",
      "units": [
        "cm3",
        "ml"
      ],
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-prac-plan-temp",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how a student could investigate how the pressure of a fixed volume of air changes with temperature.",
      "modelAnswer": "Put a sealed flask of air, connected to a pressure gauge, in a water bath with a thermometer.\nHeat the water to different temperatures, stirring, and wait for the readings to become steady.\nRecord the temperature and the pressure each time, keeping the volume of air (the flask) the same.",
      "form": "practical"
    },
    {
      "id": "gas-pressure-temperature.p-x-steady",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a pressure–temperature experiment, why should the student wait before reading the pressure gauge after changing the water bath temperature?",
      "options": [
        {
          "text": "So the air reaches the same temperature as the water",
          "correct": true,
          "feedback": "Yes. The readings must be steady."
        },
        {
          "text": "So the gauge can cool down",
          "feedback": "The air needs time to reach the water's temperature."
        },
        {
          "text": "To let air escape",
          "feedback": "No air should escape."
        },
        {
          "text": "So the flask expands",
          "feedback": "The flask's volume should stay constant."
        }
      ],
      "form": "practical"
    },
    {
      "id": "gas-pressure-temperature.p-d-sketch-pv",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** sketch a graph of pressure p against volume V for a fixed mass of gas at constant temperature, for volumes from 10 to 60 cm³.",
      "x": {
        "label": "V / cm³",
        "max": 60,
        "ticks": [
          0,
          20,
          40,
          60
        ]
      },
      "y": {
        "label": "p",
        "max": 100
      },
      "segments": [
        {
          "from": 10,
          "to": 58,
          "shape": "fall-flattening",
          "label": "Pressure falls as volume increases, steeply at first then less steeply (a curve)"
        }
      ],
      "model": [
        [
          10,
          90
        ],
        [
          15,
          60
        ],
        [
          20,
          45
        ],
        [
          30,
          30
        ],
        [
          40,
          22.5
        ],
        [
          60,
          15
        ]
      ],
      "explanation": "pV is constant, so p is inversely proportional to V: the graph is a curve that falls, steeply at first and then more gently, never reaching zero.",
      "form": "diagram",
      "modelSmooth": true,
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-st-syringe",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a sealed syringe contains 80 cm³ of air at a pressure of 100 kPa. The plunger is pushed in slowly so the temperature stays constant.",
      "parts": [
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-syringe-1",
          "question": "Calculate the pressure when the volume is 20 cm³.",
          "modelAnswer": "p₁V₁ = p₂V₂, so 100 × 80 = p₂ × 20.\nSo the new pressure p₂ = 400 kPa.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "New pressure",
                "value": 400.0,
                "unit": "kPa"
              }
            ],
            "method": [
              {
                "text": "Uses p₁V₁ = p₂V₂: 100 × 80 = p₂ × 20",
                "eq": "boyle",
                "sub": [
                  "100*80",
                  "8000/20"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-syringe-2",
          "question": "Explain, in terms of particles, why the pressure increases.",
          "modelAnswer": "The particles are pushed into a smaller volume, so they hit the walls more often.\nThe force on each unit area of the walls increases (their speed is unchanged).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "gas-pressure-temperature.p-st-syringe-3",
          "question": "Why must the plunger be pushed in slowly?",
          "options": [
            {
              "text": "So the volume stays constant",
              "feedback": "The volume is changing on purpose."
            },
            {
              "text": "So the pressure stays constant",
              "feedback": "The pressure is meant to change."
            },
            {
              "text": "So the temperature of the air stays constant",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "To stop the syringe melting",
              "feedback": "It's about keeping the temperature constant."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-kelvin-neg",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which temperature is impossible?",
      "options": [
        {
          "text": "−10 K",
          "correct": true,
          "feedback": "Yes. Nothing can be colder than 0 K."
        },
        {
          "text": "10 K",
          "feedback": "Possible, just very cold."
        },
        {
          "text": "1000 K",
          "feedback": "Possible."
        },
        {
          "text": "−10 °C",
          "feedback": "That's possible: 263 K."
        }
      ]
    },
    {
      "id": "gas-pressure-temperature.p-pv-third",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a gas at 90 kPa is compressed at constant temperature to one third of its volume. What is the new pressure?",
      "options": [
        {
          "text": "30 kPa",
          "feedback": "Pressure increases."
        },
        {
          "text": "90 kPa",
          "feedback": "It changes."
        },
        {
          "text": "180 kPa",
          "feedback": "That's double; it's three times."
        },
        {
          "text": "270 kPa",
          "correct": true,
          "feedback": "Yes. One third of the volume, three times the pressure."
        }
      ],
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-pv-curve",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** on a graph of p against V for a gas at constant temperature, what shape is the line?",
      "options": [
        {
          "text": "A horizontal line",
          "feedback": "p changes with V."
        },
        {
          "text": "A curve that gets less steep as V increases",
          "correct": true,
          "feedback": "Yes: inverse proportion."
        },
        {
          "text": "A straight line sloping down to zero",
          "feedback": "It never reaches zero; it's a curve."
        },
        {
          "text": "A straight line through the origin",
          "feedback": "That's p against 1/V."
        }
      ],
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-fixed-mass",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why must the mass of gas be fixed for pV = constant to apply?",
      "options": [
        {
          "text": "Mass changes the size of the particles",
          "feedback": "Particles don't change size."
        },
        {
          "text": "Adding or removing gas changes the number of particles hitting the walls",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "pV = constant only works for heavy gases",
          "feedback": "It applies to any fixed mass."
        },
        {
          "text": "Mass affects the temperature",
          "feedback": "The number of particles is the issue."
        }
      ],
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-change-k",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A liquid is heated from 25 °C to 75 °C. What is the temperature rise in kelvin?",
      "options": [
        {
          "text": "348 K",
          "feedback": "That's 75 + 273."
        },
        {
          "text": "323 K",
          "feedback": "That's the final temperature in K."
        },
        {
          "text": "50 K",
          "correct": true,
          "feedback": "Yes. A change of 1 °C is a change of 1 K."
        },
        {
          "text": "−223 K",
          "feedback": "Changes aren't converted by adding 273."
        }
      ]
    },
    {
      "id": "gas-pressure-temperature.p-def-boyle",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state the relationship between the pressure and volume of a fixed mass of gas at constant temperature.",
      "modelAnswer": "Pressure × volume is constant (pressure is inversely proportional to volume).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-short-why-k",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why scientists use the kelvin scale rather than the Celsius scale for gas calculations.",
      "modelAnswer": "The kelvin scale starts at absolute zero, where particles have the least kinetic energy.\nSo kelvin temperatures are never negative and are proportional to the average kinetic energy of the particles.",
      "form": "short"
    },
    {
      "id": "gas-pressure-temperature.p-calc-pa",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** 0.50 m³ of gas at 1.0 × 10⁵ Pa is compressed at constant temperature until its pressure is 2.0 × 10⁵ Pa. Calculate its new volume.",
      "modelAnswer": "p₁V₁ = p₂V₂, so 1.0 × 10⁵ × 0.50 = 2.0 × 10⁵ × V₂.\nSo the new volume V₂ = 0.25 m³.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "New volume",
            "value": 0.25,
            "unit": "m³"
          }
        ],
        "method": [
          {
            "text": "Uses p₁V₁ = p₂V₂: 1.0 × 10⁵ × 0.50 = 2.0 × 10⁵ × V₂",
            "eq": "boyle",
            "sub": [
              "100000*0.5",
              "50000/200000",
              "1*0.5/2",
              "0.5/2"
            ]
          }
        ]
      }
    },
    {
      "id": "gas-pressure-temperature.p-calc-bubble",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a diver releases an air bubble of volume 3.0 cm³ where the pressure is 300 kPa. Assuming constant temperature, calculate its volume at the surface, where the pressure is 100 kPa.",
      "modelAnswer": "p₁V₁ = p₂V₂, so 300 × 3.0 = 100 × V₂.\nSo the volume at the surface is V₂ = 9.0 cm³.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Volume at the surface",
            "value": 9.0,
            "unit": "cm³"
          }
        ],
        "method": [
          {
            "text": "Uses p₁V₁ = p₂V₂: 300 × 3.0 = 100 × V₂",
            "eq": "boyle",
            "sub": [
              "300*3",
              "900/100"
            ]
          }
        ]
      }
    },
    {
      "id": "gas-pressure-temperature.p-calc-extremes",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The lowest air temperature recorded on Earth is −89 °C. The surface of the Sun is about 5800 K. Convert the first to kelvin and the second to °C.",
      "modelAnswer": "−89 + 273 = 184 K.\n5800 − 273 = 5527 °C.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "−89 °C in kelvin",
            "value": 184.0,
            "unit": "K",
            "unitGiven": true
          },
          {
            "label": "5800 K in °C",
            "value": 5527.0,
            "unit": "°C",
            "unitGiven": true
          }
        ]
      }
    },
    {
      "id": "gas-pressure-temperature.p-desc-boyle",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** describe an experiment to show that pV is constant for a fixed mass of gas at constant temperature, and how you would analyse the results.",
      "modelAnswer": "Trap a fixed mass of air in a sealed syringe (or tube) connected to a pressure gauge.\nChange the volume in steps, slowly, waiting for the temperature to return to room temperature, and record p and V each time.\nCalculate p × V for each reading; it should be (nearly) the same each time.\nOr plot p against 1/V: a straight line through the origin shows pV is constant.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-x-boyle-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** choose suitable scales, plot p against 1/V for these readings, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.02,
          61
        ],
        [
          0.04,
          119
        ],
        [
          0.06,
          182
        ],
        [
          0.08,
          238
        ],
        [
          0.1,
          301
        ]
      ],
      "x": {
        "label": "1/V / cm⁻³",
        "max": 0.12,
        "step": 0.02
      },
      "y": {
        "label": "pressure / kPa",
        "max": 350,
        "step": 50
      },
      "gradientMeaning": "the constant pV for this gas (in kPa cm³)",
      "explanation": "Suitable scales are 0.02 cm⁻³ and 50 kPa per large square. The straight line through the origin shows pV is constant; its gradient, about 2.99e+03 kPa cm³, is pV.",
      "form": "practical",
      "scaleChoices": {
        "x": [
          0.01,
          0.02,
          0.05
        ],
        "y": [
          20,
          50,
          100
        ],
        "squares": [
          6,
          7
        ]
      },
      "table": [
        [
          "0.02",
          "61"
        ],
        [
          "0.04",
          "119"
        ],
        [
          "0.06",
          "182"
        ],
        [
          "0.08",
          "238"
        ],
        [
          "0.10",
          "301"
        ]
      ],
      "gradientUnit": "kPa cm³",
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-x-k-reading",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A digital thermometer in a freezer shows −18.5 °C. Convert this to kelvin, giving your answer to the same precision.",
      "answer": 254.5,
      "tolerance": 0.05,
      "explanation": "T = −18.5 + 273 = 254.5 K. The reading has one decimal place, so keep one decimal place.",
      "form": "practical",
      "unit": "K",
      "decimals": 1
    },
    {
      "id": "gas-pressure-temperature.p-prac-errors",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** in a Boyle's law experiment, a student's values of pV get smaller as the gas is compressed. Suggest two reasons and an improvement for each.",
      "modelAnswer": "Air may be leaking out of the syringe, so the mass of gas is not fixed: check the seals (e.g. use grease or a better tap).\nThe gas may warm up when compressed quickly and be read before cooling: compress slowly and wait for steady readings.\n(Or the gauge has a zero error: check the reading at the start.)",
      "form": "practical",
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-x-plot-axis",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** to show that p is inversely proportional to V, which graph should a student plot?",
      "options": [
        {
          "text": "p against V, expecting a straight line",
          "feedback": "That gives a curve."
        },
        {
          "text": "p against time",
          "feedback": "Time isn't relevant."
        },
        {
          "text": "p against 1/V, expecting a straight line through the origin",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "V against p², expecting a curve",
          "feedback": "Use 1/V."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "gas-pressure-temperature.p-st-weather",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** a weather balloon is filled with 4.0 m³ of helium at 100 kPa at ground level. As it rises, the pressure outside falls and the balloon expands. Assume the temperature stays constant.",
      "parts": [
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-weather-1",
          "question": "Calculate the volume of the balloon where the pressure is 25 kPa.",
          "modelAnswer": "p₁V₁ = p₂V₂, so 100 × 4.0 = 25 × V₂.\nSo the volume of the balloon is V₂ = 16 m³.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Volume",
                "value": 16.0,
                "unit": "m³"
              }
            ],
            "method": [
              {
                "text": "Uses p₁V₁ = p₂V₂: 100 × 4.0 = 25 × V₂",
                "eq": "boyle",
                "sub": [
                  "100*4",
                  "400/25"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-weather-2",
          "question": "In fact the temperature high in the atmosphere is −50 °C. Convert this to kelvin.",
          "modelAnswer": "−50 + 273 = 223 K.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-weather-3",
          "question": "Explain, in terms of particles, how cooling the helium would affect its volume, if the pressure stayed the same.",
          "modelAnswer": "The particles would move more slowly, hitting the balloon less often and with less force.\nSo the balloon would contract (smaller volume) until the pressure matched.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "gas-pressure-temperature.p-st-weather-4",
          "question": "Why does the balloon expand as it rises?",
          "options": [
            {
              "text": "The pressure outside falls, so the helium can expand",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It gets hotter",
              "feedback": "It gets colder."
            },
            {
              "text": "The helium atoms grow",
              "feedback": "Atoms don't grow."
            },
            {
              "text": "More helium is made",
              "feedback": "The amount is fixed."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "gas-pressure-temperature.p-st-gas-cylinder",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A steel gas cylinder has a fixed volume. It is left in the sun and its temperature rises from 17 °C to 47 °C.",
      "parts": [
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-gas-cylinder-1",
          "question": "Convert both temperatures to kelvin.",
          "modelAnswer": "The starting temperature is 17 + 273 = 290 K.\nThe final temperature is 47 + 273 = 320 K.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-gas-cylinder-2",
          "question": "State what happens to the pressure of the gas.",
          "modelAnswer": "It increases.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gas-pressure-temperature.p-st-gas-cylinder-3",
          "question": "Explain, in terms of particles, why the cylinder could become dangerous if it is heated strongly.",
          "modelAnswer": "The particles move much faster and hit the walls more often and harder, so the pressure rises a lot.\nIf the pressure becomes too great, the cylinder could burst.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
