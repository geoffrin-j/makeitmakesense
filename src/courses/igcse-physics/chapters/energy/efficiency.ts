import type { Topic } from "../../schema";

export const efficiency: Topic = {
  id: "efficiency",
  title: "Efficiency",
  summary: "An old filament bulb turned about 5% of its electricity into light; an LED manages about 40%. The rest warms the room.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two bulbs give the same brightness. Bulb A gets warm; bulb B gets very hot."],
      question: {
        kind: "mcq",
        id: "efficiency.bulbs",
        question: "Which bulb is more efficient?",
        options: [
          { text: "Bulb A", correct: true, feedback: "Yes. Same useful output (light), but A wastes less energy heating, so less input is needed for the same light." },
          { text: "Bulb B", feedback: "B gets hotter, meaning more of its input energy is wasted as heating rather than light." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "No device transfers all its input energy usefully. Some is always **wasted**, usually as heating (and sometimes sound).",
        "**Efficiency** compares the useful output with the total input. A more efficient device wastes a smaller fraction of what goes in.",
        "**Extended:** as an equation, efficiency = useful energy output ÷ total energy input. Multiply by 100% to give a percentage. It works with powers too.",
      ],
    },
    {
      type: "name-it",
      term: "Efficiency",
      intro: "Extended",
      statement: "Efficiency is the useful energy (or power) output divided by the total energy (or power) input.",
      formula: "\\text{efficiency} = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\%",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "efficiency.motor",
        question: "An electric motor takes in 500 J and lifts a load, giving it 350 J of gravitational potential energy. What is its efficiency?",
        options: [
          { text: "70%", correct: true, feedback: "Yes. 350 ÷ 500 = 0.70 = 70%. The other 150 J is wasted, mainly as heating." },
          { text: "143%", feedback: "That's input ÷ output. Efficiency is useful output ÷ total input, and can never exceed 100%." },
          { text: "30%", feedback: "That's the wasted fraction. Efficiency is the useful fraction." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "efficiency.110",
        question: "An advert claims a new motor is 110% efficient. Is that possible?",
        options: [
          { text: "No: the useful output can't be more than the input", correct: true, feedback: "Yes. That would mean creating energy, which breaks the conservation of energy." },
          { text: "Yes, with very good engineering", feedback: "Even a perfect machine could only reach 100%. Energy can't be created." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Raising efficiency saves money and resources: insulating machines, lubricating moving parts to cut friction, streamlining vehicles, and replacing filament bulbs with LEDs all reduce wasted energy.",
      ],
    },
    {
      type: "worked",
      problem: "Extended. A power station burns gas at a rate of 1500 MW (input power) and delivers 600 MW of electrical power. Find its efficiency and the wasted power.",
      steps: [
        "Efficiency = useful power output ÷ total power input = 600 ÷ 1500.",
        "= 0.40, so 40%.",
        "Wasted power = 1500 − 600 = 900 MW, mainly heating the surroundings (cooling towers, exhaust).",
      ],
      answer: "40% efficient; 900 MW wasted as heating.",
    },
    {
      type: "explain-it",
      id: "efficiency.teach",
      prompt: "Teach it: explain what efficiency means, how to calculate it, and why it can never be more than 100%.",
      modelAnswer:
        "Efficiency describes how much of the energy put into a device is transferred usefully. Efficiency = useful energy output ÷ total energy input (× 100% for a percentage), or the same with useful power output and total power input. The rest of the input is wasted, usually as heating of the surroundings. It can never be more than 100% because energy cannot be created: the useful output can't exceed the total input.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "efficiency.exam-calc",
          question: "A kettle uses 240 kJ to heat water. 216 kJ goes into the water. What is its efficiency?",
          options: [
            { text: "90%", correct: true, feedback: "Yes. 216 ÷ 240 = 0.90." },
            { text: "10%", feedback: "That's the wasted fraction." },
            { text: "111%", feedback: "Upside down: useful ÷ total." },
            { text: "24%", feedback: "Divide 216 by 240." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "efficiency.exam-define",
          question: "Extended. Define efficiency in terms of energy. [1]",
          modelAnswer: "Efficiency = useful energy output ÷ total energy input (× 100%).",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "efficiency.exam-car",
          question:
            "Extended. A car engine is 25% efficient. In one minute it receives 1.2 MJ of chemical energy from fuel. Calculate the useful energy output and the energy wasted. [3]",
          modelAnswer:
            "Useful output = efficiency × total input = 0.25 × 1.2 MJ.\nUseful output = 0.30 MJ (3.0 × 10⁵ J).\nEnergy wasted = 1.2 − 0.30 = 0.90 MJ.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Efficiency (Extended)", meaning: "Useful energy output ÷ total energy input, or useful power output ÷ total power input (× 100%)." },
      ],
      formulas: [
        { tex: "\\text{efficiency} = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\%", note: "Energy or power; never more than 100%." },
      ],
      points: [
        "Wasted energy usually heats the surroundings.",
        "Ways to improve: lubrication, insulation, streamlining, LEDs.",
        "Useful output = efficiency × total input.",
      ],
      mistakes: [
        "Don't divide input by output.",
        "Don't give efficiency a unit (it's a ratio or a percentage).",
        "Don't leave a fraction like 0.4 when the question asks for a percentage.",
      ],
      examTips: [
        "Core: describe efficiency in words (more efficient = less wasted). Extended: calculate it.",
        "Check your answer is below 100%.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "efficiency.p-prac-bulbs",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A student wants to compare how much energy two different light bulbs waste by heating. Suggest a simple, safe method.",
      "modelAnswer": "Switch on each bulb in turn for the same time, at the same brightness setting, in the same holder.\nPlace a thermometer (or temperature sensor) at the same distance from each bulb and record the temperature rise.\nThe bulb that causes the larger temperature rise wastes more energy by heating.",
      "form": "practical"
    },
    {
      "id": "efficiency.p-eff",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A motor takes in 800 J and gives 600 J of useful energy. What is its efficiency?",
      "options": [
        {
          "text": "75%",
          "correct": true,
          "feedback": "Yes. 600 ÷ 800 = 0.75."
        },
        {
          "text": "133%",
          "feedback": "That's input ÷ output: efficiency can't exceed 100%."
        },
        {
          "text": "200%",
          "feedback": "Divide the useful output by the total input."
        },
        {
          "text": "25%",
          "feedback": "That's the wasted fraction."
        }
      ],
      "extended": true
    },
    {
      "id": "efficiency.p-def-eff",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define efficiency in terms of energy and in terms of power.",
      "modelAnswer": "Efficiency = useful energy output ÷ total energy input (× 100%).\nEfficiency = useful power output ÷ total power input (× 100%).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "efficiency.p-calc-motor",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "An electric motor is supplied with 1200 J of energy and lifts a load, giving it 900 J of gravitational potential energy. Calculate its efficiency and the energy wasted.",
      "modelAnswer": "Efficiency = useful energy output ÷ total energy input = 900 ÷ 1200.\nSo the efficiency of the motor is 0.75, or 75%.\nThe energy wasted is 1200 − 900 = 300 J, mainly by heating.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Efficiency",
            "value": 75.0,
            "unit": "%"
          },
          {
            "label": "Energy wasted",
            "value": 300.0,
            "unit": "J"
          }
        ],
        "method": [
          {
            "text": "Efficiency = useful energy output ÷ total energy input: 900 ÷ 1200",
            "eq": "efficiency",
            "sub": "900/1200"
          }
        ]
      }
    },
    {
      "id": "efficiency.p-prac-motor-eval",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student measures the efficiency of a small motor by using it to lift a mass. Suggest two sources of error and one improvement.",
      "modelAnswer": "It is hard to judge exactly when the load reaches the final height, so the time and height may be inaccurate.\nThe input energy may be measured badly if the joulemeter (or ammeter and voltmeter) readings change during the lift.\nLifting through a larger height and repeating the measurements several times, then averaging, would improve the results.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "efficiency.p-st-station",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A gas-fired power station has an input power of 1500 MW from burning gas. It generates 600 MW of electrical power.",
      "parts": [
        {
          "kind": "written",
          "id": "efficiency.p-st-station-1",
          "question": "Calculate the efficiency of the power station.",
          "modelAnswer": "Efficiency = useful power output ÷ total power input = 600 ÷ 1500.\nSo the efficiency of the power station is 40%.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Efficiency",
                "value": 40.0,
                "unit": "%"
              }
            ],
            "method": [
              {
                "text": "Efficiency = useful power output ÷ total power input: 600 ÷ 1500",
                "eq": "efficiency",
                "sub": "600/1500"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "efficiency.p-st-station-2",
          "question": "Calculate the power wasted.",
          "modelAnswer": "Power wasted = 1500 − 600 = 900 MW.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Power wasted",
                "value": 900.0,
                "unit": "MW"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "efficiency.p-st-station-3",
          "question": "State where most of the wasted energy goes.",
          "modelAnswer": "It heats the surroundings, mainly through the cooling towers and hot exhaust gases.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "efficiency.p-st-station-4",
          "question": "Suggest one way the wasted energy could be put to use.",
          "modelAnswer": "The hot water or steam left over could be piped to heat nearby homes and buildings.\nThis means less extra fuel is burned for heating, so more of the energy is used usefully.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "efficiency.p-chain",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A power station is 40% efficient, and the power lines delivering its electricity are 90% efficient. What fraction of the fuel's energy reaches homes?",
      "options": [
        {
          "text": "130%",
          "feedback": "Efficiencies can't add, and can't exceed 100%."
        },
        {
          "text": "40%",
          "feedback": "The power lines waste some more: 90% of 40%."
        },
        {
          "text": "50%",
          "feedback": "Efficiencies multiply: 0.40 × 0.90."
        },
        {
          "text": "36%",
          "correct": true,
          "feedback": "Yes. 0.40 × 0.90 = 0.36."
        }
      ],
      "extended": true
    },
    {
      "id": "efficiency.p-def-eff-100",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Define efficiency and explain why no real machine can have an efficiency of 100% or more.",
      "modelAnswer": "Efficiency is the useful energy output divided by the total energy input (× 100%).\nEfficiency over 100% would mean more useful energy out than went in, which would break the principle of conservation of energy.\nIn real machines some energy is always wasted, for example heating due to friction, so the efficiency is less than 100%.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "efficiency.p-calc-hydro",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Each second, 500 kg of water falls 80 m through the turbines of a hydroelectric station. The station is 85% efficient. Calculate its electrical power output. ($g$ = 9.8 N/kg)",
      "modelAnswer": "GPE lost by the water each second = mgΔh = 500 × 9.8 × 80 = 392 000 J.\nSo the input power is 392 000 W.\nUseful output power = 0.85 × 392 000.\nSo the electrical power output is about 333 000 W (333 kW).",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Electrical power output",
            "value": 333200.0,
            "unit": "W"
          }
        ],
        "method": [
          {
            "text": "GPE lost each second: 500 × 9.8 × 80 = 392 000 J",
            "eq": "gpe",
            "value": 392000.0
          },
          {
            "text": "Input power = energy per second = 392 000 W",
            "eq": "power"
          },
          {
            "text": "Useful output = 0.85 × 392 000",
            "sub": [
              "0.85*392000",
              "392000*0.85"
            ]
          }
        ]
      }
    },
    {
      "id": "efficiency.p-desc-waste",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Explain why a fossil-fuel power station has an efficiency of only about 35–40%, and describe how the overall use of the fuel's energy could be improved.",
      "modelAnswer": "Much of the energy released by burning the fuel is wasted heating the surroundings, especially when the steam is cooled and condensed after the turbine.\nSome energy is also wasted heating the hot exhaust gases and by friction in the turbine and generator.\nEfficiency = useful electrical output ÷ total energy input, so these losses keep it well below 100%.\nUsing the waste heat to warm nearby homes or factories (combined heat and power) puts more of the fuel's energy to use.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "efficiency.p-prac-motor-plan",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Plan an experiment to find the efficiency of a small electric motor that lifts a mass. Include the measurements, the calculations and how to improve reliability.",
      "modelAnswer": "Connect the motor to a power supply through a joulemeter (or an ammeter and a voltmeter) to measure the electrical energy input.\nUse the motor to lift a known mass (weight W = mg) through a measured height h, using a metre rule.\nRecord the energy input during the lift (or E = IVt, timing the lift with a stopwatch).\nCalculate useful output = mgh and efficiency = useful output ÷ energy input × 100%.\nRepeat several times and average, lifting through a large height so the measurements are larger and errors smaller.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "efficiency.p-st-dam",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A pumped-storage hydroelectric scheme pumps water up to a reservoir at night and lets it flow down through turbines during the day. The water falls 300 m. ($g$ = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "efficiency.p-st-dam-1",
          "question": "Calculate the gravitational potential energy of 1.0 kg of water at the top, relative to the turbines.",
          "modelAnswer": "ΔEp = mgΔh = 1.0 × 9.8 × 300.\nSo each kilogram stores 2940 J.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "GPE of 1.0 kg",
                "value": 2940.0,
                "unit": "J"
              }
            ],
            "method": [
              {
                "text": "Uses ΔEp = mgΔh: 1.0 × 9.8 × 300",
                "eq": "gpe",
                "sub": [
                  "1*9.8*300",
                  "1*300*9.8",
                  "9.8*1*300",
                  "9.8*300*1",
                  "300*1*9.8",
                  "300*9.8*1",
                  "9.8*300",
                  "300*9.8"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "efficiency.p-st-dam-2",
          "question": "During peak demand, 200 000 kg of water flows down each second. Calculate the input power to the turbines.",
          "modelAnswer": "Power = energy per second = 200 000 × 2940.\nSo the input power is 5.9 × 10⁸ W (588 MW).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Input power",
                "value": 588000000.0,
                "unit": "W",
                "ecf": "200000 * p1"
              }
            ],
            "method": [
              {
                "text": "Power = energy per second: 200 000 × 2940",
                "eq": "power",
                "sub": "200000*2940"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "efficiency.p-st-dam-3",
          "question": "The scheme is 75% efficient. Calculate the electrical power output.",
          "modelAnswer": "Output = 0.75 × 588 MW.\nSo the electrical power output is about 441 MW.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Electrical power output",
                "value": 441.0,
                "unit": "MW",
                "ecf": "0.75 * p2 / 1e6"
              }
            ],
            "method": [
              {
                "text": "Output = efficiency × input: 0.75 × 588 MW",
                "eq": "efficiency",
                "sub": [
                  "0.75*588",
                  "0.75*5.88e8",
                  "0.75*588000000"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "efficiency.p-st-dam-4",
          "question": "The pumps use more energy at night than the turbines produce in the day. Suggest why the scheme is still useful.",
          "modelAnswer": "It stores energy when demand is low and releases it quickly when demand is high.\nIt can use spare electricity from power stations or wind turbines at night, so it balances supply and demand.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "efficiency.p-m-meaning",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does it mean if one motor is more efficient than another?",
      "options": [
        {
          "text": "It is more powerful",
          "feedback": "Power is about rate, not wasted energy."
        },
        {
          "text": "It wastes a smaller fraction of its input energy",
          "correct": true,
          "feedback": "Yes. More of the input is transferred usefully."
        },
        {
          "text": "It uses more energy",
          "feedback": "Efficiency compares useful output with input."
        },
        {
          "text": "It has a larger mass",
          "feedback": "Mass doesn't decide efficiency."
        }
      ]
    },
    {
      "id": "efficiency.p-m-eff",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A device takes in 200 J and gives out 80 J of useful energy. What is its efficiency?",
      "options": [
        {
          "text": "60%",
          "feedback": "That's the wasted share."
        },
        {
          "text": "120%",
          "feedback": "Efficiency can't exceed 100%."
        },
        {
          "text": "40%",
          "correct": true,
          "feedback": "Yes. 80 ÷ 200."
        },
        {
          "text": "250%",
          "feedback": "That's input ÷ output."
        }
      ],
      "extended": true
    },
    {
      "id": "efficiency.p-m-output",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An engine is 25% efficient. It is supplied with 2000 J. How much useful energy does it give out?",
      "options": [
        {
          "text": "500 J",
          "correct": true,
          "feedback": "Yes. 0.25 × 2000."
        },
        {
          "text": "8000 J",
          "feedback": "Output can't exceed input."
        },
        {
          "text": "1500 J",
          "feedback": "That's the wasted energy."
        },
        {
          "text": "80 J",
          "feedback": "That's 2000 ÷ 25."
        }
      ],
      "extended": true
    },
    {
      "id": "efficiency.p-m-chain",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A motor (50% efficient) drives a pump (80% efficient). What is the overall efficiency?",
      "options": [
        {
          "text": "30%",
          "feedback": "Multiply: 0.50 × 0.80."
        },
        {
          "text": "130%",
          "feedback": "Efficiencies don't add, and can't exceed 100%."
        },
        {
          "text": "65%",
          "feedback": "Efficiencies multiply; they don't average."
        },
        {
          "text": "40%",
          "correct": true,
          "feedback": "Yes. 0.50 × 0.80 = 0.40."
        }
      ],
      "extended": true
    },
    {
      "id": "efficiency.p-x-efficiency",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "A motor lifts a 0.50 kg mass through 0.80 m. A joulemeter shows 12.0 J of electrical energy was supplied. Calculate the efficiency. ($g$ = 9.8 N/kg)",
      "answer": 32.7,
      "tolerance": 0.5,
      "explanation": "Useful output = mgh = 0.50 × 9.8 × 0.80 = 3.92 J. Efficiency = 3.92 ÷ 12.0 × 100 = 32.7% (33% to 2 significant figures).",
      "form": "practical",
      "unit": "%",
      "sigFigs": [
        2,
        3
      ],
      "extended": true
    },
  ],
  // practice-bank:end
};
