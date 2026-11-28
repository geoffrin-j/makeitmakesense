import type { Topic } from "../../schema";

export const specificHeatCapacity: Topic = {
  id: "specific-heat-capacity",
  title: "Internal energy and specific heat capacity",
  summary: "At the beach the sand is too hot to walk on, but the sea is still cool. Internal energy, and (Extended) specific heat capacity and how to measure it.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["On a sunny afternoon at the beach, the dry sand burns your feet but the sea is still cool. Both have had the same sunshine all day."],
      question: {
        kind: "mcq",
        id: "specific-heat-capacity.beach",
        question: "Why didn't the water heat up as much?",
        options: [
          { text: "Water needs much more energy than sand to raise the temperature of each kilogram by 1 °C", correct: true, feedback: "Yes. Water has a high specific heat capacity." },
          { text: "Water reflects all the sunlight", feedback: "Water absorbs plenty of sunlight; it just needs more energy per degree." },
          { text: "Sand is a better insulator", feedback: "The difference is the energy needed per kg per °C." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **internal energy** of an object is the total energy of its particles. When the temperature of an object rises, its internal energy increases.",
        "**Extended:** a rise in temperature means an increase in the **average kinetic energy** of all the particles in the object.",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** different materials need different amounts of energy to warm up.",
      term: "Specific heat capacity",
      statement: "The specific heat capacity of a substance is the energy required per unit mass per unit temperature increase. c = ΔE ÷ (mΔθ). Unit: J/(kg °C).",
      formula: "c = \\frac{\\Delta E}{m\\,\\Delta\\theta}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "specific-heat-capacity.compare",
        question: "**Extended:** water's c is 4200 J/(kg °C) and copper's is 390 J/(kg °C). The same energy is given to 1 kg of each. Which gets hotter?",
        options: [
          { text: "The copper", correct: true, feedback: "Yes. Copper needs less energy per °C, so the same energy raises its temperature much more." },
          { text: "The water", feedback: "Water needs about 11 times as much energy per °C, so it warms far less." },
          { text: "They reach the same temperature", feedback: "Different c means different temperature rises." },
        ],
      },
    },
    {
      type: "worked",
      problem: "**Extended:** a kettle heats 1.5 kg of water from 20 °C to 100 °C. Water's specific heat capacity is 4200 J/(kg °C). How much energy is transferred to the water?",
      steps: [
        "Rearrange c = ΔE ÷ (mΔθ) to get ΔE = mcΔθ.",
        "Δθ = 100 − 20 = 80 °C.",
        "ΔE = 1.5 × 4200 × 80 = 504 000 J.",
      ],
      answer: "504 000 J = 504 kJ (5.0 × 10⁵ J).",
    },
    {
      type: "chat",
      messages: [
        "**Extended: measuring c of a solid.** Use a metal block with holes for an electric heater and a thermometer. Measure the block's mass with a balance. Measure its starting temperature. Switch on the heater (with a joulemeter, or record the power P and time t, so ΔE = Pt) for a measured time. Record the highest temperature. Calculate c = ΔE ÷ (mΔθ). Wrap the block in insulation to reduce energy losses to the surroundings.",
        "**For a liquid**, put a known mass of the liquid in an insulated beaker with the heater and thermometer, stir it, and do the same. Losses to the surroundings make the measured c too high, because some energy supplied doesn't heat the material.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student's experiment gives c for aluminium as 1100 J/(kg °C). The accepted value is about 900 J/(kg °C)."],
      question: {
        kind: "mcq",
        id: "specific-heat-capacity.losses",
        question: "What is the most likely reason the value is too high?",
        options: [
          { text: "Energy was lost to the surroundings, so the temperature rise was smaller than expected", correct: true, feedback: "Yes. A smaller Δθ for the same ΔE gives a larger c. Insulation helps." },
          { text: "The block was too well insulated", feedback: "Better insulation would make the value more accurate, not too high." },
          { text: "The thermometer read too high", feedback: "A high final reading would make Δθ bigger and c smaller." },
          { text: "The heater supplied less energy than recorded", feedback: "That would also make c too high, but energy losses are the usual cause." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "specific-heat-capacity.teach",
      prompt: "Teach it: describe an experiment to measure the specific heat capacity of water. Say what you measure and how you calculate c.",
      modelAnswer:
        "Measure the mass of water in an insulated beaker using a balance. Put an electric immersion heater and a thermometer in the water and record the starting temperature. Switch on the heater for a measured time, stirring the water, and use a joulemeter (or the power × time) to find the energy supplied. Record the final temperature and work out the temperature rise. Then c = energy supplied ÷ (mass × temperature rise). Insulate the beaker and use a lid to reduce energy losses.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "specific-heat-capacity.exam-internal",
          question: "What happens to the internal energy of a cup of tea as it cools?",
          options: [
            { text: "It decreases", correct: true, feedback: "Yes. A fall in temperature means less internal energy." },
            { text: "It increases", feedback: "Cooling means losing energy." },
            { text: "It stays the same", feedback: "The tea's temperature falls, so its internal energy falls." },
            { text: "It becomes zero", feedback: "It only falls to the room's level." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "specific-heat-capacity.exam-define",
          question: "**Extended:** define specific heat capacity. [2]",
          modelAnswer: "The energy required per unit mass\nper unit (1 °C) increase in temperature.",
        },
        {
          format: "structured",
          kind: "written",
          id: "specific-heat-capacity.exam-calc",
          question: "**Extended:** 24 000 J of energy raises the temperature of a 2.0 kg block by 30 °C. Calculate the specific heat capacity of the block. [2]",
          modelAnswer: "c = ΔE ÷ (mΔθ) = 24 000 ÷ (2.0 × 30).\nc = 400 J/(kg °C).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Internal energy", meaning: "The total energy of the particles of an object; it increases as the temperature rises." },
        { term: "Specific heat capacity", meaning: "Extended: the energy required per unit mass per unit temperature increase." },
      ],
      formulas: [{ tex: "c = \\frac{\\Delta E}{m\\,\\Delta\\theta}", note: "Extended. Rearranged: ΔE = mcΔθ.", units: "J/(kg °C)" }],
      points: [
        "Rise in temperature = rise in internal energy. Extended: = rise in the average kinetic energy of the particles.",
        "Extended: high c (water, 4200 J/(kg °C)) warms slowly; low c (metals) warms quickly.",
        "Extended experiment: mass (balance), energy (joulemeter or P × t), temperature rise (thermometer); insulate to reduce losses.",
        "Energy losses make the measured c too high.",
      ],
      mistakes: [
        "Don't use the final temperature for Δθ: use the change.",
        "Don't forget to convert grams to kilograms.",
      ],
      examTips: [
        "Write the unit J/(kg °C) (or J/(kg K)).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "specific-heat-capacity.p-internal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When the temperature of an object increases, what happens to its internal energy?",
      "options": [
        {
          "text": "It becomes zero",
          "feedback": "It increases."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It stays the same",
          "feedback": "It increases."
        },
        {
          "text": "It decreases",
          "feedback": "Higher temperature, more internal energy."
        }
      ]
    },
    {
      "id": "specific-heat-capacity.p-units",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** what is the unit of specific heat capacity?",
      "options": [
        {
          "text": "J",
          "feedback": "That's energy."
        },
        {
          "text": "J/(kg °C)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "W",
          "feedback": "That's power."
        },
        {
          "text": "°C",
          "feedback": "That's temperature."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-water-high",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** water has a high specific heat capacity. What does this mean?",
      "options": [
        {
          "text": "It heats up very quickly",
          "feedback": "The opposite."
        },
        {
          "text": "It conducts heat well",
          "feedback": "That's conduction."
        },
        {
          "text": "It has a high boiling point",
          "feedback": "That's different."
        },
        {
          "text": "It needs a lot of energy to raise its temperature",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-beach",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** on a sunny day, sand gets much hotter than the sea. The main reason is that…",
      "options": [
        {
          "text": "water reflects all the sunlight",
          "feedback": "Water absorbs plenty."
        },
        {
          "text": "sand has a higher specific heat capacity",
          "feedback": "The opposite."
        },
        {
          "text": "water has a higher specific heat capacity than sand",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the sea gets less sunshine",
          "feedback": "Both get the same sunshine."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-def-internal",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what happens to the internal energy of an object when its temperature rises.",
      "modelAnswer": "Its internal energy increases.",
      "form": "definition"
    },
    {
      "id": "specific-heat-capacity.p-calc-easy",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** calculate the energy needed to raise the temperature of 2.0 kg of water by 10 °C. (Specific heat capacity of water = 4200 J/(kg °C))",
      "modelAnswer": "ΔE = mcΔθ = 2.0 × 4200 × 10.\nSo the energy needed is ΔE = 84 000 J.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Energy",
            "value": 84000.0,
            "unit": "J"
          }
        ],
        "method": [
          {
            "text": "Uses ΔE = mcΔθ: 2.0 × 4200 × 10",
            "eq": "shc",
            "sub": [
              "2*4200*10",
              "2*10*4200",
              "4200*2*10",
              "4200*10*2",
              "10*2*4200",
              "10*4200*2"
            ]
          }
        ]
      }
    },
    {
      "id": "specific-heat-capacity.p-calc-c",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** 18 000 J raises the temperature of a 1.0 kg block by 20 °C. Calculate the specific heat capacity of the block.",
      "modelAnswer": "c = ΔE ÷ (mΔθ) = 18 000 ÷ (1.0 × 20).\nc = 900 J/(kg °C).",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Specific heat capacity",
            "value": 900.0,
            "unit": "J/(kg °C)"
          }
        ],
        "method": [
          {
            "text": "Uses c = ΔE ÷ (mΔθ): 18 000 ÷ (1.0 × 20)",
            "eq": "shc",
            "sub": [
              "18000/(1*20)",
              "18000/20"
            ]
          }
        ]
      }
    },
    {
      "id": "specific-heat-capacity.p-calc-rise",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** 12 600 J of energy is supplied to 0.50 kg of water. Calculate the rise in temperature. (c = 4200 J/(kg °C))",
      "modelAnswer": "Δθ = ΔE ÷ (mc) = 12 600 ÷ (0.50 × 4200).\nSo the temperature rises by Δθ = 6.0 °C.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Temperature rise",
            "value": 6.0,
            "unit": "°C",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Uses Δθ = ΔE ÷ (mc): 12 600 ÷ (0.50 × 4200)",
            "eq": "shc",
            "sub": [
              "12600/(0.5*4200)",
              "12600/2100"
            ]
          }
        ]
      }
    },
    {
      "id": "specific-heat-capacity.p-x-time",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A heater is switched on for the time shown on the stopwatch. Record the time in seconds.",
      "answer": 300,
      "tolerance": 0.5,
      "explanation": "05:00 means 5 minutes = 300 s.",
      "form": "practical",
      "unit": "s",
      "figure": {
        "alt": "A digital stopwatch display reading 05:00.00 (minutes : seconds).",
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
                "text": "05:00.00",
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
      "id": "specific-heat-capacity.p-prac-apparatus",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** name two measuring instruments needed to find the specific heat capacity of a metal block, besides a heater.",
      "modelAnswer": "A balance, to measure the mass of the block.\nA thermometer, to measure the temperature rise (and a joulemeter or stopwatch to find the energy).",
      "form": "practical",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-st-kettle",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "**Extended:** a kettle heats 1.0 kg of water from 20 °C to 100 °C. The specific heat capacity of water is 4200 J/(kg °C).",
      "parts": [
        {
          "kind": "written",
          "id": "specific-heat-capacity.p-st-kettle-1",
          "question": "Calculate the temperature rise.",
          "modelAnswer": "Δθ = 100 − 20 = 80 °C.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Temperature rise",
                "value": 80.0,
                "unit": "°C",
                "unitGiven": true
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "specific-heat-capacity.p-st-kettle-2",
          "question": "Calculate the energy transferred to the water.",
          "modelAnswer": "ΔE = mcΔθ = 1.0 × 4200 × 80.\nSo the energy transferred is ΔE = 336 000 J.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Energy",
                "value": 336000.0,
                "unit": "J",
                "ecf": "4200 * p1"
              }
            ],
            "method": [
              {
                "text": "Uses ΔE = mcΔθ: 1.0 × 4200 × 80",
                "eq": "shc",
                "sub": [
                  "1*4200*80",
                  "1*80*4200",
                  "4200*1*80",
                  "4200*80*1",
                  "80*1*4200",
                  "80*4200*1"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "specific-heat-capacity.p-st-kettle-3",
          "question": "State what happens to the internal energy of the water.",
          "modelAnswer": "It increases.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-avg-ke",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** an increase in the temperature of an object means an increase in…",
      "options": [
        {
          "text": "the average kinetic energy of its particles",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "its mass",
          "feedback": "Mass is unchanged."
        },
        {
          "text": "the size of its particles",
          "feedback": "Size doesn't change."
        },
        {
          "text": "the number of its particles",
          "feedback": "That's fixed."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-same-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the same energy is given to 1 kg of water (c = 4200 J/(kg °C)) and 1 kg of oil (c = 2100 J/(kg °C)). How does the oil's temperature rise compare?",
      "options": [
        {
          "text": "It is the same",
          "feedback": "Different c, different rise."
        },
        {
          "text": "It is twice as large",
          "correct": true,
          "feedback": "Yes. Half the c, twice the Δθ."
        },
        {
          "text": "It is half as large",
          "feedback": "Lower c means a bigger rise."
        },
        {
          "text": "It is four times as large",
          "feedback": "Twice as large."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-losses",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in an experiment to find c, energy is lost to the surroundings. The calculated value of c will be…",
      "options": [
        {
          "text": "negative",
          "feedback": "It's just too high."
        },
        {
          "text": "exactly right",
          "feedback": "Losses introduce an error."
        },
        {
          "text": "too low",
          "feedback": "A smaller Δθ gives a larger c."
        },
        {
          "text": "too high",
          "correct": true,
          "feedback": "Yes. The temperature rise is smaller than it should be."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-insulate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why is a metal block wrapped in insulation when measuring its specific heat capacity?",
      "options": [
        {
          "text": "To increase its mass",
          "feedback": "Insulation reduces losses."
        },
        {
          "text": "To protect the thermometer",
          "feedback": "It's to reduce losses."
        },
        {
          "text": "To make it heat faster than the heater allows",
          "feedback": "Insulation reduces losses."
        },
        {
          "text": "To reduce energy losses to the surroundings",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-power-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 50 W heater is switched on for 2 minutes. How much energy does it transfer?",
      "options": [
        {
          "text": "100 J",
          "feedback": "Convert 2 minutes to 120 s."
        },
        {
          "text": "3000 J",
          "feedback": "2 minutes is 120 s, not 60 s."
        },
        {
          "text": "6000 J",
          "correct": true,
          "feedback": "Yes. E = Pt = 50 × 120."
        },
        {
          "text": "25 J",
          "feedback": "Multiply, don't divide."
        }
      ]
    },
    {
      "id": "specific-heat-capacity.p-def-shc",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** define specific heat capacity.",
      "modelAnswer": "The energy required per unit mass per unit temperature increase.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-short-sea",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why the sea stays cooler than the beach on a sunny day.",
      "modelAnswer": "Water has a much higher specific heat capacity than sand.\nSo the same energy from the Sun produces a much smaller temperature rise in the water.",
      "form": "short",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-calc-kettle",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a 2.0 kW kettle runs for 3.0 minutes. It heats 1.2 kg of water starting at 20 °C. Assuming no energy is lost, calculate the energy supplied and the final temperature of the water. (c = 4200 J/(kg °C))",
      "modelAnswer": "Energy = Pt = 2000 × 180 = 360 000 J.\nΔθ = 360 000 ÷ (1.2 × 4200) = 71.4 °C, so the final temperature is about 91 °C.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Energy supplied",
            "value": 360000.0,
            "unit": "J"
          },
          {
            "label": "Final temperature",
            "value": 91.4286,
            "unit": "°C",
            "unitGiven": true,
            "tol": 0.6,
            "ecf": "20 + a1 / (1.2 * 4200)"
          }
        ]
      }
    },
    {
      "id": "specific-heat-capacity.p-calc-block",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** a 50 W heater warms a 0.80 kg aluminium block for 10 minutes. Its temperature rises by 42 °C. Calculate the specific heat capacity of aluminium given by this experiment.",
      "modelAnswer": "Energy = Pt = 50 × 600 = 30 000 J.\nc = ΔE ÷ (mΔθ) = 30 000 ÷ (0.80 × 42).\nc = 893, about 890 J/(kg °C).",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Specific heat capacity",
            "value": 892.857,
            "unit": "J/(kg °C)",
            "tol": 5
          }
        ],
        "method": [
          {
            "text": "Energy = Pt = 50 × 600 = 30 000 J",
            "eq": "power",
            "sub": "50*600",
            "value": 30000.0
          },
          {
            "text": "Uses c = ΔE ÷ (mΔθ): 30 000 ÷ (0.80 × 42)",
            "eq": "shc",
            "sub": [
              "30000/(0.8*42)",
              "30000/33.6"
            ]
          }
        ]
      }
    },
    {
      "id": "specific-heat-capacity.p-calc-mass",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** 50 400 J raises the temperature of some water by 12 °C. Calculate the mass of the water. (c = 4200 J/(kg °C))",
      "modelAnswer": "m = ΔE ÷ (cΔθ) = 50 400 ÷ (4200 × 12).\nSo the mass of the water is m = 1.0 kg.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Mass",
            "value": 1.0,
            "unit": "kg"
          }
        ],
        "method": [
          {
            "text": "Uses m = ΔE ÷ (cΔθ): 50 400 ÷ (4200 × 12)",
            "eq": "shc",
            "sub": [
              "50400/(4200*12)",
              "50400/50400"
            ]
          }
        ]
      }
    },
    {
      "id": "specific-heat-capacity.p-desc-liquid",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "**Extended:** describe an experiment to measure the specific heat capacity of water.",
      "modelAnswer": "Measure the mass of water in an insulated beaker using a balance.\nRecord the starting temperature with a thermometer; put an immersion heater in the water.\nSwitch on the heater for a measured time, stirring, and find the energy supplied (joulemeter, or power × time).\nRecord the final temperature; calculate c = ΔE ÷ (mΔθ).",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-x-heat-plot",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "**Extended:** a 50 W heater warms a 1.0 kg aluminium block. Plot temperature against time, draw the line of best fit and find its gradient.",
      "points": [
        [
          0,
          20.0
        ],
        [
          2,
          26.6
        ],
        [
          4,
          33.2
        ],
        [
          6,
          40.0
        ],
        [
          8,
          46.4
        ],
        [
          10,
          53.3
        ]
      ],
      "x": {
        "label": "time / min",
        "max": 10,
        "step": 2
      },
      "y": {
        "label": "temperature / °C",
        "max": 60,
        "step": 10
      },
      "gradientMeaning": "the rate of temperature rise (°C per minute)",
      "explanation": "The line is straight: the temperature rises at a steady rate, about 3.32 °C per minute. The heater supplies 50 × 60 = 3000 J per minute, so c = 3000 ÷ (1.0 × 3.32), about 900 J/(kg °C).",
      "form": "practical",
      "table": [
        [
          "0",
          "20.0"
        ],
        [
          "2",
          "26.6"
        ],
        [
          "4",
          "33.2"
        ],
        [
          "6",
          "40.0"
        ],
        [
          "8",
          "46.4"
        ],
        [
          "10",
          "53.3"
        ]
      ],
      "gradientUnit": "°C/min",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-x-joulemeter",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a joulemeter reads 12 450 J at the start and 38 050 J at the end of an experiment. How much energy was supplied?",
      "answer": 25600,
      "tolerance": 10,
      "explanation": "38 050 − 12 450 = 25 600 J.",
      "form": "practical",
      "unit": "J",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-x-lid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why should a lid be put on the beaker when finding the specific heat capacity of water?",
      "options": [
        {
          "text": "To reduce energy lost by evaporation and convection",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To stop the thermometer falling",
          "feedback": "It's to reduce losses."
        },
        {
          "text": "To measure the mass",
          "feedback": "Mass is measured with a balance."
        },
        {
          "text": "To increase the temperature rise above what the heater supplies",
          "feedback": "It only reduces losses."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "specific-heat-capacity.p-x-wait",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** after switching off the heater, the block's temperature keeps rising for a short time. What should the student record?",
      "options": [
        {
          "text": "Nothing: the experiment failed",
          "feedback": "This is normal: record the maximum."
        },
        {
          "text": "The highest temperature reached",
          "correct": true,
          "feedback": "Yes. Energy is still spreading through the block."
        },
        {
          "text": "The temperature when the heater is switched off",
          "feedback": "It keeps rising, so wait for the maximum."
        },
        {
          "text": "The room temperature",
          "feedback": "Record the block's highest temperature."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "specific-heat-capacity.p-st-block",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a student finds the specific heat capacity of a 1.0 kg steel block using a 40 W heater for 5.0 minutes. The temperature rises from 21 °C to 47 °C.",
      "parts": [
        {
          "kind": "written",
          "id": "specific-heat-capacity.p-st-block-1",
          "question": "Calculate the energy supplied by the heater.",
          "modelAnswer": "Energy = Pt = 40 × 300.\nEnergy = 12 000 J.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Energy supplied",
                "value": 12000.0,
                "unit": "J"
              }
            ],
            "method": [
              {
                "text": "Uses E = Pt: 40 × 300",
                "eq": "power",
                "sub": "40*300"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "specific-heat-capacity.p-st-block-2",
          "question": "Calculate the specific heat capacity of steel from these results.",
          "modelAnswer": "Δθ = 47 − 21 = 26 °C; c = 12 000 ÷ (1.0 × 26).\nc = 462, about 460 J/(kg °C).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Specific heat capacity",
                "value": 461.538,
                "unit": "J/(kg °C)",
                "tol": 3,
                "ecf": "p1 / 26"
              }
            ],
            "method": [
              {
                "text": "Δθ = 26 °C; uses c = ΔE ÷ (mΔθ): 12 000 ÷ (1.0 × 26)",
                "eq": "shc",
                "value": 26.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "specific-heat-capacity.p-st-block-3",
          "question": "The accepted value is 450 J/(kg °C). Suggest why the student's value is higher.",
          "modelAnswer": "Some energy was lost to the surroundings, so the temperature rise was smaller.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-mix",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** 0.5 kg of water at 80 °C is mixed with 0.5 kg of water at 20 °C. Ignoring losses, what is the final temperature?",
      "options": [
        {
          "text": "100 °C",
          "feedback": "Temperatures don't add."
        },
        {
          "text": "50 °C",
          "correct": true,
          "feedback": "Yes. Equal masses of the same substance: the average."
        },
        {
          "text": "40 °C",
          "feedback": "Halfway between 20 and 80 is 50."
        },
        {
          "text": "60 °C",
          "feedback": "Equal masses meet halfway."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-heater-store",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why do some storage heaters use water or concrete?",
      "options": [
        {
          "text": "They expand a lot",
          "feedback": "The point is storing energy."
        },
        {
          "text": "They are good conductors",
          "feedback": "The point is energy storage."
        },
        {
          "text": "They are light",
          "feedback": "Concrete is heavy."
        },
        {
          "text": "Their high specific heat capacity stores a lot of energy per degree",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-graph-grad",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** two blocks of equal mass are heated by identical heaters. Block X's temperature rises twice as fast as block Y's. Which statement is correct?",
      "options": [
        {
          "text": "X has twice the specific heat capacity of Y",
          "feedback": "Faster rise means lower c."
        },
        {
          "text": "X has a larger mass",
          "feedback": "The masses are equal."
        },
        {
          "text": "X has half the specific heat capacity of Y",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They have the same c",
          "feedback": "Different rates, different c."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-units-k",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** which unit is equivalent to J/(kg °C)?",
      "options": [
        {
          "text": "J/kg",
          "feedback": "The temperature part is missing."
        },
        {
          "text": "W/(kg °C)",
          "feedback": "W is J/s, not J."
        },
        {
          "text": "J K",
          "feedback": "Wrong form."
        },
        {
          "text": "J/(kg K)",
          "correct": true,
          "feedback": "Yes. A temperature change of 1 °C is a change of 1 K."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-internal-explain",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a block of ice melts at 0 °C. What happens to its internal energy?",
      "options": [
        {
          "text": "It increases, although its temperature doesn't",
          "correct": true,
          "feedback": "Yes. Energy goes into changing the state."
        },
        {
          "text": "It becomes zero",
          "feedback": "It increases."
        },
        {
          "text": "It stays the same, because the temperature is constant",
          "feedback": "Energy is still supplied to the particles."
        },
        {
          "text": "It decreases",
          "feedback": "It gains energy."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-best-c",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** which material would make the best liquid for a car's cooling system?",
      "options": [
        {
          "text": "One that evaporates easily",
          "feedback": "It would be lost."
        },
        {
          "text": "One with a low boiling point",
          "feedback": "It would boil."
        },
        {
          "text": "One with a low specific heat capacity",
          "feedback": "It would heat up too quickly."
        },
        {
          "text": "One with a high specific heat capacity",
          "correct": true,
          "feedback": "Yes. It absorbs a lot of energy for a small temperature rise."
        }
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-def-internal-ext",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** describe an increase in the temperature of an object in terms of its particles.",
      "modelAnswer": "The average kinetic energy of all the particles in the object increases.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-short-errors",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** suggest two ways to improve the accuracy of an experiment to find the specific heat capacity of a metal block.",
      "modelAnswer": "Insulate the block (and use a lid / put it on an insulating mat) to reduce energy losses.\nPut a drop of oil in the thermometer hole for good thermal contact (and use a joulemeter to measure the energy).",
      "form": "short",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-calc-mix",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** 0.20 kg of water at 80 °C is mixed with 0.30 kg of water at 20 °C. Assuming no energy is lost, calculate the final temperature.",
      "modelAnswer": "Energy lost by hot water = energy gained by cold water: 0.20 × 4200 × (80 − T) = 0.30 × 4200 × (T − 20).\n16 − 0.20T = 0.30T − 6, so 0.50T = 22.\nSo the final temperature is T = 44 °C.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Final temperature",
            "value": 44.0,
            "unit": "°C",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Energy lost by hot water = energy gained by cold water: 0.20 × 4200 × (80 − T) = 0.30 × 4200 × (T − 20)",
            "eq": "shc"
          },
          {
            "text": "Simplifies to 0.50T = 22",
            "value": 22.0
          }
        ]
      }
    },
    {
      "id": "specific-heat-capacity.p-calc-loss",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a 40 W heater runs for 5.0 minutes. A 1.0 kg block rises in temperature by 12 °C. The block's specific heat capacity is 900 J/(kg °C). Calculate the energy supplied and the energy lost to the surroundings.",
      "modelAnswer": "Energy supplied = 40 × 300 = 12 000 J.\nEnergy to the block = 1.0 × 900 × 12 = 10 800 J, so 1200 J was lost.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Energy supplied",
            "value": 12000.0,
            "unit": "J"
          },
          {
            "label": "Energy lost",
            "value": 1200.0,
            "unit": "J",
            "ecf": "a1 - 10800"
          }
        ]
      }
    },
    {
      "id": "specific-heat-capacity.p-calc-oil",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** the temperature of 0.40 kg of oil rises by 25 K. Oil's specific heat capacity is 2000 J/(kg °C). Calculate the energy transferred.",
      "modelAnswer": "ΔE = mcΔθ = 0.40 × 2000 × 25 (a change of 25 K is a change of 25 °C).\nSo the energy transferred is ΔE = 20 000 J.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Energy",
            "value": 20000.0,
            "unit": "J"
          }
        ],
        "method": [
          {
            "text": "Uses ΔE = mcΔθ: 0.40 × 2000 × 25",
            "eq": "shc",
            "sub": [
              "0.4*2000*25",
              "0.4*25*2000",
              "2000*0.4*25",
              "2000*25*0.4",
              "25*0.4*2000",
              "25*2000*0.4"
            ]
          }
        ]
      }
    },
    {
      "id": "specific-heat-capacity.p-desc-solid",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** describe an experiment to find the specific heat capacity of a metal block, including how to calculate the result and one source of error.",
      "modelAnswer": "Measure the mass of the block with a balance; insert a heater and a thermometer into its holes.\nRecord the starting temperature, switch on the heater for a measured time, and measure the energy supplied (joulemeter or P × t).\nRecord the highest temperature reached; calculate c = ΔE ÷ (mΔθ).\nEnergy is lost to the surroundings, so the value is too high: insulate the block to reduce this.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-x-heat-scale",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** a 60 W heater warms 0.50 kg of oil. Choose suitable scales, plot temperature against time, draw the line of best fit and find its gradient.",
      "points": [
        [
          0,
          18.0
        ],
        [
          60,
          21.5
        ],
        [
          120,
          25.2
        ],
        [
          180,
          28.6
        ],
        [
          240,
          32.3
        ],
        [
          300,
          35.9
        ]
      ],
      "x": {
        "label": "time / s",
        "max": 300,
        "step": 60
      },
      "y": {
        "label": "temperature / °C",
        "max": 40,
        "step": 5,
        "min": 15
      },
      "gradientMeaning": "the rate of temperature rise (°C per second)",
      "explanation": "Suitable scales use more than half the grid. The gradient, about 0.0597 °C/s, gives c = P ÷ (m × gradient) = 60 ÷ (0.50 × 0.0597), about 2000 J/(kg °C).",
      "form": "practical",
      "scaleChoices": {
        "x": [
          30,
          60,
          100
        ],
        "y": [
          2,
          5,
          10
        ],
        "squares": [
          5,
          5
        ]
      },
      "table": [
        [
          "0",
          "18.0"
        ],
        [
          "60",
          "21.5"
        ],
        [
          "120",
          "25.2"
        ],
        [
          "180",
          "28.6"
        ],
        [
          "240",
          "32.3"
        ],
        [
          "300",
          "35.9"
        ]
      ],
      "gradientUnit": "°C/s",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-x-delta",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a thermometer reads 21.5 °C before heating and 46.0 °C after. A 0.50 kg block received 11 000 J. Calculate the specific heat capacity, to 2 significant figures.",
      "answer": 900,
      "tolerance": 10,
      "explanation": "Δθ = 46.0 − 21.5 = 24.5 °C; c = 11 000 ÷ (0.50 × 24.5) = 898, which is 900 J/(kg °C) to 2 significant figures.",
      "form": "practical",
      "unit": "J/(kg °C)",
      "units": [
        "J/kg°C",
        "J/(kg°C)",
        "J/kgK",
        "J/(kgK)"
      ],
      "sigFigs": [
        2,
        2
      ],
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-prac-graph",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** explain why plotting a graph of temperature against time gives a more reliable value of c than using just the first and last readings.",
      "modelAnswer": "The gradient uses all the readings, so a single bad reading has less effect.\nAnomalous points can be spotted and ignored.\nThe straight part of the graph can be used, avoiding the start when the heater is warming up.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "specific-heat-capacity.p-st-mix",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** to cool a hot drink, 0.10 kg of cold water at 10 °C is added to 0.20 kg of tea at 85 °C. Treat the tea as water (c = 4200 J/(kg °C)) and ignore losses.",
      "parts": [
        {
          "kind": "written",
          "id": "specific-heat-capacity.p-st-mix-1",
          "question": "Write an equation showing that the energy lost by the tea equals the energy gained by the water, with the final temperature T.",
          "modelAnswer": "0.20 × 4200 × (85 − T) = 0.10 × 4200 × (T − 10).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "specific-heat-capacity.p-st-mix-2",
          "question": "Calculate T.",
          "modelAnswer": "17 − 0.20T = 0.10T − 1, so 0.30T = 18.\nSo the final temperature is T = 60 °C.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Final temperature",
                "value": 60.0,
                "unit": "°C",
                "unitGiven": true
              }
            ],
            "method": [
              {
                "text": "Simplifies to 0.30T = 18",
                "value": 18.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "specific-heat-capacity.p-st-mix-3",
          "question": "In practice the final temperature is lower. Suggest why.",
          "modelAnswer": "Energy is also lost to the cup and the surroundings (and by evaporation).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "specific-heat-capacity.p-st-mix-4",
          "question": "What happens to the internal energy of the cold water?",
          "options": [
            {
              "text": "It stays the same",
              "feedback": "It rises."
            },
            {
              "text": "It increases",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It decreases",
              "feedback": "It warms up."
            },
            {
              "text": "It becomes zero",
              "feedback": "It rises."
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
