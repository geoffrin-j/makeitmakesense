import type { Topic } from "../../schema";

export const electricalEnergy: Topic = {
  id: "electrical-energy",
  title: "Electrical energy and power",
  summary: "An electricity bill charges for \"units\", not joules. Where the energy in a circuit goes, P = IV, E = IVt, and the kilowatt-hour.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["An electricity bill says a family used 300 units last month. Each unit costs 20 cents."],
      question: {
        kind: "mcq",
        id: "electrical-energy.unit",
        question: "What is one \"unit\" of electricity?",
        options: [
          { text: "One kilowatt-hour: the energy a 1 kW appliance uses in 1 hour", correct: true, feedback: "Yes. It's a big unit of energy: 3.6 million joules." },
          { text: "One joule", feedback: "A joule is tiny; bills use kilowatt-hours." },
          { text: "One kilowatt", feedback: "A kilowatt is a power, not an amount of energy." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Electric circuits **transfer energy** from a **source** of electrical energy (a cell, battery or the mains supply) to the **components** in the circuit, and then into the **surroundings**: a lamp transfers energy by light and heating, a heater by heating, a motor makes things move (and warms a little), a speaker makes sound.",
      ],
    },
    {
      type: "name-it",
      term: "Electrical power",
      statement: "Power P = current × potential difference: P = IV. P in watts (W), I in amperes, V in volts.",
      formula: "P = IV",
    },
    {
      type: "name-it",
      term: "Electrical energy",
      statement: "Energy transferred E = IVt, where t is the time in seconds. E is in joules (J). (This is just E = Pt.)",
      formula: "E = IVt",
    },
    {
      type: "worked",
      problem: "A kettle on a 230 V supply takes a current of 10 A. Calculate its power, and the energy it transfers in 2.0 minutes.",
      steps: ["P = IV = 10 × 230 = 2300 W.", "t = 2.0 × 60 = 120 s.", "E = IVt = 10 × 230 × 120."],
      answer: "P = 2300 W (2.3 kW); E = 276 000 J (2.8 × 10⁵ J)",
    },
    {
      type: "visual",
      visual: "kwh-cost",
      caption: "Choose an appliance and how long it is on.",
    },
    {
      type: "name-it",
      term: "Kilowatt-hour (kW h)",
      statement: "The energy transferred by a 1 kW appliance in 1 hour. 1 kW h = 1000 W × 3600 s = 3 600 000 J. Energy in kW h = power in kW × time in hours. Cost = number of kW h × cost per kW h.",
    },
    {
      type: "worked",
      problem: "A 3.0 kW heater is on for 4.0 hours a day. Electricity costs 20 cents per kW h. Calculate the cost each day.",
      steps: ["Energy = 3.0 kW × 4.0 h = 12 kW h.", "Cost = 12 × 20 cents."],
      answer: "240 cents",
    },
    {
      type: "trap",
      messages: ["A student calculates the energy used by a 2 kW heater on for 30 minutes as 2 × 30 = 60 kW h."],
      question: {
        kind: "mcq",
        id: "electrical-energy.trap-hours",
        question: "What's the correct energy?",
        options: [
          { text: "1 kW h", correct: true, feedback: "Yes. 30 minutes = 0.5 h; 2 kW × 0.5 h = 1 kW h." },
          { text: "60 kW h", feedback: "That's the trap: the time must be in hours." },
          { text: "3600 kW h", feedback: "Use hours with kW." },
          { text: "120 kW h", feedback: "30 minutes is half an hour." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "electrical-energy.teach",
      prompt: "Teach it: explain what a kilowatt-hour is, and show how to work out the cost of running a 1.5 kW iron for 2 hours at 20 cents per kW h.",
      modelAnswer:
        "A kilowatt-hour is the energy transferred by an appliance of power 1 kW in 1 hour, which is 3.6 million joules. Energy in kW h = power in kW × time in hours, so the iron uses 1.5 × 2 = 3.0 kW h. The cost is 3.0 × 20 = 60 cents.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "electrical-energy.exam-power",
          question: "A lamp on a 12 V supply takes a current of 2.0 A. What is its power?",
          options: [
            { text: "24 W", correct: true, feedback: "Yes. P = IV." },
            { text: "6.0 W", feedback: "Multiply, don't divide." },
            { text: "14 W", feedback: "Multiply I and V." },
            { text: "0.17 W", feedback: "P = IV = 2.0 × 12." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "electrical-energy.exam-kwh",
          question: "Define the kilowatt-hour. [1]",
          modelAnswer: "The energy transferred by a 1 kW appliance in 1 hour (3.6 × 10⁶ J).",
        },
        {
          format: "structured",
          kind: "written",
          id: "electrical-energy.exam-energy",
          question: "A 6.0 V battery drives a current of 0.50 A through a motor for 40 s. Calculate the energy transferred. [2]",
          modelAnswer: "E = IVt = 0.50 × 6.0 × 40.\nE = 120 J.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Kilowatt-hour", meaning: "The energy transferred by a 1 kW appliance in 1 hour (3.6 × 10⁶ J)." }],
      formulas: [
        { tex: "P = IV", note: "Power = current × p.d.", units: "W" },
        { tex: "E = IVt", note: "t in seconds.", units: "J" },
      ],
      points: [
        "Circuits transfer energy from the source to the components and then to the surroundings.",
        "Energy (kW h) = power (kW) × time (h). Cost = kW h × price per kW h.",
      ],
      mistakes: ["With kW h, use kW and hours; with joules, use W and seconds.", "Don't confuse power (kW) with energy (kW h)."],
      examTips: ["Show the units at each step of a cost calculation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electrical-energy.p-power-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A heater takes a current of 4.0 A from a 230 V supply. What is its power?",
      "options": [
        {
          "text": "920 W",
          "correct": true,
          "feedback": "Yes. P = IV."
        },
        {
          "text": "0.017 W",
          "feedback": "P = IV = 4.0 × 230."
        },
        {
          "text": "234 W",
          "feedback": "Multiply I and V."
        },
        {
          "text": "57.5 W",
          "feedback": "Multiply, don't divide."
        }
      ]
    },
    {
      "id": "electrical-energy.p-kwh-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a kilowatt-hour?",
      "options": [
        {
          "text": "The energy transferred by a 1 kW appliance in 1 hour",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A unit of power",
          "feedback": "It's a unit of energy."
        },
        {
          "text": "The time a 1 kW appliance runs",
          "feedback": "It's energy."
        },
        {
          "text": "1000 W",
          "feedback": "That's a kilowatt."
        }
      ]
    },
    {
      "id": "electrical-energy.p-kwh-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A 2 kW heater is used for 3 hours. How much energy does it use?",
      "options": [
        {
          "text": "5 kW h",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "6 kW h",
          "correct": true,
          "feedback": "Yes. 2 × 3."
        },
        {
          "text": "0.67 kW h",
          "feedback": "Multiply power by time."
        },
        {
          "text": "6000 kW h",
          "feedback": "Use kW and hours."
        }
      ]
    },
    {
      "id": "electrical-energy.p-transfer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A battery-powered torch is switched on. Where does the energy go?",
      "options": [
        {
          "text": "It stays in the wires",
          "feedback": "It ends up in the surroundings."
        },
        {
          "text": "From the lamp to the battery",
          "feedback": "The battery is the source."
        },
        {
          "text": "It is destroyed in the lamp",
          "feedback": "Energy is transferred, not destroyed."
        },
        {
          "text": "From the battery to the lamp, then to the surroundings by light and heating",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "electrical-energy.p-cost",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Electricity costs 20 cents per kW h. How much does 5 kW h cost?",
      "options": [
        {
          "text": "4 cents",
          "feedback": "Multiply: 5 × 20."
        },
        {
          "text": "25 cents",
          "feedback": "Multiply, don't add."
        },
        {
          "text": "20 cents",
          "feedback": "That's for 1 kW h."
        },
        {
          "text": "100 cents",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "electrical-energy.p-def-kwh",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define the kilowatt-hour.",
      "modelAnswer": "The energy transferred by an appliance of power 1 kW in 1 hour.",
      "form": "definition"
    },
    {
      "id": "electrical-energy.p-calc-power",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A hair dryer takes a current of 5.0 A from a 230 V supply. Calculate its power.",
      "modelAnswer": "P = IV = 5.0 × 230.\nP = 1150 W.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Power",
            "value": 1150.0,
            "unit": "W"
          }
        ],
        "method": [
          {
            "text": "Uses P = IV: 5.0 × 230",
            "eq": "pvi",
            "sub": "5*230"
          }
        ]
      }
    },
    {
      "id": "electrical-energy.p-calc-kwh-cost",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A 1.5 kW heater is on for 4.0 hours. Electricity costs 20 cents per kW h. Calculate the cost.",
      "modelAnswer": "Energy = 1.5 × 4.0.\nEnergy = 6.0 kW h.\nCost = 6.0 × 20 = 120 cents.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Energy",
            "value": 6.0,
            "unit": "kW h"
          },
          {
            "label": "Cost",
            "value": 120.0,
            "unit": "cents",
            "ecf": "20 * a1"
          }
        ],
        "method": [
          {
            "text": "Energy = 1.5 kW × 4.0 h",
            "eq": "kwh",
            "sub": "1.5*4"
          }
        ]
      }
    },
    {
      "id": "electrical-energy.p-desc-energy",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the energy transfers when a battery-powered fan is switched on.",
      "modelAnswer": "Energy is transferred from the chemical store of the battery to the circuit (electrically).\nThe motor transfers it to the kinetic store of the blades.\nSome is transferred to the surroundings by heating and sound.",
      "form": "descriptive"
    },
    {
      "id": "electrical-energy.p-st-kettle",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "An electric kettle is labelled 230 V, 2300 W.",
      "parts": [
        {
          "kind": "written",
          "id": "electrical-energy.p-st-kettle-1",
          "question": "Calculate the current the kettle takes.",
          "modelAnswer": "I = P ÷ V = 2300 ÷ 230.\nI = 10 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Current",
                "value": 10.0,
                "unit": "A"
              }
            ],
            "method": [
              {
                "text": "Uses I = P ÷ V: 2300 ÷ 230",
                "eq": "pvi",
                "sub": "2300/230"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "electrical-energy.p-st-kettle-2",
          "question": "The kettle is used for 0.1 hours a day. Calculate the energy used each day in kW h.",
          "modelAnswer": "Energy = 2.3 kW × 0.1 h.\nEnergy = 0.23 kW h.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Energy",
                "value": 0.23,
                "unit": "kW h"
              }
            ],
            "method": [
              {
                "text": "Energy = 2.3 kW × 0.1 h",
                "eq": "kwh",
                "sub": "2.3*0.1"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "electrical-energy.p-st-kettle-3",
          "question": "Where does most of the electrical energy go?",
          "options": [
            {
              "text": "Sound",
              "feedback": "Only a little."
            },
            {
              "text": "The thermal store of the water",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "The kinetic store of the kettle",
              "feedback": "The kettle doesn't move."
            },
            {
              "text": "Light",
              "feedback": "Only a little."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "electrical-energy.p-ivt",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 12 V motor takes a current of 2.0 A for 10 s. How much energy does it transfer?",
      "options": [
        {
          "text": "240 J",
          "correct": true,
          "feedback": "Yes. E = IVt."
        },
        {
          "text": "2.4 J",
          "feedback": "E = IVt."
        },
        {
          "text": "60 J",
          "feedback": "E = IVt = 2.0 × 12 × 10."
        },
        {
          "text": "24 J",
          "feedback": "Multiply by the time too."
        }
      ]
    },
    {
      "id": "electrical-energy.p-kwh-j",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many joules are there in 1 kW h?",
      "options": [
        {
          "text": "60 000 J",
          "feedback": "1000 × 3600."
        },
        {
          "text": "1000 J",
          "feedback": "That's 1 kW for 1 second."
        },
        {
          "text": "3600 J",
          "feedback": "That's 1 W for 1 hour."
        },
        {
          "text": "3 600 000 J",
          "correct": true,
          "feedback": "Yes. 1000 W × 3600 s."
        }
      ]
    },
    {
      "id": "electrical-energy.p-minutes",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 2.0 kW heater is on for 45 minutes. How much energy does it use?",
      "options": [
        {
          "text": "90 kW h",
          "feedback": "Convert minutes to hours."
        },
        {
          "text": "22.5 kW h",
          "feedback": "45 minutes = 0.75 h."
        },
        {
          "text": "2.25 kW h",
          "feedback": "45 minutes is 0.75 hours."
        },
        {
          "text": "1.5 kW h",
          "correct": true,
          "feedback": "Yes. 2.0 × 0.75 h."
        }
      ]
    },
    {
      "id": "electrical-energy.p-which-more",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which uses more energy: a 100 W lamp on for 10 hours, or a 2 kW kettle on for 15 minutes?",
      "options": [
        {
          "text": "It can't be worked out",
          "feedback": "Use power × time."
        },
        {
          "text": "The kettle",
          "feedback": "2 kW × 0.25 h = 0.5 kW h; the lamp uses 1 kW h."
        },
        {
          "text": "They use the same",
          "feedback": "The lamp uses twice as much."
        },
        {
          "text": "The lamp: 1 kW h compared with 0.5 kW h",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "electrical-energy.p-short-transfer",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain how energy is transferred from the mains supply to the surroundings by an electric heater.",
      "modelAnswer": "The current transfers energy electrically from the supply to the heating element.\nThe hot element transfers energy to the surroundings by heating (and radiation).",
      "form": "short"
    },
    {
      "id": "electrical-energy.p-calc-energy",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 9.0 V battery supplies a current of 0.20 A to a radio for 30 minutes. Calculate the energy transferred.",
      "modelAnswer": "E = IVt = 0.20 × 9.0 × 1800.\nE = 3240 J.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Energy",
            "value": 3240.0,
            "unit": "J"
          }
        ],
        "method": [
          {
            "text": "Uses E = IVt with t = 1800 s",
            "eq": "eivt",
            "sub": [
              "0.2*9*1800",
              "0.2*1800*9",
              "9*0.2*1800",
              "9*1800*0.2",
              "1800*0.2*9",
              "1800*9*0.2"
            ]
          }
        ]
      }
    },
    {
      "id": "electrical-energy.p-desc-cost",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how to calculate the cost of using an electrical appliance for a given time.",
      "modelAnswer": "Convert the power of the appliance to kilowatts and the time to hours.\nEnergy used (kW h) = power (kW) × time (h).\nCost = energy used (kW h) × cost per kW h.",
      "form": "descriptive"
    },
    {
      "id": "electrical-energy.p-st-bill",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A family uses a 3.0 kW electric shower for 0.50 hours each day. Electricity costs 25 cents per kW h.",
      "parts": [
        {
          "kind": "written",
          "id": "electrical-energy.p-st-bill-1",
          "question": "Calculate the energy used each day in kW h.",
          "modelAnswer": "Energy = 3.0 × 0.50.\nEnergy = 1.5 kW h.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Energy",
                "value": 1.5,
                "unit": "kW h"
              }
            ],
            "method": [
              {
                "text": "Energy = 3.0 kW × 0.50 h",
                "eq": "kwh",
                "sub": "3*0.5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "electrical-energy.p-st-bill-2",
          "question": "Calculate the cost of using the shower for 30 days.",
          "modelAnswer": "Energy for 30 days = 45 kW h.\nCost = 45 × 25 = 1125 cents.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Cost",
                "value": 1125.0,
                "unit": "cents",
                "ecf": "30 * 25 * p1"
              }
            ],
            "method": [
              {
                "text": "Energy for 30 days = 45 kW h",
                "value": 45.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "electrical-energy.p-st-bill-3",
          "question": "The shower runs on 230 V. Calculate the current it takes.",
          "modelAnswer": "I = P ÷ V = 3000 ÷ 230.\nI = 13 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Current",
                "value": 13.0435,
                "unit": "A"
              }
            ],
            "method": [
              {
                "text": "Uses I = P ÷ V: 3000 ÷ 230",
                "eq": "pvi",
                "sub": "3000/230"
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
    {
      "id": "electrical-energy.p-p-r",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 12 V lamp has a resistance of 24 Ω. What is its power?",
      "options": [
        {
          "text": "0.5 W",
          "feedback": "That's the current in A."
        },
        {
          "text": "288 W",
          "feedback": "Find I first: 12 ÷ 24."
        },
        {
          "text": "6.0 W",
          "correct": true,
          "feedback": "Yes. I = 0.50 A; P = IV."
        },
        {
          "text": "2.0 W",
          "feedback": "P = IV = 0.50 × 12."
        }
      ]
    },
    {
      "id": "electrical-energy.p-kwh-from-j",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An appliance transfers 7 200 000 J. How many kW h is this?",
      "options": [
        {
          "text": "120 kW h",
          "feedback": "Divide by 3 600 000."
        },
        {
          "text": "7200 kW h",
          "feedback": "1 kW h is 3 600 000 J."
        },
        {
          "text": "0.5 kW h",
          "feedback": "Divide by 3.6 million."
        },
        {
          "text": "2.0 kW h",
          "correct": true,
          "feedback": "Yes. 7 200 000 ÷ 3 600 000."
        }
      ]
    },
    {
      "id": "electrical-energy.p-cheaper",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An LED bulb (10 W) replaces a filament bulb (60 W) giving the same light. Both are on for 1000 hours. How much energy is saved?",
      "options": [
        {
          "text": "50 kW h",
          "correct": true,
          "feedback": "Yes. 0.050 kW × 1000 h."
        },
        {
          "text": "60 kW h",
          "feedback": "That's the filament bulb's use."
        },
        {
          "text": "10 kW h",
          "feedback": "That's the LED's use."
        },
        {
          "text": "50 000 kW h",
          "feedback": "Use kW: 0.050 kW."
        }
      ]
    },
    {
      "id": "electrical-energy.p-same-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 500 W microwave and a 1000 W microwave heat the same food the same amount. How do their times compare?",
      "options": [
        {
          "text": "The same time",
          "feedback": "Lower power needs more time for the same energy."
        },
        {
          "text": "The 500 W one takes four times as long",
          "feedback": "Twice as long."
        },
        {
          "text": "The 500 W one takes twice as long",
          "correct": true,
          "feedback": "Yes. Same energy, half the power."
        },
        {
          "text": "The 1000 W one takes twice as long",
          "feedback": "Higher power is quicker."
        }
      ]
    },
    {
      "id": "electrical-energy.p-lamp-i",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 60 W lamp works on a 230 V supply. What current does it take?",
      "options": [
        {
          "text": "0.26 A",
          "correct": true,
          "feedback": "Yes. I = P ÷ V."
        },
        {
          "text": "3.8 A",
          "feedback": "Divide P by V, not V by P."
        },
        {
          "text": "13 800 A",
          "feedback": "Divide, don't multiply."
        },
        {
          "text": "0.0038 A",
          "feedback": "60 ÷ 230 = 0.26."
        }
      ]
    },
    {
      "id": "electrical-energy.p-short-efficient",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "An LED lamp gives the same light as a filament lamp but has a much lower power. Explain why it is cheaper to run.",
      "modelAnswer": "It transfers less energy per second (less power), so less energy (fewer kW h) is used in the same time.\nThe cost depends on the number of kW h used.",
      "form": "short"
    },
    {
      "id": "electrical-energy.p-calc-cost-mix",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A family uses a 2.5 kW washing machine for 90 minutes and a 150 W television for 6.0 hours in one day. Electricity costs 22 cents per kW h. Calculate the total cost.",
      "modelAnswer": "Washing machine: 2.5 × 1.5 = 3.75 kW h.\nTelevision: 0.15 × 6.0 = 0.90 kW h; total 4.65 kW h.\nCost = 4.65 × 22 = 102 cents.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Cost",
            "value": 102.3,
            "unit": "cents"
          }
        ],
        "method": [
          {
            "text": "Washing machine: 2.5 kW × 1.5 h = 3.75 kW h",
            "value": 3.75
          },
          {
            "text": "Television: 0.15 kW × 6.0 h = 0.90 kW h (total 4.65 kW h)",
            "value": 4.65
          }
        ]
      }
    },
    {
      "id": "electrical-energy.p-calc-time",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 2.0 kW kettle on a 230 V supply transfers 360 000 J of energy to water. Calculate the current and the time taken.",
      "modelAnswer": "I = P ÷ V = 2000 ÷ 230 = 8.7 A.\nt = E ÷ P = 360 000 ÷ 2000.\nt = 180 s.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Current",
            "value": 8.69565,
            "unit": "A"
          },
          {
            "label": "Time",
            "value": 180.0,
            "unit": "s"
          }
        ],
        "method": [
          {
            "text": "Uses t = E ÷ P: 360 000 ÷ 2000",
            "eq": "power",
            "sub": "360000/2000"
          }
        ]
      }
    },
    {
      "id": "electrical-energy.p-desc-energy-chain",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain, in terms of energy and charge, how a cell lights a lamp in a circuit.",
      "modelAnswer": "The cell does work on the charges, giving them energy (from its chemical store).\nThe charges flow round the circuit and transfer energy to the lamp's filament as they pass through it.\nThe filament transfers the energy to the surroundings by light and heating.",
      "form": "descriptive"
    },
    {
      "id": "electrical-energy.p-x-power",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A motor on a 6.0 V supply takes 0.45 A. Calculate its power to 2 significant figures.",
      "answer": 2.7,
      "tolerance": 0.02,
      "explanation": "P = IV = 0.45 × 6.0 = 2.7 W.",
      "form": "practical",
      "unit": "W",
      "sigFigs": [
        2,
        2
      ]
    },
    {
      "id": "electrical-energy.p-st-heater",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "An electric heater has a resistance of 23 Ω and is connected to a 230 V supply.",
      "parts": [
        {
          "kind": "written",
          "id": "electrical-energy.p-st-heater-1",
          "question": "Calculate the current in the heater.",
          "modelAnswer": "I = V ÷ R = 230 ÷ 23.\nI = 10 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Current",
                "value": 10.0,
                "unit": "A"
              }
            ],
            "method": [
              {
                "text": "Uses I = V ÷ R: 230 ÷ 23",
                "eq": "ohm",
                "sub": "230/23"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "electrical-energy.p-st-heater-2",
          "question": "Calculate the power of the heater.",
          "modelAnswer": "P = IV = 10 × 230.\nP = 2300 W.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Power",
                "value": 2300.0,
                "unit": "W",
                "ecf": "230 * p1"
              }
            ],
            "method": [
              {
                "text": "Uses P = IV: 10 × 230",
                "eq": "pvi",
                "sub": "10*230"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "electrical-energy.p-st-heater-3",
          "question": "Calculate the cost of using it for 5.0 hours at 20 cents per kW h.",
          "modelAnswer": "Energy = 2.3 kW × 5.0 h = 11.5 kW h.\nCost = 11.5 × 20 = 230 cents.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Cost",
                "value": 230.0,
                "unit": "cents",
                "ecf": "p2 / 1000 * 5 * 20"
              }
            ],
            "method": [
              {
                "text": "Energy = 2.3 kW × 5.0 h = 11.5 kW h",
                "value": 11.5
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
