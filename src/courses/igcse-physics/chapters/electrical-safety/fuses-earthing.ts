import type { Topic } from "../../schema";

export const fusesEarthing: Topic = {
  id: "fuses-earthing",
  title: "Fuses, trip switches and earthing",
  summary: "A hair dryer has a plastic case and only two wires, but a metal toaster needs an earth wire. How fuses and trip switches work, choosing their ratings, and earthing and double insulation.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A metal toaster develops a fault: the live wire comes loose inside and touches the metal case. The toaster has a 13 A fuse and an earth wire."],
      question: {
        kind: "mcq",
        id: "fuses-earthing.toaster",
        question: "What happens?",
        options: [
          { text: "A large current flows through the earth wire, the fuse melts, and the toaster is cut off from the live supply", correct: true, feedback: "Yes. The earth wire and fuse work together to make the case safe." },
          { text: "The case becomes live and stays live", feedback: "That's what would happen without the earth wire." },
          { text: "Nothing: toasters can't go wrong", feedback: "The earth and fuse protect against exactly this fault." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **fuse** is a thin piece of wire in the **live** wire. If the current becomes bigger than the fuse's rating, the wire **heats up and melts**, breaking the circuit. This protects the cables and the appliance from overheating and fire.",
        "A **trip switch** (circuit breaker) does the same job without melting: an electromagnet or a sensor detects a current that is too large and **opens a switch** automatically. It can be **reset** by pressing a button, once the fault is fixed, and it acts faster than a fuse.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Choosing a fuse rating or trip setting:** it should be **slightly higher than the normal working current** of the appliance (so it doesn't blow in normal use) but as low as possible (so it blows quickly in a fault). Common fuse ratings are 3 A, 5 A and 13 A.",
        "Find the normal current from I = P ÷ V.",
      ],
    },
    {
      type: "worked",
      problem: "A 2.0 kW kettle runs on a 230 V supply. Fuses of 3 A, 5 A and 13 A are available. Which should be fitted?",
      steps: ["Normal current I = P ÷ V = 2000 ÷ 230 = 8.7 A.", "3 A and 5 A would blow in normal use; 13 A is just above 8.7 A."],
      answer: "13 A",
    },
    {
      type: "chat",
      messages: [
        "**Earthing:** an appliance with a **metal case** must have its case connected to the **earth wire**. If a fault makes the live wire touch the case, a large current flows from the live wire, through the case and the earth wire, to the ground. This large current **blows the fuse** (or trips the switch), disconnecting the live supply. Without the earth wire, the case would be live and anyone touching it could be killed.",
        "**Double insulation:** appliances with an outer casing that is **non-conducting** (plastic), and with the live parts insulated twice, don't need an earth wire: the case can never become live. They have only two wires (live and neutral) and show a square-in-a-square symbol.",
        "A **fuse without an earth wire** still protects the **circuit and the cabling** of a double-insulated appliance from excess current.",
      ],
    },
    {
      type: "trap",
      messages: ["A student fits a 13 A fuse to a 60 W lamp on a 230 V supply (normal current 0.26 A), \"to be safe\"."],
      question: {
        kind: "mcq",
        id: "fuses-earthing.rating",
        question: "What's wrong?",
        options: [
          { text: "A fault current of a few amps wouldn't blow it, so the lamp's thin flex could overheat; a 3 A fuse is right", correct: true, feedback: "Yes. Choose the lowest rating just above the normal current." },
          { text: "Nothing: a bigger fuse is always safer", feedback: "Too big a fuse may not blow in a fault." },
          { text: "13 A fuses only work with a.c.", feedback: "The rating is the problem." },
          { text: "The lamp will be too bright", feedback: "The fuse doesn't change brightness." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "fuses-earthing.teach",
      prompt: "Teach it: explain how the earth wire and the fuse together protect someone using a kettle with a metal case if the live wire touches the case.",
      modelAnswer:
        "The metal case is connected to the earth wire. If the live wire touches the case, a large current flows from the live wire through the case and down the earth wire to the ground, because the earth path has a very low resistance. This large current is much more than the fuse rating, so the fuse melts and breaks the live connection. The case is no longer live, so the user doesn't get a shock.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "fuses-earthing.exam-double",
          question: "Why doesn't a double-insulated hair dryer need an earth wire?",
          options: [
            { text: "Its outer casing is non-conducting, so it can't become live", correct: true, feedback: "Yes." },
            { text: "It uses a.c.", feedback: "Mains appliances all use a.c." },
            { text: "It has no fuse", feedback: "It still has a fuse." },
            { text: "Its current is too small to be dangerous", feedback: "Mains currents can always be dangerous." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "fuses-earthing.exam-fuse",
          question: "A 1.2 kW microwave oven works on 230 V. Calculate its normal current and choose a suitable fuse from 3 A, 5 A and 13 A. [3]",
          modelAnswer: "I = P ÷ V = 1200 ÷ 230.\nI = 5.2 A.\n13 A (the next rating above 5.2 A).",
        },
        {
          format: "structured",
          kind: "written",
          id: "fuses-earthing.exam-trip",
          question: "State one advantage of a trip switch over a fuse. [1]",
          modelAnswer: "It can be reset (no need to replace it), and it acts faster.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Fuse", meaning: "A thin wire in the live wire that melts if the current exceeds its rating, breaking the circuit." },
        { term: "Trip switch", meaning: "An automatic switch that opens when the current is too large; it can be reset." },
        { term: "Double insulation", meaning: "A non-conducting outer casing (and extra insulation), so no earth wire is needed." },
      ],
      points: [
        "Fuse rating: slightly above the normal current (I = P ÷ V).",
        "Metal case → earth wire: in a fault, a large current flows to earth and blows the fuse.",
        "A fuse alone protects the circuit and cabling of a double-insulated appliance.",
      ],
      mistakes: ["The fuse protects the wiring and appliance; the earth wire protects the user.", "Pick the lowest available rating above the normal current."],
      examTips: ["Show I = P ÷ V before choosing a fuse."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "fuses-earthing.p-fuse-does",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does a fuse do when the current is too large?",
      "options": [
        {
          "text": "It increases the current",
          "feedback": "It cuts the current off."
        },
        {
          "text": "It melts and breaks the circuit",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It stores the extra charge",
          "feedback": "It melts."
        },
        {
          "text": "It earths the appliance",
          "feedback": "That's the earth wire."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-earth-case",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which appliances need an earth wire?",
      "options": [
        {
          "text": "None",
          "feedback": "Metal-cased appliances need one."
        },
        {
          "text": "Appliances with a plastic case",
          "feedback": "Double-insulated appliances don't need one."
        },
        {
          "text": "Appliances with a metal case",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "All battery appliances",
          "feedback": "Batteries don't use the mains."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-trip",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is an advantage of a trip switch over a fuse?",
      "options": [
        {
          "text": "It never needs to work",
          "feedback": "It works when the current is too large."
        },
        {
          "text": "It lets more current through",
          "feedback": "It cuts off too much current."
        },
        {
          "text": "It can be reset after it trips",
          "correct": true,
          "feedback": "Yes. (It's also faster.)"
        },
        {
          "text": "It doesn't need electricity",
          "feedback": "Its advantage is that it can be reset."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-def-fuse",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a fuse.",
      "modelAnswer": "A thin wire that melts and breaks the circuit if the current exceeds its rating.",
      "form": "definition"
    },
    {
      "id": "fuses-earthing.p-short-double",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why a hair dryer with a plastic case doesn't need an earth wire.",
      "modelAnswer": "Its outer case is non-conducting (double-insulated).\nSo the case can't become live, even if a fault occurs inside.",
      "form": "short"
    },
    {
      "id": "fuses-earthing.p-calc-current",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 690 W iron is connected to a 230 V supply. Calculate the current it takes.",
      "modelAnswer": "I = P ÷ V = 690 ÷ 230.\nI = 3.0 A.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Current",
            "value": 3.0,
            "unit": "A"
          }
        ],
        "method": [
          {
            "text": "Uses I = P ÷ V: 690 ÷ 230",
            "eq": "pvi",
            "sub": "690/230"
          }
        ]
      }
    },
    {
      "id": "fuses-earthing.p-desc-fuse",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a fuse protects an appliance and its cable.",
      "modelAnswer": "The fuse is a thin wire in the live wire with a rating just above the normal current.\nIf the current becomes too large, the fuse wire heats up and melts.\nThis breaks the circuit, so the current stops before the cables overheat.",
      "form": "descriptive"
    },
    {
      "id": "fuses-earthing.p-x-choose",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An appliance normally takes 2.0 A. Which fuse should be fitted: 3 A, 5 A or 13 A?",
      "options": [
        {
          "text": "1 A",
          "feedback": "It would blow in normal use."
        },
        {
          "text": "13 A",
          "feedback": "Far too high to protect it."
        },
        {
          "text": "5 A",
          "feedback": "3 A is closer to 2.0 A while still above it."
        },
        {
          "text": "3 A",
          "correct": true,
          "feedback": "Yes. The lowest rating just above 2.0 A."
        }
      ],
      "form": "practical"
    },
    {
      "id": "fuses-earthing.p-d-earth",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows a heater connected to the mains. What is the earth wire connected to?",
      "options": [
        {
          "text": "The switch",
          "feedback": "The switch is in the live wire."
        },
        {
          "text": "The fuse",
          "feedback": "The fuse is in the live wire."
        },
        {
          "text": "The metal case",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The heating element",
          "feedback": "It's connected to the case."
        }
      ],
      "figure": {
        "alt": "A mains circuit: the live wire passes through a fuse and a switch to a heater inside a metal case; the neutral wire returns from the heater; the earth wire is connected to the metal case.",
        "panels": [
          {
            "type": "scene",
            "w": 340,
            "h": 160,
            "items": [
              {
                "text": "live",
                "at": [
                  8,
                  34
                ],
                "small": true
              },
              {
                "text": "neutral",
                "at": [
                  8,
                  94
                ],
                "small": true
              },
              {
                "line": [
                  50,
                  30,
                  250,
                  30
                ]
              },
              {
                "line": [
                  50,
                  90,
                  250,
                  90
                ]
              },
              {
                "poly": [
                  [
                    250,
                    15
                  ],
                  [
                    330,
                    15
                  ],
                  [
                    330,
                    105
                  ],
                  [
                    250,
                    105
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "metal case",
                "at": [
                  290,
                  125
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    270,
                    50
                  ],
                  [
                    310,
                    50
                  ],
                  [
                    310,
                    70
                  ],
                  [
                    270,
                    70
                  ]
                ],
                "closed": true
              },
              {
                "text": "heater",
                "at": [
                  290,
                  64
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  250,
                  30,
                  270,
                  55
                ]
              },
              {
                "line": [
                  250,
                  90,
                  270,
                  65
                ]
              },
              {
                "poly": [
                  [
                    90,
                    26
                  ],
                  [
                    120,
                    26
                  ],
                  [
                    120,
                    34
                  ],
                  [
                    90,
                    34
                  ]
                ],
                "closed": true
              },
              {
                "text": "fuse",
                "at": [
                  105,
                  20
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  160,
                  30,
                  178,
                  20
                ]
              },
              {
                "text": "switch",
                "at": [
                  170,
                  48
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "earth",
                "at": [
                  8,
                  148
                ],
                "small": true
              },
              {
                "line": [
                  50,
                  144,
                  300,
                  144
                ]
              },
              {
                "line": [
                  300,
                  144,
                  300,
                  105
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "fuses-earthing.p-st-kettle",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A 2.3 kW kettle with a metal case works on a 230 V mains supply.",
      "parts": [
        {
          "kind": "written",
          "id": "fuses-earthing.p-st-kettle-1",
          "question": "Calculate the normal current in the kettle.",
          "modelAnswer": "I = P ÷ V = 2300 ÷ 230.\nI = 10 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Normal current",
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
          "kind": "mcq",
          "id": "fuses-earthing.p-st-kettle-2",
          "question": "Which fuse should be fitted: 3 A, 5 A or 13 A?",
          "options": [
            {
              "text": "13 A",
              "correct": true,
              "feedback": "Yes. Just above 10 A."
            },
            {
              "text": "No fuse is needed",
              "feedback": "A fuse is always needed."
            },
            {
              "text": "3 A",
              "feedback": "It would blow in normal use."
            },
            {
              "text": "5 A",
              "feedback": "It would blow in normal use."
            }
          ]
        },
        {
          "kind": "written",
          "id": "fuses-earthing.p-st-kettle-3",
          "question": "State why the kettle's metal case must be earthed.",
          "modelAnswer": "So that if the live wire touches the case, current flows to earth (and the fuse blows) instead of through a person.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "fuses-earthing.p-rating-low",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why shouldn't a fuse rating be much higher than the appliance's normal current?",
      "options": [
        {
          "text": "It would melt in normal use",
          "feedback": "That's if it is too low."
        },
        {
          "text": "It might not melt quickly enough in a fault, so cables could overheat",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It would make the appliance less efficient",
          "feedback": "It's about protection."
        },
        {
          "text": "Higher ratings are more expensive",
          "feedback": "The problem is protection."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-earth-fault",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a metal-cased appliance, a fault connects the live wire to the case. What happens?",
      "options": [
        {
          "text": "The case becomes live and stays live",
          "feedback": "Not if it's earthed."
        },
        {
          "text": "A large current flows to earth and the fuse melts, cutting off the live supply",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The neutral wire melts",
          "feedback": "The fuse is designed to melt."
        },
        {
          "text": "Nothing happens",
          "feedback": "The earth and fuse act."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-fuse-alone",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A double-insulated appliance has a fuse but no earth wire. What does the fuse protect?",
      "options": [
        {
          "text": "The earth wire",
          "feedback": "There is no earth wire."
        },
        {
          "text": "The circuit and the cabling",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The user from touching a live case",
          "feedback": "The case can't become live: it's insulating."
        },
        {
          "text": "Nothing",
          "feedback": "It protects the cable."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-trip-setting",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A circuit's appliances normally take a total of 18 A. Which trip switch setting is most suitable?",
      "options": [
        {
          "text": "20 A",
          "correct": true,
          "feedback": "Yes. Just above the normal current."
        },
        {
          "text": "10 A",
          "feedback": "It would trip in normal use."
        },
        {
          "text": "15 A",
          "feedback": "Below the normal current."
        },
        {
          "text": "60 A",
          "feedback": "Too high to protect the circuit."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-def-trip",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what a trip switch does.",
      "modelAnswer": "It automatically switches off (breaks) the circuit when the current is too large; it can be reset.",
      "form": "definition"
    },
    {
      "id": "fuses-earthing.p-short-rating",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain how to choose the correct fuse rating for an appliance.",
      "modelAnswer": "Calculate the normal working current (I = P ÷ V).\nChoose the fuse with the lowest rating that is above (slightly higher than) this current.",
      "form": "short"
    },
    {
      "id": "fuses-earthing.p-calc-fuse",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 1.0 kW microwave oven works on a 230 V supply. Calculate the normal current, and choose a fuse from 3 A, 5 A and 13 A.",
      "modelAnswer": "I = P ÷ V = 1000 ÷ 230.\nI = 4.3 A.\nChoose the 5 A fuse.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Normal current",
            "value": 4.34783,
            "unit": "A"
          },
          {
            "label": "Fuse",
            "choices": [
              "3 A",
              "5 A",
              "13 A"
            ],
            "correct": 1,
            "ecf": "a1 < 3 ? 0 : a1 < 5 ? 1 : 2"
          }
        ],
        "method": [
          {
            "text": "Uses I = P ÷ V: 1000 ÷ 230",
            "eq": "pvi",
            "sub": "1000/230"
          }
        ]
      }
    },
    {
      "id": "fuses-earthing.p-desc-earth",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how the earth wire and fuse protect a person if the live wire touches the metal case of a washing machine.",
      "modelAnswer": "The metal case is connected to the earth wire, which has a very low resistance.\nA large current flows from the live wire through the case to earth.\nThis large current melts the fuse, disconnecting the live supply, so the case is no longer live.",
      "form": "descriptive"
    },
    {
      "id": "fuses-earthing.p-x-current",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "An appliance's label reads \\\"230 V, 1.15 kW\\\". Calculate the normal current.",
      "answer": 5.0,
      "tolerance": 0.05,
      "explanation": "I = P ÷ V = 1150 ÷ 230 = 5.0 A.",
      "form": "practical",
      "unit": "A"
    },
    {
      "id": "fuses-earthing.p-st-toaster",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A toaster has a metal case and is rated 920 W, 230 V.",
      "parts": [
        {
          "kind": "written",
          "id": "fuses-earthing.p-st-toaster-1",
          "question": "Calculate the normal current.",
          "modelAnswer": "I = P ÷ V = 920 ÷ 230.\nI = 4.0 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Normal current",
                "value": 4.0,
                "unit": "A"
              }
            ],
            "method": [
              {
                "text": "Uses I = P ÷ V: 920 ÷ 230",
                "eq": "pvi",
                "sub": "920/230"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "fuses-earthing.p-st-toaster-2",
          "question": "Which fuse should be used: 3 A, 5 A or 13 A?",
          "options": [
            {
              "text": "5 A",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "3 A",
              "feedback": "It would blow in normal use."
            },
            {
              "text": "13 A",
              "feedback": "Too high to protect it well."
            },
            {
              "text": "1 A",
              "feedback": "It would blow in normal use."
            }
          ]
        },
        {
          "kind": "written",
          "id": "fuses-earthing.p-st-toaster-3",
          "question": "A fault makes the live wire touch the case. Describe what happens.",
          "modelAnswer": "A large current flows from the live wire through the case and earth wire to the ground.\nThe fuse melts, cutting off the live supply.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "fuses-earthing.p-double-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why does a double-insulated appliance still need a fuse?",
      "options": [
        {
          "text": "It doesn't need one",
          "feedback": "It still needs one for the cable."
        },
        {
          "text": "To protect the user from a live case",
          "feedback": "The case can't be live."
        },
        {
          "text": "To protect the circuit and cable from excess current",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To earth the appliance",
          "feedback": "There's no earth wire."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-fuse-earth-together",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A metal-cased appliance has an earth wire but the fuse has been replaced with a thick nail. A fault connects live to the case. What is the danger?",
      "options": [
        {
          "text": "The large current flows to earth but nothing melts, so the cables overheat and could catch fire",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "None: the earth wire makes it safe",
          "feedback": "The fuse is needed to cut off the current."
        },
        {
          "text": "The case becomes insulating",
          "feedback": "It's metal."
        },
        {
          "text": "The appliance switches itself off",
          "feedback": "Nothing breaks the circuit."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-fuse-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 3.1 kW heater works on a 230 V supply. Which fuse is suitable: 3 A, 5 A, 13 A or 20 A?",
      "options": [
        {
          "text": "5 A",
          "feedback": "Far too low."
        },
        {
          "text": "20 A",
          "correct": true,
          "feedback": "Yes. The current is 13.5 A, so 13 A would blow."
        },
        {
          "text": "13 A",
          "feedback": "13.5 A is above 13 A."
        },
        {
          "text": "3 A",
          "feedback": "Far too low."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-trip-fast",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why do some sockets in bathrooms have very sensitive trip switches?",
      "options": [
        {
          "text": "They allow larger currents",
          "feedback": "They trip at small leakage currents."
        },
        {
          "text": "They cut off the supply very quickly if current leaks through a person or water",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They make appliances use less power",
          "feedback": "They are for safety."
        },
        {
          "text": "They replace the earth wire",
          "feedback": "They work alongside it."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-earth-low-r",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why must the earth wire have a very low resistance?",
      "options": [
        {
          "text": "So a fault current is large enough to blow the fuse quickly",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To keep the case cold",
          "feedback": "It's so the fuse blows."
        },
        {
          "text": "So it doesn't need insulation",
          "feedback": "Low resistance ensures a large fault current."
        },
        {
          "text": "So it carries current all the time",
          "feedback": "It carries current only in a fault."
        }
      ]
    },
    {
      "id": "fuses-earthing.p-def-double",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a double-insulated appliance.",
      "modelAnswer": "An appliance whose outer casing is non-conducting (with extra insulation), so it can't become live and needs no earth wire.",
      "form": "definition"
    },
    {
      "id": "fuses-earthing.p-short-trip-fuse",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Give two advantages of a trip switch over a fuse.",
      "modelAnswer": "It can be reset instead of replaced.\nIt acts (switches off) faster.",
      "form": "short"
    },
    {
      "id": "fuses-earthing.p-calc-two",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A 2.8 kW kettle and a 1.2 kW toaster are used on the same 230 V socket. Calculate the total current, and explain whether a 13 A fuse in the socket circuit would blow.",
      "modelAnswer": "Total power = 4000 W; I = 4000 ÷ 230.\nI = 17 A.\nThis is more than 13 A, so the fuse would blow (melt).",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Total current",
            "value": 17.3913,
            "unit": "A"
          },
          {
            "label": "Would a 13 A fuse blow?",
            "choices": [
              "Yes",
              "No"
            ],
            "correct": 0,
            "ecf": "a1 > 13 ? 0 : 1"
          }
        ],
        "method": [
          {
            "text": "Total power 4000 W; I = 4000 ÷ 230",
            "eq": "pvi",
            "sub": "4000/230"
          }
        ]
      }
    },
    {
      "id": "fuses-earthing.p-desc-compare",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Explain why an appliance must have either an earthed metal case or a double-insulated case, and how each protects the user.",
      "modelAnswer": "If a fault inside makes the live wire touch a metal case, anyone touching the case could get a fatal shock.\nAn earthed case lets a large fault current flow to earth, which blows the fuse (or trips the switch), disconnecting the live supply.\nA double-insulated (plastic) case doesn't conduct, so it can never become live.\nEither way, the user can't touch a live outer surface.",
      "form": "descriptive"
    },
    {
      "id": "fuses-earthing.p-x-fuse-test",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student tests fuse wires of different thickness by increasing the current until each melts. Which safety step is most important?",
      "options": [
        {
          "text": "Use a low-voltage supply and place the wire on a heat-proof mat, with safety glasses",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Do it near water to cool the wire",
          "feedback": "Water and electricity are dangerous."
        },
        {
          "text": "Use the mains supply to get large currents",
          "feedback": "Never use the mains for this."
        },
        {
          "text": "Hold the fuse wire in your fingers",
          "feedback": "It gets very hot."
        }
      ],
      "form": "practical"
    },
    {
      "id": "fuses-earthing.p-d-fault",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The diagram shows a fault in a heater with a metal case. What path does the fault current take?",
      "options": [
        {
          "text": "Live wire → case → earth wire → ground",
          "correct": true,
          "feedback": "Yes. Then the fuse melts."
        },
        {
          "text": "Live wire → neutral wire",
          "feedback": "That's the normal path through the heater."
        },
        {
          "text": "Earth wire → live wire",
          "feedback": "The current flows from live to earth."
        },
        {
          "text": "No current flows",
          "feedback": "A large current flows to earth."
        }
      ],
      "figure": {
        "alt": "The same mains circuit with a fault: a loose part of the live wire touches the metal case, which is connected to the earth wire.",
        "panels": [
          {
            "type": "scene",
            "w": 340,
            "h": 160,
            "items": [
              {
                "text": "live",
                "at": [
                  8,
                  34
                ],
                "small": true
              },
              {
                "text": "neutral",
                "at": [
                  8,
                  94
                ],
                "small": true
              },
              {
                "line": [
                  50,
                  30,
                  250,
                  30
                ]
              },
              {
                "line": [
                  50,
                  90,
                  250,
                  90
                ]
              },
              {
                "poly": [
                  [
                    250,
                    15
                  ],
                  [
                    330,
                    15
                  ],
                  [
                    330,
                    105
                  ],
                  [
                    250,
                    105
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "metal case",
                "at": [
                  290,
                  125
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    270,
                    50
                  ],
                  [
                    310,
                    50
                  ],
                  [
                    310,
                    70
                  ],
                  [
                    270,
                    70
                  ]
                ],
                "closed": true
              },
              {
                "text": "heater",
                "at": [
                  290,
                  64
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  250,
                  30,
                  270,
                  55
                ]
              },
              {
                "line": [
                  250,
                  90,
                  270,
                  65
                ]
              },
              {
                "poly": [
                  [
                    90,
                    26
                  ],
                  [
                    120,
                    26
                  ],
                  [
                    120,
                    34
                  ],
                  [
                    90,
                    34
                  ]
                ],
                "closed": true
              },
              {
                "text": "fuse",
                "at": [
                  105,
                  20
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  160,
                  30,
                  178,
                  20
                ]
              },
              {
                "text": "switch",
                "at": [
                  170,
                  48
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "earth",
                "at": [
                  8,
                  148
                ],
                "small": true
              },
              {
                "line": [
                  50,
                  144,
                  300,
                  144
                ]
              },
              {
                "line": [
                  300,
                  144,
                  300,
                  105
                ]
              },
              {
                "line": [
                  215,
                  30,
                  258,
                  18
                ],
                "accent": true
              },
              {
                "text": "fault",
                "at": [
                  220,
                  14
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "fuses-earthing.p-st-fault",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A washing machine with a metal case is connected to a 230 V supply through a 13 A fuse. A fault occurs: the live wire touches the case.",
      "parts": [
        {
          "kind": "written",
          "id": "fuses-earthing.p-st-fault-1",
          "question": "Explain why a very large current flows.",
          "modelAnswer": "The live wire is connected to earth through the case and the earth wire.\nThis path has a very low resistance, so the current is very large.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "fuses-earthing.p-st-fault-2",
          "question": "Explain what happens to the fuse and why this makes the machine safe.",
          "modelAnswer": "The large current melts the fuse.\nThe live supply is disconnected, so the case is no longer live.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "fuses-earthing.p-st-fault-3",
          "question": "Why must the fuse be in the live wire?",
          "options": [
            {
              "text": "Because the live wire is thicker",
              "feedback": "It's about disconnecting the high p.d."
            },
            {
              "text": "Because the neutral wire carries no current",
              "feedback": "Both carry the same current normally."
            },
            {
              "text": "So that when it melts, the appliance is disconnected from the high p.d.",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "To make the earth wire work",
              "feedback": "It isolates the appliance from the live supply."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
