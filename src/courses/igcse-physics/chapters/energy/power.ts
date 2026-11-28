import type { Topic } from "../../schema";

export const power: Topic = {
  id: "power",
  title: "Power",
  summary: "Two people climb the same stairs. Same work done, but the one who runs up has more power. Power is about how fast.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two students of the same weight climb the same flight of stairs. Ana walks up in 20 s; Ben runs up in 5 s."],
      question: {
        kind: "mcq",
        id: "power.stairs",
        question: "Who does more work against gravity?",
        options: [
          { text: "They do the same work; Ben has the greater power", correct: true, feedback: "Yes. Same weight, same height: same work. Ben does it in a quarter of the time, so his power is four times as big." },
          { text: "Ben does more work, because he runs", feedback: "Work depends on force and distance, not time. The time affects the power." },
          { text: "Ana does more work, because she takes longer", feedback: "Taking longer doesn't add work. Same force through the same height." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Power** is the rate of doing work, or the rate of transferring energy: how many joules each second.",
        "Its unit is the **watt** (W): 1 W = 1 J/s. A 2000 W kettle transfers 2000 J every second. Large powers use kW (1000 W) and MW (1 000 000 W).",
      ],
    },
    {
      type: "name-it",
      term: "Power",
      statement: "Power is work done per unit time, and also energy transferred per unit time.",
      formula: "P = \\frac{W}{t} \\qquad P = \\frac{\\Delta E}{t} \\qquad \\text{unit: watt (W) = J/s}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "power.crane",
        question: "A crane lifts a 6000 N load through 15 m in 30 s. What is its useful power output?",
        options: [
          { text: "3000 W", correct: true, feedback: "Yes. Work = 6000 × 15 = 90 000 J; P = 90 000 ÷ 30 = 3000 W = 3.0 kW." },
          { text: "90 000 W", feedback: "That's the work done, in joules. Divide by the time for the power." },
          { text: "200 W", feedback: "That's 6000 ÷ 30, leaving out the distance. Work = force × distance first." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "power.bulb",
        question: "A 60 W bulb is switched on for 2 minutes. How much energy does it transfer?",
        options: [
          { text: "7200 J", correct: true, feedback: "Yes. ΔE = Pt = 60 × 120 = 7200 J. Convert minutes to seconds first." },
          { text: "120 J", feedback: "That uses t = 2 (minutes). Power in watts needs time in seconds: 120 s." },
          { text: "30 J", feedback: "Energy = power × time, not power ÷ time." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 55 kg student runs up stairs with a vertical height of 4.0 m in 3.2 s. Find (a) the work done against gravity, (b) her power. ($g$ = 9.8 N/kg)",
      steps: [
        "(a) Her weight = mg = 55 × 9.8 = 539 N.",
        "Work done = force × height = 539 × 4.0 = 2156 J ≈ 2200 J.",
        "(b) $P = \\dfrac{W}{t} = \\dfrac{2156}{3.2}$ $\\approx 670$ W.",
      ],
      answer: "(a) About 2200 J; (b) about 670 W.",
    },
    {
      type: "explain-it",
      id: "power.teach",
      prompt: "Teach it: explain the difference between work done and power, using two machines lifting identical loads to the same height.",
      modelAnswer:
        "Work done is the energy transferred when a force moves something: W = Fd. Power is how quickly that work is done: power = work done ÷ time taken (or energy transferred ÷ time), measured in watts, where 1 W = 1 J/s. Two machines lifting identical loads to the same height do the same work, but the machine that does it in less time has the greater power.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "power.exam-unit",
          question: "Which is equivalent to a watt?",
          options: [
            { text: "J/s", correct: true, feedback: "Yes. Power is energy per unit time." },
            { text: "J s", feedback: "That multiplies by time." },
            { text: "N m", feedback: "That's a joule (work)." },
            { text: "N/s", feedback: "Power is energy per second, not force per second." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "power.exam-define",
          question: "Define power. [1]",
          modelAnswer: "Power is the work done per unit time (or energy transferred per unit time).",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "power.exam-heater",
          question: "A 2.5 kW heater is switched on for 30 minutes. Calculate the energy transferred. [2]",
          modelAnswer: "ΔE = Pt = 2500 × (30 × 60).\nΔE = 4 500 000 J = 4.5 × 10⁶ J (4.5 MJ).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Power", meaning: "Work done per unit time; energy transferred per unit time." },
        { term: "Watt", meaning: "A power of one joule per second." },
      ],
      formulas: [
        { tex: "P = \\frac{W}{t}", note: "Power from work done.", units: "W" },
        { tex: "P = \\frac{\\Delta E}{t}", note: "Power from energy transferred; ΔE = Pt.", units: "W" },
      ],
      points: [
        "1 kW = 1000 W; 1 MW = 10⁶ W.",
        "Same work in less time: more power.",
        "Climbing power: (mg × height) ÷ time.",
      ],
      mistakes: [
        "Don't use minutes or hours with watts: convert to seconds.",
        "Don't confuse W (watt, unit) with W (work, quantity).",
      ],
      examTips: [
        "Two-step questions: find the work (or energy) first, then divide by time.",
        "Convert kW to W before calculating joules.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "power.p-def-power",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define power.",
      "modelAnswer": "Power is the work done per unit time (or the energy transferred per unit time).",
      "form": "definition"
    },
    {
      "id": "power.p-calc-power",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A motor transfers 1800 J of energy in 60 s. Calculate its power.",
      "modelAnswer": "P = ΔE ÷ t = 1800 ÷ 60.\nSo the power of the motor is 30 W.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Power",
            "value": 30.0,
            "unit": "W"
          }
        ],
        "method": [
          {
            "text": "Uses P = ΔE ÷ t: 1800 ÷ 60",
            "eq": "power",
            "sub": "1800/60"
          }
        ]
      }
    },
    {
      "id": "power.p-calc-heater",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 2.0 kW fan heater is switched on for 3.0 minutes. Calculate the energy it transfers.",
      "modelAnswer": "ΔE = Pt = 2000 × (3.0 × 60).\nSo the energy transferred is 360 000 J (360 kJ).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Energy transferred",
            "value": 360000.0,
            "unit": "J"
          }
        ],
        "method": [
          {
            "text": "Uses ΔE = Pt with watts and seconds: 2000 × 180",
            "eq": "power",
            "sub": "2000*180",
            "value": 180.0
          }
        ]
      }
    },
    {
      "id": "power.p-prac-stairs",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A student wants to find her power when running up a flight of stairs. State the three measurements she needs and the instruments she would use.",
      "modelAnswer": "Her mass (or weight), measured with bathroom scales (or a newton meter for weight).\nThe vertical height of the stairs, measured with a tape measure (height of one step × number of steps).\nThe time taken to run up the stairs, measured with a stopwatch.",
      "form": "practical"
    },
    {
      "id": "power.p-st-climb",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A 50 kg student climbs stairs with a vertical height of 6.0 m in 12 s. ($g$ = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "power.p-st-climb-1",
          "question": "Calculate the student's weight.",
          "modelAnswer": "W = mg = 50 × 9.8.\nSo the student's weight is 490 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Weight",
                "value": 490.0,
                "unit": "N"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 50 × 9.8",
                "eq": "weight",
                "sub": "50*9.8"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "power.p-st-climb-2",
          "question": "Calculate the work done against gravity.",
          "modelAnswer": "Work done = force × distance = 490 × 6.0.\nSo the work done against gravity is 2940 J.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Work done against gravity",
                "value": 2940.0,
                "unit": "J",
                "ecf": "p1 * 6"
              }
            ],
            "method": [
              {
                "text": "Work done = force × distance: 490 × 6.0",
                "eq": "work",
                "sub": "490*6"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "power.p-st-climb-3",
          "question": "Calculate the student's power.",
          "modelAnswer": "P = work done ÷ time = 2940 ÷ 12.\nSo the student's power is 245 W.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Power",
                "value": 245.0,
                "unit": "W",
                "ecf": "p2 / 12"
              }
            ],
            "method": [
              {
                "text": "Power = work done ÷ time: 2940 ÷ 12",
                "eq": "power",
                "sub": "2940/12"
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
    {
      "id": "power.p-def-watt",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define power, and state what is meant by a power of 1 watt.",
      "modelAnswer": "Power is the work done (or energy transferred) per unit time.\nA power of 1 watt is a rate of energy transfer of 1 joule per second.",
      "form": "definition"
    },
    {
      "id": "power.p-calc-lift",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A crane lifts a 500 N load through 6.0 m in 4.0 s. Calculate the useful power of the crane.",
      "modelAnswer": "Work done = force × distance = 500 × 6.0 = 3000 J.\nPower = work done ÷ time = 3000 ÷ 4.0.\nSo the useful power of the crane is 750 W.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Useful power",
            "value": 750.0,
            "unit": "W"
          }
        ],
        "method": [
          {
            "text": "Work done = 500 × 6.0 = 3000 J",
            "eq": "work",
            "value": 3000.0
          },
          {
            "text": "Power = work done ÷ time: 3000 ÷ 4.0",
            "eq": "power",
            "sub": "3000/4"
          }
        ]
      }
    },
    {
      "id": "power.p-prac-power-plan",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan an experiment to compare the power of different students as they lift a heavy bag onto a high shelf.",
      "modelAnswer": "Measure the weight of the bag with a newton meter (or its mass with a balance, then W = mg).\nMeasure the vertical height the bag is lifted with a metre rule.\nTime each student lifting the bag with a stopwatch, repeating three times and taking the average.\nCalculate power = (weight × height) ÷ average time, and compare: the same work in less time means more power.",
      "form": "practical"
    },
    {
      "id": "power.p-kettle-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 2.2 kW kettle must transfer 330 kJ to boil some water. Assuming all the energy goes to the water, how long does it take?",
      "options": [
        {
          "text": "150 s",
          "correct": true,
          "feedback": "Yes. t = ΔE ÷ P = 330 000 ÷ 2200."
        },
        {
          "text": "726 s",
          "feedback": "That multiplies. Divide energy by power."
        },
        {
          "text": "0.0067 s",
          "feedback": "That's P ÷ ΔE."
        },
        {
          "text": "150 min",
          "feedback": "With joules and watts, the time comes out in seconds."
        }
      ]
    },
    {
      "id": "power.p-def-power-two",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Define power in two ways, and show that 1 W is the same as 1 J/s.",
      "modelAnswer": "Power is the work done per unit time, and also the energy transferred per unit time.\nSince P = W ÷ t, a power of 1 W means 1 J of work is done each second, so 1 W = 1 J/s.",
      "form": "definition"
    },
    {
      "id": "power.p-st-ecar",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "An electric car's motor has an input power of 40 kW from the battery. At a steady 25 m/s on a level road, the total resistive force on the car is 1200 N.",
      "parts": [
        {
          "kind": "written",
          "id": "power.p-st-ecar-1",
          "question": "Calculate the work done against the resistive forces in 1.0 s.",
          "modelAnswer": "In 1.0 s the car moves 25 m, so work done = F × d = 1200 × 25.\nSo the work done in 1.0 s is 30 000 J.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Work done in 1.0 s",
                "value": 30000.0,
                "unit": "J"
              }
            ],
            "method": [
              {
                "text": "Moves 25 m in 1.0 s; work = F × d: 1200 × 25",
                "eq": "work",
                "sub": "1200*25"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "power.p-st-ecar-2",
          "question": "State the useful power output of the motor.",
          "modelAnswer": "The useful power output is 30 000 W (30 kW), since 30 000 J of work is done each second.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Useful power output",
                "value": 30000.0,
                "unit": "W",
                "ecf": "p1"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "power.p-st-ecar-3",
          "question": "Calculate the efficiency of the motor system.",
          "modelAnswer": "Efficiency = useful power output ÷ total power input = 30 ÷ 40.\nSo the efficiency of the motor system is 75%.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Efficiency",
                "value": 75.0,
                "unit": "%",
                "ecf": "p2 / 40000 * 100"
              }
            ],
            "method": [
              {
                "text": "Efficiency = useful power output ÷ total power input: 30 ÷ 40",
                "eq": "efficiency",
                "sub": [
                  "30/40",
                  "30000/40000"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "power.p-st-ecar-4",
          "question": "The battery stores 2.16 × 10⁸ J. Calculate how long it lasts at 40 kW, and how far the car travels in this time.",
          "modelAnswer": "Time = energy ÷ power = 2.16 × 10⁸ ÷ 40 000 = 5400 s.\nDistance = speed × time = 25 × 5400.\nSo the car travels 135 000 m (135 km).",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Time the battery lasts",
                "value": 5400.0,
                "unit": "s"
              },
              {
                "label": "Distance travelled",
                "value": 135000.0,
                "unit": "m",
                "ecf": "25 * a1"
              }
            ],
            "method": [
              {
                "text": "Time = energy ÷ power: 2.16 × 10⁸ ÷ 40 000",
                "eq": "power",
                "sub": [
                  "2.16e8/40000",
                  "216000000/40000"
                ]
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "power.p-m-power",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A motor transfers 600 J in 20 s. What is its power?",
      "options": [
        {
          "text": "0.033 W",
          "feedback": "That's t ÷ ΔE."
        },
        {
          "text": "580 W",
          "feedback": "Divide, don't subtract."
        },
        {
          "text": "12 000 W",
          "feedback": "Divide, don't multiply."
        },
        {
          "text": "30 W",
          "correct": true,
          "feedback": "Yes. P = ΔE ÷ t."
        }
      ]
    },
    {
      "id": "power.p-m-watt",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is equal to 1 watt?",
      "options": [
        {
          "text": "1 J/s",
          "correct": true,
          "feedback": "Yes. Power is energy per second."
        },
        {
          "text": "1 J s",
          "feedback": "That's not a unit of power."
        },
        {
          "text": "1 N m",
          "feedback": "That's a joule."
        },
        {
          "text": "1 N/s",
          "feedback": "Power is energy per second."
        }
      ]
    },
    {
      "id": "power.p-m-heater",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 2.0 kW heater runs for 5.0 minutes. How much energy does it transfer?",
      "options": [
        {
          "text": "400 J",
          "feedback": "Use energy = power × time."
        },
        {
          "text": "10 J",
          "feedback": "Convert kW to W and minutes to s."
        },
        {
          "text": "600 kJ",
          "correct": true,
          "feedback": "Yes. 2000 × 300 s = 600 000 J."
        },
        {
          "text": "10 kJ",
          "feedback": "Convert minutes to seconds."
        }
      ]
    },
    {
      "id": "power.p-m-climb",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 500 N student climbs 4.0 m of stairs in 5.0 s. What is her power?",
      "options": [
        {
          "text": "2000 W",
          "feedback": "That's the work in J; divide by the time."
        },
        {
          "text": "625 W",
          "feedback": "Use force × height ÷ time."
        },
        {
          "text": "100 W",
          "feedback": "That's 500 ÷ 5.0, leaving out the height."
        },
        {
          "text": "400 W",
          "correct": true,
          "feedback": "Yes. Work = 2000 J; 2000 ÷ 5.0."
        }
      ]
    },
    {
      "id": "power.p-m-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 3.0 kW heater must transfer 900 kJ. How long does this take?",
      "options": [
        {
          "text": "300 min",
          "feedback": "Joules and watts give seconds."
        },
        {
          "text": "2700 s",
          "feedback": "That multiplies."
        },
        {
          "text": "300 s",
          "correct": true,
          "feedback": "Yes. t = ΔE ÷ P = 900 000 ÷ 3000."
        },
        {
          "text": "0.0033 s",
          "feedback": "That's P ÷ ΔE."
        }
      ]
    },
    {
      "id": "power.p-x-stairs",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A student of weight 500 N runs up stairs 3.0 m high in 4.0 s. Calculate her power.",
      "answer": 375,
      "tolerance": 5,
      "explanation": "Work done = 500 × 3.0 = 1500 J. Power = 1500 ÷ 4.0 = 375 W (380 W to 2 significant figures).",
      "form": "practical",
      "unit": "W",
      "sigFigs": [
        2,
        3
      ]
    },
    {
      "id": "power.p-x-heater",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A joulemeter records the energy supplied to a heater at different times. Plot energy against time, draw the line of best fit and find its gradient.",
      "points": [
        [
          0,
          0
        ],
        [
          30,
          1530
        ],
        [
          60,
          2970
        ],
        [
          90,
          4520
        ],
        [
          120,
          6010
        ]
      ],
      "x": {
        "label": "time / s",
        "max": 120,
        "step": 20
      },
      "y": {
        "label": "energy / J",
        "max": 7000,
        "step": 1000
      },
      "gradientMeaning": "the power of the heater",
      "explanation": "Energy supplied per second is power, so the gradient (energy ÷ time) is the power: about 50 W.",
      "form": "practical",
      "table": [
        [
          "0",
          "0"
        ],
        [
          "30",
          "1530"
        ],
        [
          "60",
          "2970"
        ],
        [
          "90",
          "4520"
        ],
        [
          "120",
          "6010"
        ]
      ],
      "gradientUnit": "W"
    },
    {
      "id": "power.p-d-power-graph",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "The graph shows the energy supplied to a motor against time. Find the power of the motor.",
      "answer": 50,
      "tolerance": 1,
      "explanation": "Power = gradient = 3000 J ÷ 60 s = 50 W.",
      "form": "diagram",
      "unit": "W",
      "figure": {
        "alt": "Graph of energy supplied against time: a straight line from (0, 0) to (60 s, 3000 J).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "time / s",
              "max": 66,
              "ticks": [
                0,
                20,
                40,
                60
              ]
            },
            "y": {
              "label": "energy / J",
              "max": 3300,
              "ticks": [
                0,
                1000,
                2000,
                3000
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    60,
                    3000
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "power.p-d-energy-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A joulemeter records the energy supplied to a heater at different times. Choose suitable scales, plot energy against time, draw the line of best fit and find its gradient.",
      "points": [
        [
          20,
          1210
        ],
        [
          40,
          2390
        ],
        [
          60,
          3620
        ],
        [
          80,
          4790
        ],
        [
          100,
          6010
        ]
      ],
      "x": {
        "label": "time / s",
        "max": 120,
        "step": 20
      },
      "y": {
        "label": "energy / J",
        "max": 7000,
        "step": 1000
      },
      "gradientMeaning": "the power of the heater",
      "explanation": "Suitable scales are 20 s and 1000 J per large square. The gradient, energy ÷ time, is the power: about 60 W.",
      "form": "diagram",
      "scaleChoices": {
        "x": [
          10,
          20,
          50
        ],
        "y": [
          500,
          1000,
          2000
        ],
        "squares": [
          6,
          7
        ]
      },
      "table": [
        [
          "20",
          "1210"
        ],
        [
          "40",
          "2390"
        ],
        [
          "60",
          "3620"
        ],
        [
          "80",
          "4790"
        ],
        [
          "100",
          "6010"
        ]
      ],
      "gradientUnit": "W"
    },
  ],
  // practice-bank:end
};
