import type { Topic } from "../../schema";

export const gasVolume: Topic = {
  id: "gas-volume",
  title: "Gases: temperature, pressure and volume",
  summary: "A balloon shrinks in the freezer, and a sealed snack bag puffs up on a plane. How temperature and pressure change the volume of a gas, and (Extended) why.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You blow up a balloon, tie it, and put it in a freezer for an hour. No air can get in or out."],
      question: {
        kind: "mcq",
        id: "gas-volume.freezer",
        question: "What happens to the balloon?",
        options: [
          { text: "It gets smaller; it grows back when it warms up", correct: true, feedback: "Yes. Cooling a gas makes its volume smaller; warming it makes it bigger again." },
          { text: "It gets bigger", feedback: "Cooling does the opposite: the gas contracts and the balloon shrinks." },
          { text: "Nothing: the same air is still inside", feedback: "The amount of air is the same, but it takes up less space when it's cold." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Two rules to know. At a **constant pressure**, increasing the temperature of a gas **increases** its volume (it expands).",
        "At a **constant temperature**, increasing the pressure on a gas **decreases** its volume (it is compressed).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "gas-volume.plane",
        question: "A sealed bag of crisps is packed at sea level. On a plane the cabin pressure is lower. What happens to the bag?",
        options: [
          { text: "It puffs up: lower pressure outside lets the gas inside expand", correct: true, feedback: "Yes. Less pressure on the gas, so its volume increases." },
          { text: "It shrinks", feedback: "Shrinking needs more pressure (or cooling). Lower pressure lets the gas expand." },
          { text: "No change: the bag is sealed", feedback: "Sealed means the amount of gas is fixed, but its volume can still change with pressure." },
        ],
      },
    },
    {
      type: "visual",
      visual: "gas-syringe",
      caption: "Change the temperature, then double the pressure. Watch the volume and the particles.",
    },
    {
      type: "chat",
      messages: [
        "**Extended:** here's why. Gas particles move quickly in all directions and keep hitting the walls of the container. Those collisions cause the gas pressure.",
        "Heat the gas and the particles gain kinetic energy and move faster. They hit the walls more often and with more force. If the walls can move (a balloon, a syringe plunger), the gas pushes them out until the pressure is the same as before: the volume increases.",
      ],
    },
    {
      type: "name-it",
      term: "Gas volume (kinetic particle theory)",
      statement: "Increasing the temperature at constant pressure increases the volume: particles move faster and collide with the walls more often and with more force, so the gas expands. Increasing the pressure at constant temperature decreases the volume: the particles are pushed closer together.",
    },
    {
      type: "trap",
      messages: ["**Extended:** a student pushes the plunger of a sealed syringe of air further in, keeping the temperature the same."],
      question: {
        kind: "mcq",
        id: "gas-volume.squeeze",
        question: "Which statement about the particles is correct?",
        options: [
          { text: "The particles are closer together, so they hit the walls more often", correct: true, feedback: "Yes. Same speed (same temperature), less space: more collisions with each part of the wall each second, so a higher pressure." },
          { text: "The particles get smaller", feedback: "Particles never change size. The spaces between them get smaller." },
          { text: "The particles move faster", feedback: "Their speed depends on temperature, which stays the same. They are just closer together." },
          { text: "There are fewer particles", feedback: "The syringe is sealed, so the number of particles is the same. They are squeezed into less space." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A gas syringe holds 50.0 cm³ of air at 20 °C. It is warmed in a water bath at the same pressure. At 40 °C the volume reads 53.4 cm³. Calculate the increase in volume, and the average increase in volume per °C.",
      steps: [
        "Increase in volume = 53.4 − 50.0 = 3.4 cm³.",
        "Increase in temperature = 40 − 20 = 20 °C.",
        "Average increase per °C = 3.4 ÷ 20 = 0.17 cm³ per °C.",
      ],
      answer: "The volume increases by 3.4 cm³, about 0.17 cm³ for each °C.",
    },
    {
      type: "explain-it",
      id: "gas-volume.teach",
      prompt: "Teach it: explain why a balloon left in a hot car gets bigger. (Extended: use the movement of the particles.)",
      modelAnswer:
        "The air in the balloon is heated, and at the same pressure a gas expands when its temperature rises, so the balloon gets bigger. Extended: the particles gain kinetic energy and move faster, so they collide with the inside of the balloon more often and with more force; this pushes the rubber outwards until the pressure inside matches the pressure outside, so the volume increases.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "gas-volume.exam-rule",
          question: "A fixed amount of gas is kept at a constant pressure. What happens to its volume as it is cooled?",
          options: [
            { text: "It decreases", correct: true, feedback: "Yes. Cooling at constant pressure makes a gas contract." },
            { text: "It increases", feedback: "That's what happens when the gas is heated." },
            { text: "It stays the same", feedback: "At constant pressure, the volume changes with temperature." },
            { text: "It increases, then decreases", feedback: "Cooling steadily makes the volume decrease steadily." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "gas-volume.exam-pressure",
          question: "Describe the effect of increasing the pressure on the volume of a gas at constant temperature. [1]",
          modelAnswer: "The volume of the gas decreases.",
        },
        {
          format: "structured",
          kind: "written",
          id: "gas-volume.exam-explain",
          question: "**Extended:** explain, using the kinetic particle theory, why the volume of a gas increases when it is heated at constant pressure. [3]",
          modelAnswer: "The particles gain kinetic energy and move faster.\nThey collide with the walls of the container more often and with more force.\nTo keep the pressure the same, the gas pushes the walls outwards (expands), so its volume increases.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Gas pressure", meaning: "Gas pressure is caused by gas particles colliding with the walls of their container." }],
      points: [
        "Constant pressure: temperature up → volume up; temperature down → volume down.",
        "Constant temperature: pressure up → volume down; pressure down → volume up.",
        "Extended: hotter particles move faster, collide with the walls more often and with more force, so the gas expands (at constant pressure).",
        "Extended: higher pressure pushes the particles closer together, so the volume decreases.",
      ],
      mistakes: [
        "Don't say the particles expand or get bigger: the spaces between them change.",
        "Don't forget to say what is kept constant (pressure or temperature) when you state a rule.",
        "Don't say more particles are made: in a sealed container the number stays the same.",
      ],
      examTips: [
        "For a 3-mark \"explain\": faster particles (more kinetic energy), more frequent and harder collisions with the walls, so the gas expands.",
        "Increase in volume = final reading − first reading; give the unit, cm³.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gas-volume.p-heat-syringe",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A sealed syringe of gas is warmed. The plunger is free to move, so the pressure stays the same. What happens to the volume of the gas?",
      "options": [
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. At constant pressure, a gas expands when its temperature rises."
        },
        {
          "text": "It becomes zero",
          "feedback": "Warming makes the volume larger, not smaller."
        },
        {
          "text": "It decreases",
          "feedback": "That happens when a gas is cooled."
        },
        {
          "text": "It stays the same",
          "feedback": "The plunger is free to move, so the gas can expand, and it does."
        }
      ]
    },
    {
      "id": "gas-volume.p-push-syringe",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The plunger of a sealed syringe of air is pushed in harder, at a constant temperature. What happens to the volume of the air?",
      "options": [
        {
          "text": "It increases, then decreases",
          "feedback": "The volume decreases steadily as the pressure increases."
        },
        {
          "text": "It increases",
          "feedback": "Pushing harder squashes the gas into a smaller volume."
        },
        {
          "text": "It stays the same",
          "feedback": "Gases can be compressed, so the volume goes down."
        },
        {
          "text": "It decreases",
          "correct": true,
          "feedback": "Yes. Increasing the pressure on a gas decreases its volume."
        }
      ]
    },
    {
      "id": "gas-volume.p-short-football",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A football is pumped up in a warm room, then taken outside on a very cold day. It feels softer. Describe what has happened to the air inside the ball.",
      "modelAnswer": "The air inside the ball has cooled (its temperature has decreased).\nWhen a gas is cooled its volume decreases (or its pressure decreases), so the ball feels softer.",
      "form": "short"
    },
    {
      "id": "gas-volume.p-calc-syringe",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A gas syringe contains 40.0 cm³ of air at 20 °C. It is heated to 60 °C at constant pressure, and the volume becomes 45.5 cm³. Calculate the increase in volume.",
      "modelAnswer": "Increase in volume = final volume − starting volume = 45.5 − 40.0.\nSo the volume increases by 5.5 cm³.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Increase in volume",
            "value": 5.5,
            "unit": "cm³"
          }
        ],
        "method": [
          {
            "text": "Subtracts the starting volume from the final volume: 45.5 − 40.0",
            "sub": "45.5-40"
          }
        ]
      }
    },
    {
      "id": "gas-volume.p-x-syringe-read",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Read the volume of gas in the gas syringe.",
      "answer": 64,
      "tolerance": 1,
      "explanation": "The front of the plunger is 2 small marks past 60 cm³, and each small mark is 2 cm³, so the volume is 64 cm³.",
      "form": "practical",
      "unit": "cm³",
      "units": [
        "cm3",
        "ml"
      ],
      "figure": {
        "alt": "A gas syringe scaled from 0 to 100 cm³, with a mark every 2 cm³ and numbers every 10 cm³. The front edge of the plunger is at 64 cm³.",
        "panels": [
          {
            "type": "scene",
            "w": 340,
            "h": 100,
            "items": [
              {
                "poly": [
                  [
                    30,
                    34
                  ],
                  [
                    298,
                    34
                  ],
                  [
                    298,
                    66
                  ],
                  [
                    30,
                    66
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  6,
                  50,
                  30,
                  50
                ]
              },
              {
                "poly": [
                  [
                    196.4,
                    36
                  ],
                  [
                    202.4,
                    36
                  ],
                  [
                    202.4,
                    64
                  ],
                  [
                    196.4,
                    64
                  ]
                ],
                "closed": true,
                "fill": "hatch"
              },
              {
                "line": [
                  202.4,
                  50,
                  330,
                  50
                ]
              },
              {
                "line": [
                  30.0,
                  66,
                  30.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "0",
                "at": [
                  30.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  35.2,
                  66,
                  35.2,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  40.4,
                  66,
                  40.4,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  45.6,
                  66,
                  45.6,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  50.8,
                  66,
                  50.8,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  56.0,
                  66,
                  56.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "10",
                "at": [
                  56.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  61.2,
                  66,
                  61.2,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  66.4,
                  66,
                  66.4,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  71.6,
                  66,
                  71.6,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  76.8,
                  66,
                  76.8,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  82.0,
                  66,
                  82.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "20",
                "at": [
                  82.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  87.2,
                  66,
                  87.2,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  92.4,
                  66,
                  92.4,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  97.60000000000001,
                  66,
                  97.60000000000001,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  102.80000000000001,
                  66,
                  102.80000000000001,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  108.0,
                  66,
                  108.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "30",
                "at": [
                  108.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  113.2,
                  66,
                  113.2,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  118.4,
                  66,
                  118.4,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  123.6,
                  66,
                  123.6,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  128.8,
                  66,
                  128.8,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  134.0,
                  66,
                  134.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "40",
                "at": [
                  134.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  139.2,
                  66,
                  139.2,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  144.4,
                  66,
                  144.4,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  149.60000000000002,
                  66,
                  149.60000000000002,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  154.8,
                  66,
                  154.8,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  160.0,
                  66,
                  160.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "50",
                "at": [
                  160.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  165.20000000000002,
                  66,
                  165.20000000000002,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  170.4,
                  66,
                  170.4,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  175.60000000000002,
                  66,
                  175.60000000000002,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  180.79999999999998,
                  66,
                  180.79999999999998,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  186.0,
                  66,
                  186.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "60",
                "at": [
                  186.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  191.2,
                  66,
                  191.2,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  196.4,
                  66,
                  196.4,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  201.6,
                  66,
                  201.6,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  206.8,
                  66,
                  206.8,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  212.0,
                  66,
                  212.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "70",
                "at": [
                  212.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  217.2,
                  66,
                  217.2,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  222.4,
                  66,
                  222.4,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  227.6,
                  66,
                  227.6,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  232.8,
                  66,
                  232.8,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  238.0,
                  66,
                  238.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "80",
                "at": [
                  238.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  243.2,
                  66,
                  243.2,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  248.4,
                  66,
                  248.4,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  253.6,
                  66,
                  253.6,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  258.8,
                  66,
                  258.8,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  264.0,
                  66,
                  264.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "90",
                "at": [
                  264.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  269.20000000000005,
                  66,
                  269.20000000000005,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  274.4,
                  66,
                  274.4,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  279.6,
                  66,
                  279.6,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  284.79999999999995,
                  66,
                  284.79999999999995,
                  71
                ],
                "thin": true
              },
              {
                "line": [
                  290.0,
                  66,
                  290.0,
                  76
                ],
                "thin": true
              },
              {
                "text": "100",
                "at": [
                  290.0,
                  90
                ],
                "anchor": "middle"
              },
              {
                "text": "cm³",
                "at": [
                  300,
                  90
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "gas-volume.p-balloon-sun",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A balloon is moved from a cool room into hot sunshine. Which describes what happens?",
      "options": [
        {
          "text": "the number of air particles inside increases",
          "feedback": "The balloon is sealed, so the number of particles stays the same."
        },
        {
          "text": "the temperature of the air inside rises and its volume increases",
          "correct": true,
          "feedback": "Yes. The balloon gets bigger."
        },
        {
          "text": "the temperature of the air inside rises and its volume decreases",
          "feedback": "Heating a gas makes its volume increase, not decrease."
        },
        {
          "text": "the air particles inside get bigger",
          "feedback": "Particles don't get bigger; the gas takes up more space."
        }
      ]
    },
    {
      "id": "gas-volume.p-desc-syringe",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how you could show that a gas is easier to compress than a liquid, using two syringes.",
      "modelAnswer": "Fill one syringe with air and the other with water, and seal the ends (for example with a finger or a cap).\nPush each plunger in with the same force.\nThe plunger of the air syringe moves in a long way, but the plunger of the water syringe hardly moves, so the gas is easier to compress.",
      "form": "descriptive"
    },
    {
      "id": "gas-volume.p-x-plot-volume",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student measures the volume of a fixed amount of air at different temperatures, at constant pressure. Plot volume against temperature, draw the line of best fit and find its gradient.",
      "points": [
        [
          20,
          50.0
        ],
        [
          30,
          51.6
        ],
        [
          40,
          53.5
        ],
        [
          50,
          55.1
        ],
        [
          60,
          56.9
        ],
        [
          70,
          58.5
        ]
      ],
      "x": {
        "label": "temperature / °C",
        "max": 80,
        "step": 10
      },
      "y": {
        "label": "volume / cm³",
        "max": 60,
        "step": 2,
        "min": 48
      },
      "gradientMeaning": "the increase in volume for each 1 °C rise",
      "explanation": "The points lie on a straight line: the volume increases steadily as the temperature rises. The gradient, about 0.171 cm³ per °C, is the increase in volume for each degree.",
      "form": "practical",
      "table": [
        [
          "20",
          "50.0"
        ],
        [
          "30",
          "51.6"
        ],
        [
          "40",
          "53.5"
        ],
        [
          "50",
          "55.1"
        ],
        [
          "60",
          "56.9"
        ],
        [
          "70",
          "58.5"
        ]
      ],
      "gradientUnit": "cm³/°C"
    },
    {
      "id": "gas-volume.p-st-tyre",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A car's tyres are pumped up in the morning, when the air temperature is 12 °C. In the afternoon, after a long drive on a hot day, the air inside the tyres is at 45 °C. The tyres hardly change size.",
      "parts": [
        {
          "kind": "written",
          "id": "gas-volume.p-st-tyre-1",
          "question": "State what happens to the pressure of the air in the tyres during the day.",
          "modelAnswer": "The pressure increases.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gas-volume.p-st-tyre-2",
          "question": "**Extended:** explain your answer using the kinetic particle theory.",
          "modelAnswer": "The air particles gain kinetic energy and move faster.\nThey collide with the walls of the tyre more often.\nThey collide with more force, so the pressure increases.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "gas-volume.p-st-tyre-3",
          "question": "Calculate the increase in temperature of the air.",
          "modelAnswer": "Increase = 45 − 12 = 33 °C.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Increase in temperature",
                "value": 33.0,
                "unit": "°C"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "gas-volume.p-st-tyre-4",
          "question": "A balloon was left in the same car. What would happen to its volume?",
          "options": [
            {
              "text": "It would stay the same",
              "feedback": "A balloon can stretch, so the heated gas expands."
            },
            {
              "text": "It would increase",
              "correct": true,
              "feedback": "Yes. The balloon's rubber can stretch, so the heated gas expands."
            },
            {
              "text": "It would decrease",
              "feedback": "Heating makes a gas expand."
            },
            {
              "text": "It would become zero",
              "feedback": "The gas would expand, not vanish."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "gas-volume.p-explain-hot",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a gas is heated in a container with a freely moving piston, at constant pressure. Why does the volume increase?",
      "options": [
        {
          "text": "The particles stop colliding with the walls",
          "feedback": "They collide more often, not less."
        },
        {
          "text": "More particles are made when the gas is heated",
          "feedback": "The number of particles stays the same."
        },
        {
          "text": "The particles get bigger and need more space",
          "feedback": "Particles don't grow when heated."
        },
        {
          "text": "The particles move faster and hit the walls harder and more often, pushing the piston out",
          "correct": true,
          "feedback": "Yes. The gas expands until the pressure is back to its starting value."
        }
      ],
      "extended": true
    },
    {
      "id": "gas-volume.p-explain-squeeze",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the volume of a gas is halved at constant temperature. What happens to the collisions of its particles with the walls?",
      "options": [
        {
          "text": "They become harder because the particles move faster",
          "feedback": "At constant temperature the particles' speed doesn't change; collisions become more frequent."
        },
        {
          "text": "They stop, because the particles are touching",
          "feedback": "Halving the volume of a gas still leaves the particles far apart."
        },
        {
          "text": "They happen less often, so the pressure decreases",
          "feedback": "Less space means more frequent collisions, not fewer."
        },
        {
          "text": "They happen more often, so the pressure increases",
          "correct": true,
          "feedback": "Yes. The same particles at the same speed in half the space hit each part of the wall about twice as often."
        }
      ],
      "extended": true
    },
    {
      "id": "gas-volume.p-calc-per-degree",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A fixed amount of gas at constant pressure has a volume of 60.0 cm³ at 20 °C and 66.2 cm³ at 50 °C. Calculate the average increase in volume per °C.",
      "modelAnswer": "Increase in volume = 66.2 − 60.0 = 6.2 cm³, for a rise of 50 − 20 = 30 °C.\nAverage increase = 6.2 ÷ 30, about 0.21 cm³ per °C.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Average increase per °C",
            "value": 0.206667,
            "unit": "cm³/°C"
          }
        ],
        "method": [
          {
            "text": "Increase in volume = 66.2 − 60.0 = 6.2 cm³",
            "sub": "66.2-60",
            "value": 6.2
          }
        ]
      }
    },
    {
      "id": "gas-volume.p-desc-explain-volume",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** explain, using the kinetic particle theory, why the volume of a gas decreases when it is cooled at constant pressure.",
      "modelAnswer": "When the gas is cooled, the particles lose kinetic energy and move more slowly.\nThey collide with the walls of the container less often and with less force.\nSo, to keep the pressure the same, the gas contracts: the particles take up less space and the volume decreases.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "gas-volume.p-x-plot-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A student heats a fixed amount of gas at constant pressure. Choose suitable scales, plot volume against temperature, draw the line of best fit and find its gradient.",
      "points": [
        [
          0,
          46.6
        ],
        [
          20,
          50.1
        ],
        [
          40,
          53.5
        ],
        [
          60,
          56.8
        ],
        [
          80,
          60.2
        ],
        [
          100,
          63.7
        ]
      ],
      "x": {
        "label": "temperature / °C",
        "max": 100,
        "step": 20
      },
      "y": {
        "label": "volume / cm³",
        "max": 66,
        "step": 2,
        "min": 44
      },
      "gradientMeaning": "the increase in volume for each 1 °C rise",
      "explanation": "Suitable scales use more than half the grid each way. The gradient, about 0.17 cm³ per °C, is the increase in volume for each degree; the straight line shows the volume rises steadily with temperature.",
      "form": "practical",
      "scaleChoices": {
        "x": [
          10,
          20,
          50
        ],
        "y": [
          2,
          5,
          10
        ],
        "squares": [
          5,
          11
        ]
      },
      "table": [
        [
          "0",
          "46.6"
        ],
        [
          "20",
          "50.1"
        ],
        [
          "40",
          "53.5"
        ],
        [
          "60",
          "56.8"
        ],
        [
          "80",
          "60.2"
        ],
        [
          "100",
          "63.7"
        ]
      ],
      "gradientUnit": "cm³/°C"
    },
    {
      "id": "gas-volume.p-prac-volume-temp",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe how a student could investigate how the volume of air in a gas syringe changes with temperature, at constant pressure.",
      "modelAnswer": "Put the sealed gas syringe (with the plunger free to move) in a water bath and record the temperature with a thermometer.\nRead the volume on the syringe when the reading is steady.\nHeat the water bath to several higher temperatures and read the volume at each one, then plot volume against temperature.",
      "form": "practical"
    },
    {
      "id": "gas-volume.p-st-syringe-data",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "A student traps 30.0 cm³ of air in a gas syringe at 20 °C and normal pressure. The syringe is sealed and the plunger is free to move.",
      "parts": [
        {
          "kind": "written",
          "id": "gas-volume.p-st-syringe-data-1",
          "question": "The syringe is put into a water bath at 80 °C. The volume becomes 36.1 cm³. Calculate the increase in volume.",
          "modelAnswer": "Increase = 36.1 − 30.0.\nThe volume increases by 6.1 cm³.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Increase in volume",
                "value": 6.1,
                "unit": "cm³"
              }
            ],
            "method": [
              {
                "text": "Subtracts: 36.1 − 30.0",
                "sub": "36.1-30"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "gas-volume.p-st-syringe-data-2",
          "question": "**Extended:** explain, using the kinetic particle theory, why the volume increases.",
          "modelAnswer": "The air particles gain kinetic energy and move faster.\nThey collide with the walls and the plunger more often and with more force.\nSo the plunger is pushed out until the pressure is the same as before, and the volume increases.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "gas-volume.p-st-syringe-data-3",
          "question": "The syringe is cooled back to 20 °C and the plunger is then pushed in until the volume is 15.0 cm³. State what happens to the pressure of the air.",
          "modelAnswer": "The pressure of the air increases (it doubles).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "gas-volume.p-st-syringe-data-4",
          "question": "**Extended:** why does the pressure change when the plunger is pushed in?",
          "options": [
            {
              "text": "Some particles escape",
              "feedback": "The syringe is sealed."
            },
            {
              "text": "The particles are closer together, so they collide with the walls more often",
              "correct": true,
              "feedback": "Yes. Same speed, less space, more frequent collisions."
            },
            {
              "text": "The particles get smaller",
              "feedback": "Particles don't change size."
            },
            {
              "text": "The particles move faster because they are squashed",
              "feedback": "At the same temperature their speed is the same."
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
