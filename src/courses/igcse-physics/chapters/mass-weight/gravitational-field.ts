import type { Topic } from "../../schema";

export const gravitationalField: Topic = {
  id: "gravitational-field",
  title: "Gravitational field strength",
  summary: "Earth pulls each kilogram with 9.8 N; Mars with only 3.7 N. That number per kilogram is the field strength.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["On Earth, a 1 kg bag of sugar weighs 9.8 N. A 2 kg bag weighs 19.6 N. A 5 kg bag weighs 49 N."],
      question: {
        kind: "mcq",
        id: "gravitational-field.per-kg",
        question: "What stays the same in all three cases?",
        options: [
          { text: "The weight of each kilogram: 9.8 N", correct: true, feedback: "Yes. Earth pulls every kilogram with 9.8 N. That's the gravitational field strength." },
          { text: "The total weight", feedback: "The total weight rises with the mass: 9.8, 19.6, 49 N." },
          { text: "The mass", feedback: "The masses are 1, 2 and 5 kg: all different." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A planet is surrounded by a **gravitational field**: a region where any mass feels a pull towards it.",
        "How strong the field is: the force on each kilogram. That's the **gravitational field strength**, $g$, in newtons per kilogram (N/kg). Near the Earth's surface, $g$ = 9.8 N/kg.",
        "So weight = mass × gravitational field strength.",
      ],
    },
    {
      type: "name-it",
      term: "Gravitational field strength",
      statement:
        "Gravitational field strength is the force per unit mass. It is equivalent to the acceleration of free fall: 9.8 N/kg is the same as 9.8 m/s².",
      formula: "g = \\frac{W}{m} \\qquad W = mg",
    },
    {
      type: "visual",
      visual: "planet-weight",
      caption: "Choose a world and a mass. The weight changes with g; the mass doesn't.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "gravitational-field.rover",
        question: "A Mars rover has a mass of 900 kg. On Mars, $g$ = 3.7 N/kg. What is its weight on Mars?",
        options: [
          { text: "3330 N", correct: true, feedback: "Yes. W = mg = 900 × 3.7 = 3330 N, about 3300 N." },
          { text: "900 N", feedback: "900 is the mass in kg. Weight in N = mass × g." },
          { text: "243 N", feedback: "That divides 900 by 3.7. Weight = mass **×** g." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why is $g$ the same number as the acceleration of free fall? Weight is the only force on a freely falling object. Each kilogram is pulled with 9.8 N, and 9.8 N on 1 kg gives an acceleration of 9.8 m/s².",
        "**Extended:** weight is the **effect of a gravitational field on a mass**. Put the same mass in a stronger field and it weighs more; in a weaker field, less; far out in space, almost nothing. The mass itself never changes.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "gravitational-field.jupiter",
        question: "Jupiter's field strength is about 25 N/kg. A 10 kg rock is taken to Jupiter's cloud tops. What happens?",
        options: [
          { text: "Its weight rises to about 250 N; its mass stays 10 kg", correct: true, feedback: "Yes. W = 10 × 25 = 250 N, about 2.5 times its Earth weight of 98 N. Mass is unchanged." },
          { text: "Its mass rises to about 25 kg", feedback: "Mass doesn't depend on the field. The stronger field increases the weight, not the mass." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A probe hangs a 0.50 kg test mass on a newton meter on an unknown moon. The meter reads 0.65 N. Find the gravitational field strength there.",
      steps: [
        "Use $g = \\dfrac{W}{m}$.",
        "$g = \\dfrac{0.65}{0.50}$ $= 1.3$ N/kg.",
        "That's about a seventh of the Earth's 9.8 N/kg, so objects there weigh a seventh of their Earth weight.",
      ],
      answer: "g = 1.3 N/kg (equivalently, the acceleration of free fall there is 1.3 m/s²).",
    },
    {
      type: "explain-it",
      id: "gravitational-field.teach",
      prompt: "Teach it: explain what \"gravitational field strength is 9.8 N/kg\" means, and why it is also the acceleration of free fall.",
      modelAnswer:
        "Gravitational field strength is the gravitational force per unit mass: 9.8 N/kg means the Earth pulls each kilogram with a force of 9.8 N, so weight = mass × g. It equals the acceleration of free fall because, when an object falls freely, its weight is the only force on it, and a force of 9.8 N on each kilogram gives an acceleration of 9.8 m/s². In a stronger field the same mass has a larger weight, but its mass is unchanged.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "gravitational-field.exam-unit",
          question: "Which unit is used for gravitational field strength?",
          options: [
            { text: "N/kg", correct: true, feedback: "Yes: force (N) per unit mass (kg)." },
            { text: "kg/N", feedback: "Upside down: it's force per unit mass." },
            { text: "N", feedback: "That's the unit of weight (a force)." },
            { text: "kg", feedback: "That's the unit of mass." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "gravitational-field.exam-define",
          question: "Define gravitational field strength. [1]",
          modelAnswer: "Gravitational field strength is the (gravitational) force per unit mass.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "gravitational-field.exam-calc",
          question:
            "A suitcase weighs 196 N on Earth ($g$ = 9.8 N/kg). Calculate (a) its mass, (b) its weight on the Moon, where $g$ = 1.6 N/kg. [3]",
          modelAnswer:
            "(a) m = W ÷ g = 196 ÷ 9.8.\nm = 20 kg.\n(b) W = mg = 20 × 1.6 = 32 N.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Gravitational field strength", meaning: "The (gravitational) force per unit mass; equivalent to the acceleration of free fall." },
        { term: "Weight (Extended)", meaning: "The effect of a gravitational field on a mass." },
      ],
      formulas: [
        { tex: "g = \\frac{W}{m}", note: "Field strength from weight and mass.", units: "N/kg" },
        { tex: "W = mg", note: "Weight from mass.", units: "N" },
      ],
      points: [
        "Earth's surface: g = 9.8 N/kg (= 9.8 m/s²). Moon ≈ 1.6 N/kg; Mars ≈ 3.7 N/kg.",
        "A stronger field gives a larger weight for the same mass.",
        "Mass stays the same; weight changes with g.",
      ],
      mistakes: [
        "Don't divide when finding weight: W = m × g.",
        "Don't forget the unit N/kg for g (or m/s² when it's an acceleration).",
      ],
      examTips: [
        "The question paper gives \"take the weight of 1.0 kg to be 9.8 N\": use 9.8, not 10.",
        "Rearranging: m = W ÷ g; g = W ÷ m.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gravitational-field.p-def-g",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Define gravitational field strength.",
      "modelAnswer": "Gravitational field strength is the gravitational force per unit mass.",
      "form": "definition"
    },
    {
      "id": "gravitational-field.p-calc-bag",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 5.0 kg bag of potatoes is on Earth, where $g$ = 9.8 N/kg. Calculate its weight.",
      "modelAnswer": "W = mg = 5.0 × 9.8.\nSo the weight of the bag is 49 N.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Weight",
            "value": 49.0,
            "unit": "N"
          }
        ],
        "method": [
          {
            "text": "Uses W = mg: 5.0 × 9.8",
            "eq": "weight",
            "sub": "5*9.8"
          }
        ]
      }
    },
    {
      "id": "gravitational-field.p-calc-mass",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A man's weight on Earth is 735 N. Calculate his mass. ($g$ = 9.8 N/kg)",
      "modelAnswer": "m = W ÷ g = 735 ÷ 9.8.\nSo the man's mass is 75 kg.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Mass",
            "value": 75.0,
            "unit": "kg"
          }
        ],
        "method": [
          {
            "text": "Uses m = W ÷ g: 735 ÷ 9.8",
            "eq": "weight",
            "sub": "735/9.8"
          }
        ]
      }
    },
    {
      "id": "gravitational-field.p-prac-find-g",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A student has a newton meter and a set of 100 g masses. Describe how she can use them to find the gravitational field strength in the laboratory.",
      "modelAnswer": "Hang different numbers of 100 g masses on the newton meter, for example 100 g to 500 g, and record the weight each time.\nFor each reading, convert the mass to kilograms and calculate g = W ÷ m.\nFind the average of the values of g.",
      "form": "practical"
    },
    {
      "id": "gravitational-field.p-st-rover",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A Mars rover has a mass of 180 kg. On Earth, $g$ = 9.8 N/kg; on Mars, $g$ = 3.7 N/kg.",
      "parts": [
        {
          "kind": "written",
          "id": "gravitational-field.p-st-rover-1",
          "question": "Calculate the weight of the rover on Earth.",
          "modelAnswer": "W = mg = 180 × 9.8.\nSo the weight of the rover on Earth is 1764 N (about 1800 N).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Weight on Earth",
                "value": 1764.0,
                "unit": "N"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 180 × 9.8",
                "eq": "weight",
                "sub": "180*9.8"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "gravitational-field.p-st-rover-2",
          "question": "State the mass of the rover on Mars.",
          "modelAnswer": "The mass on Mars is still 180 kg.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gravitational-field.p-st-rover-3",
          "question": "Calculate the weight of the rover on Mars.",
          "modelAnswer": "W = mg = 180 × 3.7.\nSo the weight of the rover on Mars is 666 N (about 670 N).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Weight on Mars",
                "value": 666.0,
                "unit": "N"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 180 × 3.7",
                "eq": "weight",
                "sub": "180*3.7"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "gravitational-field.p-st-rover-4",
          "question": "Why does the rover weigh less on Mars?",
          "options": [
            {
              "text": "Mars is further from the Sun",
              "feedback": "Weight depends on Mars's own gravitational field."
            },
            {
              "text": "Its mass is smaller on Mars",
              "feedback": "Mass doesn't change from planet to planet."
            },
            {
              "text": "The gravitational field strength on Mars is smaller",
              "correct": true,
              "feedback": "Yes. Weight = mass × g, and Mars's g is smaller."
            },
            {
              "text": "There is no air on Mars",
              "feedback": "Air doesn't affect weight; g does."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "gravitational-field.p-jupiter",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The gravitational field strength near Jupiter's cloud tops is about 25 N/kg. What is the weight there of an instrument with a mass of 4.0 kg?",
      "options": [
        {
          "text": "39 N",
          "feedback": "That's its weight on Earth (4.0 × 9.8)."
        },
        {
          "text": "4.0 N",
          "feedback": "The mass is 4.0 kg; the weight is in newtons and depends on g."
        },
        {
          "text": "6.25 N",
          "feedback": "That divides 25 by 4.0. Weight = mass × g."
        },
        {
          "text": "100 N",
          "correct": true,
          "feedback": "Yes. W = mg = 4.0 × 25 = 100 N."
        }
      ]
    },
    {
      "id": "gravitational-field.p-def-g-equiv",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Define gravitational field strength and state the quantity it is equivalent to.",
      "modelAnswer": "Gravitational field strength is the gravitational force per unit mass (g = W/m).\nIt is equivalent to the acceleration of free fall, so 9.8 N/kg is the same as 9.8 m/s².",
      "form": "definition"
    },
    {
      "id": "gravitational-field.p-short-equiv",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why the value of the gravitational field strength at the Earth's surface (9.8 N/kg) is the same number as the acceleration of free fall.",
      "modelAnswer": "When an object falls freely, its weight is the only force on it, and each kilogram is pulled with 9.8 N.\nA force of 9.8 N on a mass of 1 kg produces an acceleration of 9.8 m/s², so the two values are the same.",
      "form": "short"
    },
    {
      "id": "gravitational-field.p-calc-moon-suit",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "An astronaut of mass 90 kg wears a space suit of mass 30 kg on the Moon, where $g$ = 1.6 N/kg. Calculate their total weight on the Moon, and compare it with the astronaut's weight on Earth without the suit.",
      "modelAnswer": "Total mass = 90 + 30 = 120 kg, so the total weight on the Moon = 120 × 1.6 = 192 N.\nThe astronaut's weight on Earth without the suit = 90 × 9.8 = 882 N.\nSo even with the suit, the astronaut weighs much less on the Moon (192 N against 882 N).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Total weight on the Moon",
            "value": 192.0,
            "unit": "N"
          },
          {
            "label": "Astronaut's weight on Earth (no suit)",
            "value": 882.0,
            "unit": "N"
          }
        ],
        "method": [
          {
            "text": "Adds the masses: 90 + 30 = 120 kg",
            "value": 120.0
          }
        ]
      }
    },
    {
      "id": "gravitational-field.p-calc-planet",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A space probe lands on an unknown planet and weighs a 2.0 kg test mass: the reading is 22 N. Calculate the gravitational field strength, and the weight there of a 70 kg astronaut.",
      "modelAnswer": "g = W ÷ m = 22 ÷ 2.0.\nSo the gravitational field strength is 11 N/kg.\nWeight of the astronaut = 70 × 11, which is 770 N.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Gravitational field strength",
            "value": 11.0,
            "unit": "N/kg"
          },
          {
            "label": "Weight of the astronaut",
            "value": 770.0,
            "unit": "N",
            "ecf": "70 * a1"
          }
        ],
        "method": [
          {
            "text": "Uses g = W ÷ m: 22 ÷ 2.0",
            "eq": "weight",
            "sub": "22/2"
          }
        ]
      }
    },
    {
      "id": "gravitational-field.p-desc-probe",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "A space probe travels from the Earth to the Moon. Describe how its weight changes during the journey, and explain why its mass doesn't change.",
      "modelAnswer": "Weight is the effect of a gravitational field on a mass, so it depends on the field strength where the probe is.\nAs the probe moves away from the Earth, the Earth's field gets weaker, so its weight due to the Earth decreases.\nNear the Moon the Moon's field becomes stronger, and on the surface its weight is about a sixth of its Earth weight.\nIts mass, the quantity of matter in it, stays the same throughout.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "gravitational-field.p-prac-plan-g",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan an experiment to show that weight is proportional to mass and to find the value of g, using a newton meter and a set of masses.",
      "modelAnswer": "Hang masses from 100 g to 600 g in 100 g steps on the newton meter, recording each weight after checking the zero reading.\nRecord the results in a table with columns mass / kg and weight / N.\nPlot a graph of weight against mass: a straight line through the origin shows that weight is proportional to mass.\nThe gradient of the line (weight ÷ mass) gives the value of g.",
      "form": "practical"
    },
    {
      "id": "gravitational-field.p-prac-evaluate",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A student uses a newton meter marked every 0.5 N and a single 200 g mass, and calculates $g$ = 9.4 N/kg. Suggest two possible causes of the error and two improvements.",
      "modelAnswer": "The scale is coarse: 2 N read to the nearest 0.5 N could be well off, and the newton meter may have had a zero error.\nShe may also have read the scale from an angle (parallax error).\nUse a newton meter with finer divisions, check the zero first, read at eye level, and use several masses and average the results.",
      "form": "practical"
    },
    {
      "id": "gravitational-field.p-st-planets",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A 2.5 kg scientific instrument is to be used on three worlds. The gravitational field strengths are: Earth 9.8 N/kg, Mars 3.7 N/kg, Moon 1.6 N/kg.",
      "parts": [
        {
          "kind": "written",
          "id": "gravitational-field.p-st-planets-1",
          "question": "Calculate the weight of the instrument on each world.",
          "modelAnswer": "On Earth, W = 2.5 × 9.8 = 24.5 N.\nOn Mars, W = 2.5 × 3.7 = 9.25 N (about 9.3 N).\nOn the Moon, W = 2.5 × 1.6 = 4.0 N.",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Weight on Earth",
                "value": 24.5,
                "unit": "N"
              },
              {
                "label": "Weight on Mars",
                "value": 9.25,
                "unit": "N"
              },
              {
                "label": "Weight on the Moon",
                "value": 4.0,
                "unit": "N"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "gravitational-field.p-st-planets-2",
          "question": "State the mass of the instrument on Mars.",
          "modelAnswer": "Its mass on Mars is still 2.5 kg.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gravitational-field.p-st-planets-3",
          "question": "The instrument is supported on a stand that can hold a maximum force of 15 N. State on which worlds the stand can be used safely.",
          "modelAnswer": "The weight is below 15 N on Mars (9.25 N) and on the Moon (4.0 N), so the stand can be used there.\nIt cannot be used on Earth, where the weight is 24.5 N.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "gravitational-field.p-st-graph",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A rover on planet X hangs different masses on a newton meter. The graph shows its results.",
      "parts": [
        {
          "kind": "written",
          "id": "gravitational-field.p-st-graph-1",
          "question": "State what the straight line through the origin shows about weight and mass.",
          "modelAnswer": "Weight is directly proportional to mass.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "gravitational-field.p-st-graph-2",
          "question": "Use the graph to calculate the gravitational field strength on planet X.",
          "modelAnswer": "g = gradient = weight ÷ mass = 18.5 ÷ 5.0.\nSo the gravitational field strength on planet X is 3.7 N/kg.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Gravitational field strength",
                "value": 3.7,
                "unit": "N/kg",
                "tol": 0.1
              }
            ],
            "method": [
              {
                "text": "Gradient = weight ÷ mass, read from the line: 18.5 ÷ 5.0",
                "eq": "weight",
                "sub": "18.5/5"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "gravitational-field.p-st-graph-3",
          "question": "Calculate the weight on planet X of the rover's 900 kg body.",
          "modelAnswer": "W = mg = 900 × 3.7.\nSo the weight of the rover's body is 3330 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Weight of the rover's body",
                "value": 3330.0,
                "unit": "N",
                "ecf": "900 * p2"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 900 × 3.7",
                "eq": "weight",
                "sub": "900*3.7"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "gravitational-field.p-st-graph-4",
          "question": "Which world could planet X be?",
          "options": [
            {
              "text": "The Moon (g = 1.6 N/kg)",
              "feedback": "The graph gives 3.7 N/kg."
            },
            {
              "text": "Earth (g = 9.8 N/kg)",
              "feedback": "The graph gives 3.7 N/kg."
            },
            {
              "text": "Mars (g = 3.7 N/kg)",
              "correct": true,
              "feedback": "Yes: g on planet X matches Mars."
            },
            {
              "text": "Jupiter (g = 25 N/kg)",
              "feedback": "The graph gives 3.7 N/kg."
            }
          ]
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Graph of weight against mass for objects on planet X: a straight line through the origin, passing through (1.0 kg, 3.7 N), (3.0 kg, 11.1 N) and (5.0 kg, 18.5 N).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "mass / kg",
              "max": 5.5,
              "ticks": [
                0,
                1,
                2,
                3,
                4,
                5
              ]
            },
            "y": {
              "label": "weight / N",
              "max": 20,
              "ticks": [
                0,
                5,
                10,
                15,
                20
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
                    5,
                    18.5
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  1,
                  3.7
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  3,
                  11.1
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  5,
                  18.5
                ],
                "text": "",
                "dot": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "gravitational-field.p-find-g",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An 80 kg astronaut weighs 296 N on a planet. What is the gravitational field strength there?",
      "options": [
        {
          "text": "23 680 N/kg",
          "feedback": "That multiplies W by m. g = W ÷ m."
        },
        {
          "text": "3.7 N/kg",
          "correct": true,
          "feedback": "Yes. g = 296 ÷ 80 = 3.7 N/kg."
        },
        {
          "text": "9.8 N/kg",
          "feedback": "That's Earth's value; the weight here is much smaller than 80 × 9.8."
        },
        {
          "text": "0.27 N/kg",
          "feedback": "That's m ÷ W, upside down."
        }
      ]
    },
    {
      "id": "gravitational-field.p-def-field-effect",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Describe weight in terms of a gravitational field, and explain why an object's weight decreases as it moves further from the Earth.",
      "modelAnswer": "Weight is the effect of a gravitational field on a mass: the force on the mass caused by the field.\nThe Earth's gravitational field strength decreases with distance from the Earth, so the same mass experiences a smaller force further away.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "gravitational-field.p-short-orbit",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Astronauts in the International Space Station appear weightless, yet the Earth's gravitational field strength there is still about 8.7 N/kg. Explain this.",
      "modelAnswer": "The astronauts still have weight, because the Earth's gravitational field still acts on their mass.\nThe station and the astronauts are falling around the Earth together (in free fall) with the same acceleration.\nSo nothing presses on them or holds them up, and they feel weightless.",
      "form": "short",
      "extended": true
    },
    {
      "id": "gravitational-field.p-calc-lander",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A 1500 kg lander is sent to Mars ($g$ = 3.7 N/kg). Calculate its weight on Mars and on Earth ($g$ = 9.8 N/kg), and the difference between them.",
      "modelAnswer": "Weight on Mars = 1500 × 3.7 = 5550 N.\nWeight on Earth = 1500 × 9.8 = 14 700 N.\nDifference = 14 700 − 5550.\nSo the lander weighs 9150 N less on Mars (about 9200 N less).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Weight on Mars",
            "value": 5550.0,
            "unit": "N"
          },
          {
            "label": "Weight on Earth",
            "value": 14700.0,
            "unit": "N"
          },
          {
            "label": "Difference",
            "value": 9150.0,
            "unit": "N",
            "ecf": "a2 - a1"
          }
        ],
        "method": [
          {
            "text": "Uses W = mg",
            "eq": "weight",
            "sub": "1500*3.7"
          }
        ]
      }
    },
    {
      "id": "gravitational-field.p-calc-rope",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A rope can safely hold a maximum force of 2000 N. Calculate the greatest mass it can hold on Earth ($g$ = 9.8 N/kg) and on the Moon ($g$ = 1.6 N/kg).",
      "modelAnswer": "The greatest mass is when the weight equals 2000 N, so m = W ÷ g.\nOn Earth, m = 2000 ÷ 9.8, which is about 204 kg.\nOn the Moon, m = 2000 ÷ 1.6, which is 1250 kg.\nThe rope can hold about six times the mass on the Moon, because g is about six times smaller.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Greatest mass on Earth",
            "value": 204.082,
            "unit": "kg"
          },
          {
            "label": "Greatest mass on the Moon",
            "value": 1250.0,
            "unit": "kg"
          }
        ],
        "method": [
          {
            "text": "Uses m = W ÷ g with W = 2000 N",
            "eq": "weight",
            "sub": "2000/9.8"
          },
          {
            "text": "On the Moon: 2000 ÷ 1.6",
            "sub": "2000/1.6",
            "for": 1
          }
        ]
      }
    },
    {
      "id": "gravitational-field.p-desc-same-fall",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Use the equation $g = W/m$ to explain why, with no air resistance, a 10 kg ball and a 1 kg ball dropped together hit the ground at the same time.",
      "modelAnswer": "The weight of each ball is W = mg, so the 10 kg ball has ten times the weight of the 1 kg ball.\nBut the 10 kg ball also has ten times the mass, so it needs ten times the force for the same acceleration.\nThe weight per kilogram is the same for both: g = W/m = 9.8 N/kg.\nSo both balls have the same acceleration (9.8 m/s²) and land together.",
      "form": "descriptive"
    },
    {
      "id": "gravitational-field.p-desc-trip",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "An astronaut of mass 70 kg travels from Earth to a space station in orbit, then to the Moon, and back. Describe how her mass and her weight compare at each stage, explaining your answers.",
      "modelAnswer": "Her mass stays 70 kg throughout, because the quantity of matter in her body doesn't change.\nOn Earth her weight is about 70 × 9.8 = 690 N, because the Earth's field strength there is 9.8 N/kg.\nAt the space station the Earth's field is a little weaker, so her weight is somewhat less, though she feels weightless because she is in free fall.\nOn the Moon her weight is 70 × 1.6 = 112 N, because the Moon's field strength is only 1.6 N/kg.\nBack on Earth her weight returns to about 690 N: weight depends on the gravitational field, mass does not.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "gravitational-field.p-prac-rover-plan",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Engineers want a rover to measure $g$ on an asteroid, where it is very small. Suggest how the rover could do this with a newton meter and masses, and how to make the result reliable.",
      "modelAnswer": "Hang a known large mass (so that the small weight gives a readable force) on a very sensitive newton meter, after checking its zero reading.\nRecord the reading when the mass is still and calculate g = W ÷ m.\nRepeat with several different masses and plot weight against mass; the gradient gives g.\nRepeating and using a graph reduces the effect of random errors in individual readings.",
      "form": "practical"
    },
    {
      "id": "gravitational-field.p-prac-anomaly",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A student records: 0.10 kg, 0.98 N; 0.20 kg, 1.96 N; 0.30 kg, 2.50 N; 0.40 kg, 3.92 N; 0.50 kg, 4.90 N. Identify the anomalous result, suggest a cause, and find $g$ from the other results.",
      "modelAnswer": "The anomalous result is 0.30 kg, 2.50 N, because the others fit W = 9.8 × m (it should be about 2.94 N).\nIt may have been misread, or the mass may have been touching something (or swinging) when it was read.\nUsing the other results, W ÷ m = 0.98 ÷ 0.10 = 9.8 for every one.\nSo the gravitational field strength from these results is 9.8 N/kg.",
      "form": "practical"
    },
    {
      "id": "gravitational-field.p-st-moon-mission",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A lunar module has a mass of 15 000 kg. Its descent engine can produce a maximum upward force of 45 000 N. ($g$ on the Moon = 1.6 N/kg; $g$ on Earth = 9.8 N/kg)",
      "parts": [
        {
          "kind": "written",
          "id": "gravitational-field.p-st-moon-mission-1",
          "question": "Calculate the weight of the module on the Moon.",
          "modelAnswer": "W = mg = 15 000 × 1.6.\nSo the module's weight on the Moon is 24 000 N.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Weight on the Moon",
                "value": 24000.0,
                "unit": "N"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 15 000 × 1.6",
                "eq": "weight",
                "sub": "15000*1.6"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "gravitational-field.p-st-moon-mission-2",
          "question": "Explain whether the engine is powerful enough to make the module hover above the Moon's surface.",
          "modelAnswer": "To hover, the upward force must equal the weight, 24 000 N.\nThe engine can provide up to 45 000 N, which is more than 24 000 N, so it can hover.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "gravitational-field.p-st-moon-mission-3",
          "question": "Calculate the weight of the module on Earth and explain whether the same engine could make it hover there.",
          "modelAnswer": "Weight on Earth = 15 000 × 9.8 = 147 000 N.\nThe engine's maximum force, 45 000 N, is much less than 147 000 N.\nSo on Earth the engine could not hold the module up, and it would fall.",
          "marks": 3,
          "calc": {
            "answers": [
              {
                "label": "Weight on Earth",
                "value": 147000.0,
                "unit": "N"
              },
              {
                "label": "Could the engine make it hover on Earth?",
                "choices": [
                  "Yes",
                  "No"
                ],
                "correct": 1,
                "ecf": "a1 <= 45000 ? 0 : 1"
              }
            ],
            "method": [
              {
                "text": "Uses W = mg: 15 000 × 9.8",
                "eq": "weight",
                "sub": "15000*9.8"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "gravitational-field.p-st-moon-mission-4",
          "question": "State, with a reason, whether the module's mass is different on the Moon.",
          "modelAnswer": "No: its mass is still 15 000 kg, because the quantity of matter is unchanged.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "gravitational-field.p-m-weight3",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the weight of a 3.0 kg bag of flour on Earth? ($g$ = 9.8 N/kg)",
      "options": [
        {
          "text": "29.4 N",
          "correct": true,
          "feedback": "Yes. W = mg = 3.0 × 9.8."
        },
        {
          "text": "3.0 N",
          "feedback": "3.0 kg is the mass; weight is mass × g."
        },
        {
          "text": "0.31 N",
          "feedback": "That's 3.0 ÷ 9.8."
        },
        {
          "text": "12.8 N",
          "feedback": "Multiply, don't add."
        }
      ]
    },
    {
      "id": "gravitational-field.p-m-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the unit of gravitational field strength?",
      "options": [
        {
          "text": "kg",
          "feedback": "That's the unit of mass."
        },
        {
          "text": "N/kg",
          "correct": true,
          "feedback": "Yes: force per unit mass."
        },
        {
          "text": "kg/N",
          "feedback": "That's upside down."
        },
        {
          "text": "N",
          "feedback": "That's the unit of a force such as weight."
        }
      ]
    },
    {
      "id": "gravitational-field.p-m-mass49",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A box weighs 49 N on Earth ($g$ = 9.8 N/kg). What is its mass?",
      "options": [
        {
          "text": "480 kg",
          "feedback": "That multiplies W by g."
        },
        {
          "text": "49 kg",
          "feedback": "49 N is the weight, not the mass."
        },
        {
          "text": "0.20 kg",
          "feedback": "That's g ÷ W."
        },
        {
          "text": "5.0 kg",
          "correct": true,
          "feedback": "Yes. m = W ÷ g = 49 ÷ 9.8."
        }
      ]
    },
    {
      "id": "gravitational-field.p-m-moon60",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the weight on the Moon ($g$ = 1.6 N/kg) of a 60 kg astronaut?",
      "options": [
        {
          "text": "96 N",
          "correct": true,
          "feedback": "Yes. 60 × 1.6 = 96 N."
        },
        {
          "text": "60 N",
          "feedback": "60 kg is her mass."
        },
        {
          "text": "37.5 N",
          "feedback": "That divides 60 by 1.6."
        },
        {
          "text": "588 N",
          "feedback": "That's her weight on Earth."
        }
      ]
    },
    {
      "id": "gravitational-field.p-m-planet",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A 10 kg object weighs 37 N on a planet. What is the gravitational field strength there?",
      "options": [
        {
          "text": "0.27 N/kg",
          "feedback": "That's m ÷ W."
        },
        {
          "text": "370 N/kg",
          "feedback": "That multiplies W and m."
        },
        {
          "text": "3.7 N/kg",
          "correct": true,
          "feedback": "Yes. g = W ÷ m = 37 ÷ 10."
        },
        {
          "text": "9.8 N/kg",
          "feedback": "That's Earth's value; work it out from the data."
        }
      ]
    },
    {
      "id": "gravitational-field.p-m-120n",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An object weighs 120 N on Earth ($g$ = 9.8 N/kg). What does it weigh on a planet where $g$ = 3.7 N/kg?",
      "options": [
        {
          "text": "444 N",
          "feedback": "That's 120 × 3.7; first find the mass."
        },
        {
          "text": "32 N",
          "feedback": "That's 120 ÷ 3.7."
        },
        {
          "text": "45 N",
          "correct": true,
          "feedback": "Yes. Mass = 120 ÷ 9.8 = 12.2 kg; weight = 12.2 × 3.7 ≈ 45 N."
        },
        {
          "text": "120 N",
          "feedback": "The weight changes with g."
        }
      ]
    },
    {
      "id": "gravitational-field.p-m-jupiter-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "$g$ is 25 N/kg near Jupiter's cloud tops and 9.8 N/kg on Earth. About how many times heavier is an object there than on Earth?",
      "options": [
        {
          "text": "2.6 times",
          "correct": true,
          "feedback": "Yes. Weight ∝ g, so 25 ÷ 9.8 ≈ 2.6."
        },
        {
          "text": "The same",
          "feedback": "Weight depends on g."
        },
        {
          "text": "15 times",
          "feedback": "That's 25 − 9.8, a difference, not a ratio."
        },
        {
          "text": "0.39 times",
          "feedback": "That's Earth ÷ Jupiter."
        }
      ]
    },
    {
      "id": "gravitational-field.p-m-graph-moon",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A graph of weight (N) against mass (kg) for objects on a moon is a straight line through (0, 0) and (5.0 kg, 8.0 N). Which moon has this field strength?",
      "options": [
        {
          "text": "Mars, g = 3.7 N/kg",
          "feedback": "The gradient is 1.6 N/kg."
        },
        {
          "text": "The Earth's Moon, g = 1.6 N/kg",
          "correct": true,
          "feedback": "Yes. Gradient = 8.0 ÷ 5.0 = 1.6 N/kg."
        },
        {
          "text": "Earth, g = 9.8 N/kg",
          "feedback": "The gradient is far smaller."
        },
        {
          "text": "A body with g = 0.63 N/kg",
          "feedback": "That's 5.0 ÷ 8.0, upside down."
        }
      ]
    },
    {
      "id": "gravitational-field.p-x-g",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A 0.50 kg mass hangs from a newton meter, which reads 4.9 N. Calculate the gravitational field strength.",
      "answer": 9.8,
      "tolerance": 0.05,
      "explanation": "g = W ÷ m = 4.9 ÷ 0.50 = 9.8 N/kg.",
      "form": "practical",
      "unit": "N/kg",
      "units": [
        "m/s²",
        "Nkg⁻¹"
      ],
      "sigFigs": [
        2,
        3
      ]
    },
    {
      "id": "gravitational-field.p-x-w-m",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student hangs different masses on a newton meter and records the weight each time. Plot weight against mass, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.1,
          1.0
        ],
        [
          0.2,
          1.9
        ],
        [
          0.3,
          3.0
        ],
        [
          0.4,
          3.9
        ],
        [
          0.5,
          4.9
        ]
      ],
      "x": {
        "label": "mass / kg",
        "max": 0.6,
        "step": 0.1
      },
      "y": {
        "label": "weight / N",
        "max": 6,
        "step": 1
      },
      "gradientMeaning": "the gravitational field strength, g",
      "explanation": "A straight line through the origin shows weight is proportional to mass. The gradient is weight ÷ mass, which is g: about 9.8 N/kg.",
      "form": "practical",
      "table": [
        [
          "0.1",
          "1.0"
        ],
        [
          "0.2",
          "1.9"
        ],
        [
          "0.3",
          "3.0"
        ],
        [
          "0.4",
          "3.9"
        ],
        [
          "0.5",
          "4.9"
        ]
      ],
      "gradientUnit": "N/kg"
    },
    {
      "id": "gravitational-field.p-x-mars",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "A rover on Mars hangs test masses on a newton meter. Plot weight against mass, draw the line of best fit and find the gravitational field strength.",
      "points": [
        [
          1,
          3.8
        ],
        [
          2,
          7.3
        ],
        [
          3,
          11.2
        ],
        [
          4,
          14.7
        ],
        [
          5,
          18.6
        ]
      ],
      "x": {
        "label": "mass / kg",
        "max": 6,
        "step": 1
      },
      "y": {
        "label": "weight / N",
        "max": 20,
        "step": 4
      },
      "gradientMeaning": "the gravitational field strength on Mars",
      "explanation": "The gradient (weight ÷ mass) is about 3.7 N/kg, the gravitational field strength on Mars, much less than Earth's 9.8 N/kg. Using a graph of several readings averages out small errors in each one.",
      "form": "practical",
      "table": [
        [
          "1",
          "3.8"
        ],
        [
          "2",
          "7.3"
        ],
        [
          "3",
          "11.2"
        ],
        [
          "4",
          "14.7"
        ],
        [
          "5",
          "18.6"
        ]
      ],
      "gradientUnit": "N/kg"
    },
    {
      "id": "gravitational-field.p-x-why-graph",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why is finding g from the gradient of a weight–mass graph better than from one reading of weight and mass?",
      "options": [
        {
          "text": "One reading always gives the wrong value",
          "feedback": "One reading can be right; a graph is just more reliable."
        },
        {
          "text": "It uses all the readings, so random errors in single readings tend to cancel out",
          "correct": true,
          "feedback": "Yes. The best-fit line averages the scatter."
        },
        {
          "text": "A graph removes the need for a newton meter",
          "feedback": "You still need the readings."
        },
        {
          "text": "A graph changes the value of g",
          "feedback": "g is the same; the graph gives a more reliable value."
        }
      ],
      "form": "practical"
    },
    {
      "id": "gravitational-field.p-d-read-weight",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Use the graph to find the weight of a 3.0 kg object on Earth.",
      "answer": 29.4,
      "tolerance": 0.8,
      "explanation": "Go up from 3.0 kg to the line and across: about 29 N (3.0 × 9.8 = 29.4 N).",
      "form": "diagram",
      "unit": "N",
      "figure": {
        "alt": "Graph of weight against mass on Earth: a straight line from (0, 0) to (5.0 kg, 49 N).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "mass / kg",
              "max": 5.5,
              "ticks": [
                0,
                1,
                2,
                3,
                4,
                5
              ]
            },
            "y": {
              "label": "weight / N",
              "max": 55,
              "ticks": [
                0,
                10,
                20,
                30,
                40,
                50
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
                    5,
                    49
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "gravitational-field.p-d-pq",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The graph shows weight against mass on two planets, P and Q. Which statement is correct?",
      "options": [
        {
          "text": "The gravitational field strength is greater on P",
          "correct": true,
          "feedback": "Yes. The gradient (weight ÷ mass) is g, and P's line is steeper."
        },
        {
          "text": "The gravitational field strength is greater on Q",
          "feedback": "Q's line is less steep, so g is smaller there."
        },
        {
          "text": "Objects have more mass on P",
          "feedback": "Mass doesn't depend on the planet; weight does."
        },
        {
          "text": "The two planets have the same g",
          "feedback": "Different gradients mean different g."
        }
      ],
      "figure": {
        "alt": "Graph of weight against mass for objects on two planets, P and Q. Both lines go through the origin; P's line is steeper than Q's.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "mass / kg",
              "max": 10,
              "ticks": [
                0,
                5,
                10
              ]
            },
            "y": {
              "label": "weight / N",
              "max": 100,
              "ticks": [
                0,
                50,
                100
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
                    8,
                    90
                  ]
                ]
              },
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    10,
                    37
                  ]
                ],
                "accent": true
              }
            ],
            "labels": [
              {
                "at": [
                  7,
                  80
                ],
                "text": "P",
                "anchor": "end"
              },
              {
                "at": [
                  9,
                  33
                ],
                "text": "Q"
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "gravitational-field.p-d-wm-scale",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A probe on a planet measures the weight of different masses. Choose suitable scales, plot weight against mass, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.5,
          5.5
        ],
        [
          1.0,
          11.1
        ],
        [
          1.5,
          16.4
        ],
        [
          2.0,
          22.0
        ],
        [
          2.5,
          27.4
        ]
      ],
      "x": {
        "label": "mass / kg",
        "max": 3,
        "step": 0.5
      },
      "y": {
        "label": "weight / N",
        "max": 30,
        "step": 5
      },
      "gradientMeaning": "the gravitational field strength on the planet",
      "explanation": "Suitable scales are 0.5 kg and 5 N per large square. The gradient, weight ÷ mass, is g: about 10.9 N/kg.",
      "form": "diagram",
      "scaleChoices": {
        "x": [
          0.2,
          0.5,
          1.0
        ],
        "y": [
          2,
          5,
          10
        ],
        "squares": [
          6,
          6
        ]
      },
      "table": [
        [
          "0.5",
          "5.5"
        ],
        [
          "1.0",
          "11.1"
        ],
        [
          "1.5",
          "16.4"
        ],
        [
          "2.0",
          "22.0"
        ],
        [
          "2.5",
          "27.4"
        ]
      ],
      "gradientUnit": "N/kg"
    },
    {
      "id": "gravitational-field.p-d-gradient-g",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "The graph shows weight against mass on a moon. Use it to find the gravitational field strength there.",
      "answer": 3.7,
      "tolerance": 0.1,
      "explanation": "g = gradient = 14.8 N ÷ 4.0 kg = 3.7 N/kg.",
      "form": "diagram",
      "unit": "N/kg",
      "units": [
        "m/s²"
      ],
      "figure": {
        "alt": "Graph of weight against mass on a moon: a straight line from (0, 0) to (4.0 kg, 14.8 N).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "mass / kg",
              "max": 4.4,
              "ticks": [
                0,
                1,
                2,
                3,
                4
              ]
            },
            "y": {
              "label": "weight / N",
              "max": 16,
              "ticks": [
                0,
                4,
                8,
                12,
                16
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
                    4,
                    14.8
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
