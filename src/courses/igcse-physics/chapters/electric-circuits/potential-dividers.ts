import type { Topic } from "../../schema";

export const potentialDividers: Topic = {
  id: "potential-dividers",
  title: "Potential dividers",
  summary: "The volume knob on an old radio and the sensor in a fire alarm both share out a voltage between two resistances. How p.d. depends on resistance, and (Extended) the potential divider and V₁ ÷ V₂ = R₁ ÷ R₂.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Two resistors, 2 kΩ and 4 kΩ, are connected in series to a 6 V battery."],
      question: {
        kind: "mcq",
        id: "potential-dividers.share",
        question: "How is the 6 V shared?",
        options: [
          { text: "4 V across the 4 kΩ resistor, 2 V across the 2 kΩ", correct: true, feedback: "Yes. The bigger resistance gets the bigger share." },
          { text: "3 V each", feedback: "Only if the resistors were equal." },
          { text: "2 V across the 4 kΩ resistor, 4 V across the 2 kΩ", feedback: "The bigger resistance gets more of the p.d." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For a **constant current**, the p.d. across a conductor **increases as its resistance increases** (V = IR). In a series circuit the current is the same through every component, so the components with the larger resistance have the larger p.d. across them.",
      ],
    },
    {
      type: "name-it",
      term: "Potential divider",
      statement: "Extended: two resistors (or a resistor and a sensor) in series across a supply. The supply p.d. is divided between them in the ratio of their resistances: R₁ ÷ R₂ = V₁ ÷ V₂. The output is taken across one of them.",
      formula: "\\frac{R_1}{R_2} = \\frac{V_1}{V_2}",
    },
    {
      type: "visual",
      visual: "potential-divider",
      caption: "Extended: change the lower resistor. Then swap it for an LDR or a thermistor.",
    },
    {
      type: "chat",
      messages: [
        "**Extended: a variable potential divider.** A variable resistor (or a long resistance wire with a sliding contact) has a terminal at each end and a moving contact. Connect the ends across the supply and take the output between the sliding contact and one end: sliding the contact varies the output smoothly from 0 V up to the full supply p.d. This controls, for example, the volume of a speaker or the brightness of a lamp.",
        "**With sensors:** put an LDR or a thermistor as one of the two resistors. As the light or temperature changes, its resistance changes, so the output p.d. changes. That output can switch on a lamp (dusk sensor) or an alarm (fire alarm), often through a relay.",
      ],
    },
    {
      type: "worked",
      problem: "**Extended:** a 10 kΩ resistor and a thermistor are in series across a 9.0 V supply. At room temperature the thermistor's resistance is 20 kΩ. Calculate the p.d. across the thermistor.",
      steps: ["R₁ ÷ R₂ = V₁ ÷ V₂, so the 9.0 V is shared 10 : 20 = 1 : 2.", "Thermistor's share = 2/3 of 9.0 V."],
      answer: "6.0 V",
    },
    {
      type: "trap",
      messages: ["**Extended:** in the potential divider above, the thermistor is heated."],
      question: {
        kind: "mcq",
        id: "potential-dividers.heated",
        question: "What happens to the p.d. across the thermistor?",
        options: [
          { text: "It decreases, because its resistance falls so it takes a smaller share", correct: true, feedback: "Yes. Hotter NTC thermistor → lower resistance → smaller p.d. across it." },
          { text: "It increases, because heat adds energy", feedback: "Its resistance falls, so its share of the p.d. falls." },
          { text: "It stays at 6.0 V", feedback: "The share depends on the resistances, which have changed." },
          { text: "It becomes 9.0 V", feedback: "It falls." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "potential-dividers.teach",
      prompt: "Teach it (Extended): explain how an LDR and a fixed resistor in a potential divider can give an output p.d. that rises as it gets dark.",
      modelAnswer:
        "Put the LDR and a fixed resistor in series across the supply and take the output across the LDR. The supply p.d. is shared in the ratio of the resistances. As it gets darker the LDR's resistance increases, so it takes a bigger share of the p.d.: the output across it rises. This rising output can be used to switch on a street lamp, for example through a relay.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "potential-dividers.exam-share",
          question: "The same current flows through a 5 Ω and a 15 Ω resistor in series. Which has the larger p.d. across it?",
          options: [
            { text: "The 15 Ω resistor", correct: true, feedback: "Yes. V = IR: bigger R, bigger V." },
            { text: "The 5 Ω resistor", feedback: "Same current: bigger R gives bigger p.d." },
            { text: "They are equal", feedback: "Equal only if the resistances were equal." },
            { text: "It depends on the order", feedback: "The order doesn't matter in series." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "potential-dividers.exam-calc",
          question: "**Extended:** resistors of 2.0 kΩ and 6.0 kΩ form a potential divider across 12 V. Calculate the p.d. across the 6.0 kΩ resistor. [2]",
          modelAnswer: "V₁ ÷ V₂ = R₁ ÷ R₂ = 2.0 ÷ 6.0, so the p.d. is shared 1 : 3.\np.d. across 6.0 kΩ = 3/4 × 12 = 9.0 V.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Potential divider", meaning: "Extended: resistors in series across a supply, sharing the p.d. in the ratio of their resistances." }],
      formulas: [{ tex: "\\frac{R_1}{R_2} = \\frac{V_1}{V_2}", note: "Extended." }],
      points: [
        "For a constant current, a bigger resistance has a bigger p.d. across it.",
        "Extended: a sliding contact on a variable resistor gives a variable output from 0 V to the supply p.d.",
        "Extended: with an LDR or thermistor, the output depends on light or temperature.",
      ],
      mistakes: ["The bigger resistor gets the bigger share, not the smaller one.", "Shares must add up to the supply p.d."],
      examTips: ["Work out the fraction of the total resistance, then multiply by the supply p.d."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "potential-dividers.p-pd-r",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "For a constant current, what happens to the p.d. across a conductor as its resistance increases?",
      "options": [
        {
          "text": "It decreases",
          "feedback": "Bigger R, bigger V for the same I."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. V = IR."
        },
        {
          "text": "It stays the same",
          "feedback": "V depends on R."
        },
        {
          "text": "It becomes zero",
          "feedback": "It increases."
        }
      ]
    },
    {
      "id": "potential-dividers.p-bigger-share",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A 2 Ω and an 8 Ω resistor are in series with a battery. Which has the larger p.d. across it?",
      "options": [
        {
          "text": "Both the same",
          "feedback": "Only if the resistances were equal."
        },
        {
          "text": "The 2 Ω resistor",
          "feedback": "The bigger resistance takes the bigger share."
        },
        {
          "text": "The 8 Ω resistor",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Neither",
          "feedback": "The 8 Ω has the larger p.d."
        }
      ]
    },
    {
      "id": "potential-dividers.p-vary",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is a variable potential divider used for?",
      "options": [
        {
          "text": "Changing a.c. to d.c.",
          "feedback": "That's a diode."
        },
        {
          "text": "Making the supply p.d. bigger",
          "feedback": "It can't exceed the supply."
        },
        {
          "text": "Measuring resistance",
          "feedback": "It provides a variable p.d."
        },
        {
          "text": "Giving an output p.d. that can be varied from zero up to the supply p.d.",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "potential-dividers.p-ldr-bright",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** an LDR and a fixed resistor form a potential divider. The output is across the LDR. It gets brighter. What happens to the output?",
      "options": [
        {
          "text": "It stays the same",
          "feedback": "It changes with light."
        },
        {
          "text": "It becomes the full supply p.d.",
          "feedback": "It decreases."
        },
        {
          "text": "It decreases",
          "correct": true,
          "feedback": "Yes. The LDR's resistance falls, so its share falls."
        },
        {
          "text": "It increases",
          "feedback": "Brighter light lowers the LDR's resistance and its share."
        }
      ],
      "extended": true
    },
    {
      "id": "potential-dividers.p-def-pd-rule",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State how the p.d. across a conductor changes with its resistance for a constant current.",
      "modelAnswer": "The p.d. increases as the resistance increases.",
      "form": "definition"
    },
    {
      "id": "potential-dividers.p-calc-divider",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a 2.0 kΩ and an 8.0 kΩ resistor are connected in series across a 10 V supply. Calculate the p.d. across the 8.0 kΩ resistor.",
      "modelAnswer": "V₁ ÷ V₂ = R₁ ÷ R₂, so the 10 V is shared in the ratio 2 : 8.\np.d. across 8.0 kΩ = 8/10 × 10 = 8.0 V.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "p.d. across 8.0 kΩ",
            "value": 8.0,
            "unit": "V"
          }
        ],
        "method": [
          {
            "text": "Shares 10 V in the ratio 2 : 8 (8/10 of 10 V)",
            "eq": "divider",
            "sub": [
              "8/10*10",
              "8/10"
            ]
          }
        ]
      }
    },
    {
      "id": "potential-dividers.p-desc-variable",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe the action of a variable potential divider.",
      "modelAnswer": "A resistance (e.g. a variable resistor or a long wire) is connected across the supply.\nA sliding contact moves along it, and the output is taken between the slider and one end.\nMoving the slider changes the output p.d. smoothly from zero to the full supply p.d.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "potential-dividers.p-x-plot-ldr",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student measures the resistance R of an LDR at different distances d from a lamp. Plot R against d, draw the line of best fit and find its gradient.",
      "points": [
        [
          10,
          1.2
        ],
        [
          20,
          2.4
        ],
        [
          30,
          3.7
        ],
        [
          40,
          4.8
        ],
        [
          50,
          6.1
        ],
        [
          60,
          7.2
        ]
      ],
      "x": {
        "label": "distance / cm",
        "max": 60,
        "step": 10
      },
      "y": {
        "label": "resistance / kΩ",
        "max": 8,
        "step": 2
      },
      "gradientMeaning": "how fast R increases with distance (kΩ per cm)",
      "explanation": "R increases steadily as the LDR moves away from the lamp (less light): about 0.121 kΩ per cm here.",
      "form": "practical",
      "table": [
        [
          "10",
          "1.2"
        ],
        [
          "20",
          "2.4"
        ],
        [
          "30",
          "3.7"
        ],
        [
          "40",
          "4.8"
        ],
        [
          "50",
          "6.1"
        ],
        [
          "60",
          "7.2"
        ]
      ],
      "gradientUnit": "kΩ/cm"
    },
    {
      "id": "potential-dividers.p-prac-thermistor-div",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** plan an experiment to find how the output of a potential divider made of a fixed resistor and a thermistor changes with temperature.",
      "modelAnswer": "Connect the fixed resistor and thermistor in series across a supply, with a voltmeter across the thermistor.\nPut the thermistor in a beaker of water with a thermometer; heat the water in steps.\nRecord the temperature and the voltmeter reading at each step (stir first), then plot output p.d. against temperature.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "potential-dividers.p-d-pdiv",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the potential divider shown, the room gets darker. What happens to the voltmeter reading?",
      "options": [
        {
          "text": "It stays the same",
          "feedback": "It depends on the light."
        },
        {
          "text": "It decreases",
          "feedback": "In the dark the LDR's resistance rises."
        },
        {
          "text": "It becomes zero",
          "feedback": "It rises."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. The LDR's resistance rises, so its share of the 6.0 V rises."
        }
      ],
      "figure": {
        "alt": "A potential divider: a 6.0 V battery connected across a fixed resistor R1 and an LDR in series. A voltmeter is connected across the LDR.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 190,
            "items": [
              {
                "line": [
                  25,
                  45,
                  77.0,
                  45
                ]
              },
              {
                "line": [
                  113.0,
                  45,
                  147.0,
                  45
                ]
              },
              {
                "line": [
                  183.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  77.0,
                  45,
                  83.0,
                  45
                ]
              },
              {
                "line": [
                  107.0,
                  45,
                  113.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    83.0,
                    40
                  ],
                  [
                    107.0,
                    40
                  ],
                  [
                    107.0,
                    50
                  ],
                  [
                    83.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "R₁",
                "at": [
                  95.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  147.0,
                  45,
                  153.0,
                  45
                ]
              },
              {
                "line": [
                  177.0,
                  45,
                  183.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    153.0,
                    40
                  ],
                  [
                    177.0,
                    40
                  ],
                  [
                    177.0,
                    50
                  ],
                  [
                    153.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  165.0,
                  45,
                  15
                ]
              },
              {
                "line": [
                  149.0,
                  19,
                  158.0,
                  30
                ],
                "arrow": true
              },
              {
                "line": [
                  159.0,
                  17,
                  168.0,
                  28
                ],
                "arrow": true
              },
              {
                "text": "LDR",
                "at": [
                  165.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  141.0,
                  45,
                  141.0,
                  13
                ]
              },
              {
                "line": [
                  141.0,
                  13,
                  155.0,
                  13
                ]
              },
              {
                "line": [
                  175.0,
                  13,
                  189.0,
                  13
                ]
              },
              {
                "line": [
                  189.0,
                  13,
                  189.0,
                  45
                ]
              },
              {
                "circle": [
                  165.0,
                  13,
                  10
                ]
              },
              {
                "text": "V",
                "at": [
                  165.0,
                  18
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "V",
                "at": [
                  179.0,
                  1
                ],
                "anchor": "start",
                "small": true
              },
              {
                "line": [
                  25,
                  165,
                  112.0,
                  165
                ]
              },
              {
                "line": [
                  148.0,
                  165,
                  235,
                  165
                ]
              },
              {
                "line": [
                  112.0,
                  165,
                  120.0,
                  165
                ]
              },
              {
                "line": [
                  140.0,
                  165,
                  148.0,
                  165
                ]
              },
              {
                "line": [
                  120.0,
                  151,
                  120.0,
                  179
                ]
              },
              {
                "line": [
                  126.0,
                  158,
                  126.0,
                  172
                ]
              },
              {
                "line": [
                  127.0,
                  158,
                  127.0,
                  172
                ]
              },
              {
                "line": [
                  127.0,
                  165,
                  133.0,
                  165
                ],
                "dashed": true
              },
              {
                "line": [
                  134.0,
                  151,
                  134.0,
                  179
                ]
              },
              {
                "line": [
                  140.0,
                  158,
                  140.0,
                  172
                ]
              },
              {
                "line": [
                  141.0,
                  158,
                  141.0,
                  172
                ]
              },
              {
                "text": "6.0 V",
                "at": [
                  130.0,
                  193
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  165
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  165
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "potential-dividers.p-st-night-light",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a night light uses an LDR and a 10 kΩ resistor as a potential divider across a 6.0 V supply. The output is taken across the LDR.",
      "parts": [
        {
          "kind": "written",
          "id": "potential-dividers.p-st-night-light-1",
          "question": "In bright light the LDR's resistance is 2.0 kΩ. Calculate the output p.d.",
          "modelAnswer": "The p.d. is shared 10 : 2.0, so the LDR's share is 2.0/12.\nOutput = 2.0/12 × 6.0 = 1.0 V.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Output p.d.",
                "value": 1.0,
                "unit": "V"
              }
            ],
            "method": [
              {
                "text": "LDR's share is 2.0/12 of 6.0 V",
                "eq": "divider",
                "sub": [
                  "2/12*6",
                  "2/12"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "potential-dividers.p-st-night-light-2",
          "question": "In the dark the LDR's resistance is 50 kΩ. Calculate the output p.d.",
          "modelAnswer": "LDR's share = 50/60.\nOutput = 50/60 × 6.0 = 5.0 V.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Output p.d.",
                "value": 5.0,
                "unit": "V"
              }
            ],
            "method": [
              {
                "text": "LDR's share is 50/60 of 6.0 V",
                "eq": "divider",
                "sub": [
                  "50/60*6",
                  "50/60"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "potential-dividers.p-st-night-light-3",
          "question": "Explain why this circuit can switch on a lamp at night.",
          "modelAnswer": "The output p.d. is high in the dark and low in the light, so it can switch on the lamp (e.g. through a relay) when it gets dark.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "potential-dividers.p-ntc-heat",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a thermistor and a fixed resistor form a potential divider; the output is across the fixed resistor. The thermistor is heated. What happens to the output?",
      "options": [
        {
          "text": "It decreases",
          "feedback": "The output is across the fixed resistor, whose share rises."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. The thermistor's resistance falls, so the fixed resistor's share rises."
        },
        {
          "text": "It stays the same",
          "feedback": "It changes with temperature."
        },
        {
          "text": "It becomes zero",
          "feedback": "It increases."
        }
      ],
      "extended": true
    },
    {
      "id": "potential-dividers.p-slider",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the slider of a variable potential divider across a 12 V supply is moved to the middle. What is the output (between the slider and the bottom end)?",
      "options": [
        {
          "text": "24 V",
          "feedback": "It can't exceed the supply."
        },
        {
          "text": "0 V",
          "feedback": "That's at the bottom."
        },
        {
          "text": "6 V",
          "correct": true,
          "feedback": "Yes. Half the resistance, half the p.d."
        },
        {
          "text": "12 V",
          "feedback": "That's at the top."
        }
      ],
      "extended": true
    },
    {
      "id": "potential-dividers.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in a potential divider, R₁ = 3 kΩ and V₁ = 2 V, while V₂ = 6 V. What is R₂?",
      "options": [
        {
          "text": "9 kΩ",
          "correct": true,
          "feedback": "Yes. R₁ ÷ R₂ = V₁ ÷ V₂."
        },
        {
          "text": "1 kΩ",
          "feedback": "R₂ is bigger, since V₂ is bigger."
        },
        {
          "text": "4 kΩ",
          "feedback": "Use the ratio: 3 × 6/2."
        },
        {
          "text": "6 kΩ",
          "feedback": "R₂ = 3 × 3 = 9 kΩ."
        }
      ],
      "extended": true
    },
    {
      "id": "potential-dividers.p-constant-i",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A constant current of 0.2 A flows through two wires. Wire X has twice the resistance of wire Y. How do the p.d.s compare?",
      "options": [
        {
          "text": "The p.d. across Y is twice that across X",
          "feedback": "Bigger R, bigger V."
        },
        {
          "text": "The p.d. across X is twice that across Y",
          "correct": true,
          "feedback": "Yes. V = IR."
        },
        {
          "text": "X has half the p.d.",
          "feedback": "It's double."
        },
        {
          "text": "They are equal",
          "feedback": "Same current, different R: different V."
        }
      ]
    },
    {
      "id": "potential-dividers.p-def-divider",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state the equation for two resistors used as a potential divider.",
      "modelAnswer": "R₁ ÷ R₂ = V₁ ÷ V₂.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "potential-dividers.p-short-fire",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a fire alarm uses a thermistor in a potential divider, with the output across the fixed resistor. Explain why the output rises when there is a fire.",
      "modelAnswer": "The thermistor gets hotter, so its resistance falls.\nIt takes a smaller share of the supply p.d., so the fixed resistor's share (the output) rises.",
      "form": "short",
      "extended": true
    },
    {
      "id": "potential-dividers.p-calc-find-r",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a potential divider across 9.0 V has a 12 kΩ resistor and a thermistor. The p.d. across the thermistor is 3.0 V. Calculate the thermistor's resistance.",
      "modelAnswer": "The 12 kΩ resistor has 9.0 − 3.0 = 6.0 V across it, so R₁ ÷ R₂ = V₁ ÷ V₂ gives 12 ÷ R = 6.0 ÷ 3.0.\nR = 6.0 kΩ.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Resistance of the thermistor",
            "value": 6.0,
            "unit": "kΩ"
          }
        ],
        "method": [
          {
            "text": "The 12 kΩ resistor has 9.0 − 3.0 = 6.0 V across it",
            "eq": "divider",
            "sub": "9-3"
          }
        ]
      }
    },
    {
      "id": "potential-dividers.p-desc-auto-light",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** describe and explain how a potential divider containing an LDR can switch on a street lamp automatically when it gets dark.",
      "modelAnswer": "An LDR and a fixed resistor are in series across a supply, with the output taken across the LDR.\nAs it gets darker the LDR's resistance increases.\nSo the LDR's share of the supply p.d. (the output) increases.\nWhen the output is high enough it operates a relay, which switches on the lamp's (mains) circuit.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "potential-dividers.p-x-plot-ntc",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** the output p.d. V of a potential divider with a thermistor is measured at different temperatures θ. Choose suitable scales, plot V against θ and draw the line of best fit through the straight part.",
      "points": [
        [
          20,
          1.6
        ],
        [
          30,
          2.3
        ],
        [
          40,
          3.0
        ],
        [
          50,
          3.8
        ],
        [
          60,
          4.5
        ],
        [
          70,
          5.1
        ]
      ],
      "x": {
        "label": "temperature / °C",
        "max": 70,
        "step": 10,
        "min": 20
      },
      "y": {
        "label": "output / V",
        "max": 6,
        "step": 1
      },
      "gradientMeaning": "the rise in output per degree (V/°C)",
      "explanation": "The output rises steadily, by about 0.0711 V per °C, because the thermistor's resistance falls as it warms (output across the fixed resistor).",
      "form": "practical",
      "scaleChoices": {
        "x": [
          5,
          10,
          20
        ],
        "y": [
          0.5,
          1,
          2
        ],
        "squares": [
          6,
          6
        ]
      },
      "table": [
        [
          "20",
          "1.6"
        ],
        [
          "30",
          "2.3"
        ],
        [
          "40",
          "3.0"
        ],
        [
          "50",
          "3.8"
        ],
        [
          "60",
          "4.5"
        ],
        [
          "70",
          "5.1"
        ]
      ],
      "gradientUnit": "V/°C",
      "extended": true
    },
    {
      "id": "potential-dividers.p-d-thermistor",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in the circuit shown, the thermistor's resistance is 20 kΩ at room temperature. What does the voltmeter read?",
      "options": [
        {
          "text": "9.0 V",
          "feedback": "The p.d. is shared."
        },
        {
          "text": "6.0 V",
          "correct": true,
          "feedback": "Yes. 20/30 of 9.0 V."
        },
        {
          "text": "4.5 V",
          "feedback": "Only if the resistances were equal."
        },
        {
          "text": "3.0 V",
          "feedback": "That's across the 10 kΩ resistor."
        }
      ],
      "figure": {
        "alt": "A potential divider: a 9.0 V battery across a 10 kΩ resistor and a thermistor in series. A voltmeter is across the thermistor.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 190,
            "items": [
              {
                "line": [
                  25,
                  45,
                  77.0,
                  45
                ]
              },
              {
                "line": [
                  113.0,
                  45,
                  147.0,
                  45
                ]
              },
              {
                "line": [
                  183.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  77.0,
                  45,
                  83.0,
                  45
                ]
              },
              {
                "line": [
                  107.0,
                  45,
                  113.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    83.0,
                    40
                  ],
                  [
                    107.0,
                    40
                  ],
                  [
                    107.0,
                    50
                  ],
                  [
                    83.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "10 kΩ",
                "at": [
                  95.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  147.0,
                  45,
                  153.0,
                  45
                ]
              },
              {
                "line": [
                  177.0,
                  45,
                  183.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    153.0,
                    40
                  ],
                  [
                    177.0,
                    40
                  ],
                  [
                    177.0,
                    50
                  ],
                  [
                    153.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  151.0,
                  55,
                  175.0,
                  35
                ]
              },
              {
                "line": [
                  175.0,
                  35,
                  181.0,
                  35
                ]
              },
              {
                "text": "thermistor",
                "at": [
                  165.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  141.0,
                  45,
                  141.0,
                  13
                ]
              },
              {
                "line": [
                  141.0,
                  13,
                  155.0,
                  13
                ]
              },
              {
                "line": [
                  175.0,
                  13,
                  189.0,
                  13
                ]
              },
              {
                "line": [
                  189.0,
                  13,
                  189.0,
                  45
                ]
              },
              {
                "circle": [
                  165.0,
                  13,
                  10
                ]
              },
              {
                "text": "V",
                "at": [
                  165.0,
                  18
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "V",
                "at": [
                  179.0,
                  1
                ],
                "anchor": "start",
                "small": true
              },
              {
                "line": [
                  25,
                  165,
                  112.0,
                  165
                ]
              },
              {
                "line": [
                  148.0,
                  165,
                  235,
                  165
                ]
              },
              {
                "line": [
                  112.0,
                  165,
                  120.0,
                  165
                ]
              },
              {
                "line": [
                  140.0,
                  165,
                  148.0,
                  165
                ]
              },
              {
                "line": [
                  120.0,
                  151,
                  120.0,
                  179
                ]
              },
              {
                "line": [
                  126.0,
                  158,
                  126.0,
                  172
                ]
              },
              {
                "line": [
                  127.0,
                  158,
                  127.0,
                  172
                ]
              },
              {
                "line": [
                  127.0,
                  165,
                  133.0,
                  165
                ],
                "dashed": true
              },
              {
                "line": [
                  134.0,
                  151,
                  134.0,
                  179
                ]
              },
              {
                "line": [
                  140.0,
                  158,
                  140.0,
                  172
                ]
              },
              {
                "line": [
                  141.0,
                  158,
                  141.0,
                  172
                ]
              },
              {
                "text": "9.0 V",
                "at": [
                  130.0,
                  193
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  165
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  165
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "potential-dividers.p-d-thermistor-hot",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the thermistor in the circuit shown is heated until its resistance is 5.0 kΩ. What does the voltmeter read now?",
      "options": [
        {
          "text": "3.0 V",
          "correct": true,
          "feedback": "Yes. 5/15 of 9.0 V."
        },
        {
          "text": "9.0 V",
          "feedback": "It's shared."
        },
        {
          "text": "6.0 V",
          "feedback": "That was at room temperature."
        },
        {
          "text": "1.0 V",
          "feedback": "5/15 × 9.0 = 3.0 V."
        }
      ],
      "figure": {
        "alt": "A potential divider: a 9.0 V battery across a 10 kΩ resistor and a thermistor in series. A voltmeter is across the thermistor.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 190,
            "items": [
              {
                "line": [
                  25,
                  45,
                  77.0,
                  45
                ]
              },
              {
                "line": [
                  113.0,
                  45,
                  147.0,
                  45
                ]
              },
              {
                "line": [
                  183.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  77.0,
                  45,
                  83.0,
                  45
                ]
              },
              {
                "line": [
                  107.0,
                  45,
                  113.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    83.0,
                    40
                  ],
                  [
                    107.0,
                    40
                  ],
                  [
                    107.0,
                    50
                  ],
                  [
                    83.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "10 kΩ",
                "at": [
                  95.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  147.0,
                  45,
                  153.0,
                  45
                ]
              },
              {
                "line": [
                  177.0,
                  45,
                  183.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    153.0,
                    40
                  ],
                  [
                    177.0,
                    40
                  ],
                  [
                    177.0,
                    50
                  ],
                  [
                    153.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  151.0,
                  55,
                  175.0,
                  35
                ]
              },
              {
                "line": [
                  175.0,
                  35,
                  181.0,
                  35
                ]
              },
              {
                "text": "thermistor",
                "at": [
                  165.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  141.0,
                  45,
                  141.0,
                  13
                ]
              },
              {
                "line": [
                  141.0,
                  13,
                  155.0,
                  13
                ]
              },
              {
                "line": [
                  175.0,
                  13,
                  189.0,
                  13
                ]
              },
              {
                "line": [
                  189.0,
                  13,
                  189.0,
                  45
                ]
              },
              {
                "circle": [
                  165.0,
                  13,
                  10
                ]
              },
              {
                "text": "V",
                "at": [
                  165.0,
                  18
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "V",
                "at": [
                  179.0,
                  1
                ],
                "anchor": "start",
                "small": true
              },
              {
                "line": [
                  25,
                  165,
                  112.0,
                  165
                ]
              },
              {
                "line": [
                  148.0,
                  165,
                  235,
                  165
                ]
              },
              {
                "line": [
                  112.0,
                  165,
                  120.0,
                  165
                ]
              },
              {
                "line": [
                  140.0,
                  165,
                  148.0,
                  165
                ]
              },
              {
                "line": [
                  120.0,
                  151,
                  120.0,
                  179
                ]
              },
              {
                "line": [
                  126.0,
                  158,
                  126.0,
                  172
                ]
              },
              {
                "line": [
                  127.0,
                  158,
                  127.0,
                  172
                ]
              },
              {
                "line": [
                  127.0,
                  165,
                  133.0,
                  165
                ],
                "dashed": true
              },
              {
                "line": [
                  134.0,
                  151,
                  134.0,
                  179
                ]
              },
              {
                "line": [
                  140.0,
                  158,
                  140.0,
                  172
                ]
              },
              {
                "line": [
                  141.0,
                  158,
                  141.0,
                  172
                ]
              },
              {
                "text": "9.0 V",
                "at": [
                  130.0,
                  193
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  165
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  165
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "potential-dividers.p-st-alarm-div",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a frost alarm uses a thermistor and a 5.0 kΩ resistor as a potential divider across a 6.0 V supply. The alarm sounds when the p.d. across the thermistor rises above 4.0 V.",
      "parts": [
        {
          "kind": "written",
          "id": "potential-dividers.p-st-alarm-div-1",
          "question": "Explain why the p.d. across the thermistor rises as the temperature falls.",
          "modelAnswer": "As the temperature falls the thermistor's resistance increases.\nSo it takes a larger share of the 6.0 V.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "potential-dividers.p-st-alarm-div-2",
          "question": "Calculate the resistance of the thermistor when the alarm just sounds.",
          "modelAnswer": "The resistor then has 2.0 V; the ratio R₁ ÷ R₂ = V₁ ÷ V₂ gives 5.0 ÷ R = 2.0 ÷ 4.0.\nR = 10 kΩ.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Resistance of the thermistor",
                "value": 10.0,
                "unit": "kΩ"
              }
            ],
            "method": [
              {
                "text": "The fixed resistor has 6.0 − 4.0 = 2.0 V across it",
                "eq": "divider",
                "sub": "6-4"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "potential-dividers.p-st-alarm-div-3",
          "question": "Suggest how to make the alarm sound at a lower temperature.",
          "modelAnswer": "Increase the resistance of the fixed resistor (e.g. use a variable resistor and turn it up).",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
