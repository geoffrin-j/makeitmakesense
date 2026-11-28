import type { Topic } from "../../schema";

export const seriesCircuits: Topic = {
  id: "series-circuits",
  title: "Series circuits",
  summary: "In an old string of fairy lights, one dead bulb makes the whole string go dark. Current, e.m.f., resistance and (Extended) p.d. in series circuits.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["In an old set of fairy lights, one bulb fails and every bulb on the string goes out."],
      question: {
        kind: "mcq",
        id: "series-circuits.fairy",
        question: "Why?",
        options: [
          { text: "The bulbs are in series: one break stops the current everywhere", correct: true, feedback: "Yes. A series circuit has only one path." },
          { text: "The failed bulb uses up all the energy", feedback: "There's no current at all once the path is broken." },
          { text: "The other bulbs overheat", feedback: "There's no current at all." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In a **series circuit** the components are connected one after another in a **single loop**. There's only one path for the current.",
        "**The current is the same at every point in a series circuit.** Ammeters anywhere in the loop give the same reading. The current isn't \"used up\" by the components: the energy is.",
      ],
    },
    {
      type: "visual",
      visual: "series-parallel",
      caption: "Stay on Series. Change the supply voltage, then break the second lamp.",
    },
    {
      type: "chat",
      messages: [
        "**Cells in series:** their e.m.f.s add up (if they all face the same way). Three 1.5 V cells in series make 4.5 V. If one is turned round, it subtracts.",
        "**Resistors in series:** the combined resistance is the sum: R = R₁ + R₂ + R₃ … Two 6 Ω lamps in series have 12 Ω in total, so less current flows than with one lamp.",
        "**Extended:** the **total p.d. across the components equals the sum of the individual p.d.s**, and this equals the supply e.m.f. (for a supply with no internal resistance). The p.d. is shared in proportion to the resistances.",
      ],
    },
    {
      type: "worked",
      problem: "A 2.0 Ω and a 4.0 Ω resistor are in series with two 1.5 V cells. Calculate the combined resistance and the current.",
      steps: ["E.m.f. = 1.5 + 1.5 = 3.0 V.", "R = 2.0 + 4.0 = 6.0 Ω.", "I = V ÷ R = 3.0 ÷ 6.0."],
      answer: "6.0 Ω; I = 0.50 A",
    },
    {
      type: "worked",
      problem: "**Extended:** in the circuit above, calculate the p.d. across each resistor.",
      steps: ["V = IR.", "Across 2.0 Ω: 0.50 × 2.0 = 1.0 V.", "Across 4.0 Ω: 0.50 × 4.0 = 2.0 V. Check: 1.0 + 2.0 = 3.0 V."],
      answer: "1.0 V and 2.0 V",
    },
    {
      type: "trap",
      messages: ["A student says that in a series circuit with two lamps, the current is bigger before the first lamp than after it, because the lamp uses some current up."],
      question: {
        kind: "mcq",
        id: "series-circuits.used-up",
        question: "What's correct?",
        options: [
          { text: "The current is the same everywhere; the lamps transfer energy, not current", correct: true, feedback: "Yes. Charge flows all the way round; energy is what's transferred." },
          { text: "The current is smaller after each lamp", feedback: "That's the trap. Current isn't used up." },
          { text: "The current is bigger after each lamp", feedback: "It's the same everywhere." },
          { text: "There is no current after the first lamp", feedback: "The same current flows all the way round." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "series-circuits.teach",
      prompt: "Teach it: describe what happens to the current, the total resistance and the brightness of the lamps when a second identical lamp is added in series with the first.",
      modelAnswer:
        "Adding a second lamp in series increases the total resistance (it doubles, for identical lamps). So, for the same supply, the current decreases (it halves) and it is the same through both lamps. Each lamp gets only half the p.d., so both are dimmer than one lamp on its own. If either lamp breaks, the circuit is broken and both go out.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "series-circuits.exam-r",
          question: "Resistors of 3 Ω, 5 Ω and 10 Ω are connected in series. What is the combined resistance?",
          options: [
            { text: "18 Ω", correct: true, feedback: "Yes. Add them." },
            { text: "1.6 Ω", feedback: "That's for parallel." },
            { text: "10 Ω", feedback: "Add all three." },
            { text: "150 Ω", feedback: "Add, don't multiply." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "series-circuits.exam-calc",
          question: "A 12 V battery is connected in series with resistors of 8.0 Ω and 16 Ω. Calculate the current in the circuit. [3]",
          modelAnswer: "R = 8.0 + 16 = 24 Ω.\nI = V ÷ R = 12 ÷ 24.\nI = 0.50 A.",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Series: one path; the current is the same at every point.",
        "E.m.f.s of cells in series add (when facing the same way).",
        "R = R₁ + R₂ + … for resistors in series.",
        "Extended: p.d.s across series components add up to the supply e.m.f.; bigger R gets the bigger share.",
        "One break stops everything.",
      ],
      formulas: [{ tex: "R = R_1 + R_2", note: "Series resistors." }],
      mistakes: ["Current is not used up in a component.", "A reversed cell subtracts its e.m.f."],
      examTips: ["Find the total resistance first, then the current, then each p.d."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "series-circuits.p-same-current",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a series circuit, how does the current compare at different points?",
      "options": [
        {
          "text": "It is zero after the first component",
          "feedback": "The same current flows all the way round."
        },
        {
          "text": "It is largest near the battery",
          "feedback": "It's the same everywhere."
        },
        {
          "text": "It is the same everywhere",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It decreases after each component",
          "feedback": "Current isn't used up."
        }
      ]
    },
    {
      "id": "series-circuits.p-emf-add",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Three 1.5 V cells are connected in series, all facing the same way. What is the total e.m.f.?",
      "options": [
        {
          "text": "3.0 V",
          "feedback": "Three cells: 4.5 V."
        },
        {
          "text": "4.5 V",
          "correct": true,
          "feedback": "Yes. Add them."
        },
        {
          "text": "1.5 V",
          "feedback": "In series the e.m.f.s add."
        },
        {
          "text": "0.5 V",
          "feedback": "Add, don't divide."
        }
      ]
    },
    {
      "id": "series-circuits.p-r-add",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Resistors of 2 Ω and 5 Ω are connected in series. What is the combined resistance?",
      "options": [
        {
          "text": "10 Ω",
          "feedback": "Add, don't multiply."
        },
        {
          "text": "3 Ω",
          "feedback": "Add them."
        },
        {
          "text": "7 Ω",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "1.4 Ω",
          "feedback": "That's for parallel."
        }
      ]
    },
    {
      "id": "series-circuits.p-one-break",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In a series circuit of three lamps, one lamp breaks. What happens?",
      "options": [
        {
          "text": "Nothing changes",
          "feedback": "The circuit is broken."
        },
        {
          "text": "Only the broken lamp goes out",
          "feedback": "That's parallel."
        },
        {
          "text": "All the lamps go out",
          "correct": true,
          "feedback": "Yes. The only path is broken."
        },
        {
          "text": "The others get brighter",
          "feedback": "There's no current at all."
        }
      ]
    },
    {
      "id": "series-circuits.p-def-series-current",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State how the current at different points in a series circuit compares.",
      "modelAnswer": "The current is the same at every point.",
      "form": "definition"
    },
    {
      "id": "series-circuits.p-short-cells",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Two 1.5 V cells are connected in series. State the total e.m.f. if they face (a) the same way and (b) opposite ways.",
      "modelAnswer": "(a) 3.0 V.\n(b) 0 V.",
      "form": "short"
    },
    {
      "id": "series-circuits.p-calc-total-r",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A 4.0 Ω and an 8.0 Ω resistor are connected in series to a 6.0 V battery. Calculate the combined resistance and the current.",
      "modelAnswer": "R = 4.0 + 8.0 = 12 Ω.\nI = V ÷ R = 6.0 ÷ 12 = 0.50 A.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Combined resistance",
            "value": 12.0,
            "unit": "Ω"
          },
          {
            "label": "Current",
            "value": 0.5,
            "unit": "A",
            "ecf": "6 / a1"
          }
        ]
      }
    },
    {
      "id": "series-circuits.p-calc-emf",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A torch uses four 1.5 V cells in series to light a lamp of resistance 12 Ω. Calculate the current.",
      "modelAnswer": "E.m.f. = 4 × 1.5 = 6.0 V.\nI = 6.0 ÷ 12 = 0.50 A.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Current",
            "value": 0.5,
            "unit": "A"
          }
        ],
        "method": [
          {
            "text": "Total e.m.f. = 4 × 1.5 = 6.0 V",
            "value": 6.0
          }
        ]
      }
    },
    {
      "id": "series-circuits.p-calc-three-r",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Resistors of 10 Ω, 20 Ω and 30 Ω are connected in series to a 12 V supply. Calculate the current.",
      "modelAnswer": "R = 10 + 20 + 30 = 60 Ω.\nI = 12 ÷ 60 = 0.20 A.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Current",
            "value": 0.2,
            "unit": "A"
          }
        ],
        "method": [
          {
            "text": "Total resistance = 10 + 20 + 30 = 60 Ω",
            "eq": "seriesr",
            "value": 60.0
          }
        ]
      }
    },
    {
      "id": "series-circuits.p-x-ammeters",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student puts ammeters at three different points in a series circuit. What should she find?",
      "options": [
        {
          "text": "They all read zero",
          "feedback": "Current flows round the loop."
        },
        {
          "text": "Each reads less than the one before",
          "feedback": "Current isn't used up."
        },
        {
          "text": "The one nearest the battery reads most",
          "feedback": "They're all the same."
        },
        {
          "text": "All three read the same",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "series-circuits.p-x-sum-pd",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "In a series circuit, voltmeters across two lamps read 2.4 V and 3.6 V. What is the e.m.f. of the supply (assuming no other losses)?",
      "answer": 6.0,
      "tolerance": 0.05,
      "explanation": "2.4 + 3.6 = 6.0 V: the p.d.s add up to the e.m.f.",
      "form": "practical",
      "unit": "V"
    },
    {
      "id": "series-circuits.p-d-a1-a2",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In the circuit shown, ammeter A1 reads 0.30 A. What does A2 read?",
      "options": [
        {
          "text": "0.15 A",
          "feedback": "Current isn't shared out in series."
        },
        {
          "text": "0 A",
          "feedback": "The same current flows round."
        },
        {
          "text": "0.60 A",
          "feedback": "It's the same, not doubled."
        },
        {
          "text": "0.30 A",
          "correct": true,
          "feedback": "Yes. Series: same current everywhere."
        }
      ],
      "figure": {
        "alt": "A series circuit: a battery, a switch and two lamps L1 and L2 in one loop, with ammeter A1 before the lamps and ammeter A2 after them.",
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
                  86.0,
                  45
                ]
              },
              {
                "line": [
                  104.0,
                  45,
                  113.0,
                  45
                ]
              },
              {
                "circle": [
                  95.0,
                  45,
                  9
                ]
              },
              {
                "line": [
                  88.6,
                  38.6,
                  101.4,
                  51.4
                ]
              },
              {
                "line": [
                  88.6,
                  51.4,
                  101.4,
                  38.6
                ]
              },
              {
                "text": "L1",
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
                  156.0,
                  45
                ]
              },
              {
                "line": [
                  174.0,
                  45,
                  183.0,
                  45
                ]
              },
              {
                "circle": [
                  165.0,
                  45,
                  9
                ]
              },
              {
                "line": [
                  158.6,
                  38.6,
                  171.4,
                  51.4
                ]
              },
              {
                "line": [
                  158.6,
                  51.4,
                  171.4,
                  38.6
                ]
              },
              {
                "text": "L2",
                "at": [
                  165.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  165,
                  77.0,
                  165
                ]
              },
              {
                "line": [
                  113.0,
                  165,
                  147.0,
                  165
                ]
              },
              {
                "line": [
                  183.0,
                  165,
                  235,
                  165
                ]
              },
              {
                "line": [
                  77.0,
                  165,
                  85.0,
                  165
                ]
              },
              {
                "line": [
                  105.0,
                  165,
                  113.0,
                  165
                ]
              },
              {
                "line": [
                  85.0,
                  151,
                  85.0,
                  179
                ]
              },
              {
                "line": [
                  91.0,
                  158,
                  91.0,
                  172
                ]
              },
              {
                "line": [
                  92.0,
                  158,
                  92.0,
                  172
                ]
              },
              {
                "line": [
                  92.0,
                  165,
                  98.0,
                  165
                ],
                "dashed": true
              },
              {
                "line": [
                  99.0,
                  151,
                  99.0,
                  179
                ]
              },
              {
                "line": [
                  105.0,
                  158,
                  105.0,
                  172
                ]
              },
              {
                "line": [
                  106.0,
                  158,
                  106.0,
                  172
                ]
              },
              {
                "line": [
                  147.0,
                  165,
                  155.0,
                  165
                ]
              },
              {
                "line": [
                  175.0,
                  165,
                  183.0,
                  165
                ]
              },
              {
                "circle": [
                  155.0,
                  165,
                  2
                ]
              },
              {
                "circle": [
                  175.0,
                  165,
                  2
                ]
              },
              {
                "line": [
                  155.0,
                  165,
                  175.0,
                  165
                ]
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  87.0
                ]
              },
              {
                "line": [
                  25,
                  123.0,
                  25,
                  165
                ]
              },
              {
                "line": [
                  25,
                  87.0,
                  25,
                  95.0
                ]
              },
              {
                "line": [
                  25,
                  115.0,
                  25,
                  123.0
                ]
              },
              {
                "circle": [
                  25,
                  105.0,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  25,
                  110.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "A1",
                "at": [
                  45,
                  109.0
                ],
                "anchor": "start",
                "small": true
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  87.0
                ]
              },
              {
                "line": [
                  235,
                  123.0,
                  235,
                  165
                ]
              },
              {
                "line": [
                  235,
                  87.0,
                  235,
                  95.0
                ]
              },
              {
                "line": [
                  235,
                  115.0,
                  235,
                  123.0
                ]
              },
              {
                "circle": [
                  235,
                  105.0,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  235,
                  110.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "A2",
                "at": [
                  255,
                  109.0
                ],
                "anchor": "start",
                "small": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "series-circuits.p-d-ser-r",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the current in the circuit shown?",
      "options": [
        {
          "text": "2.0 A",
          "feedback": "I = V ÷ R = 6.0 ÷ 12."
        },
        {
          "text": "0.50 A",
          "correct": true,
          "feedback": "Yes. 6.0 V ÷ 12 Ω."
        },
        {
          "text": "0.75 A",
          "feedback": "Use the total resistance, 12 Ω."
        },
        {
          "text": "1.5 A",
          "feedback": "Add the resistances first: 12 Ω."
        }
      ],
      "figure": {
        "alt": "A series circuit: a 6.0 V battery with a 4.0 Ω resistor and an 8.0 Ω resistor in series, and an ammeter.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 180,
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
                "text": "4.0 Ω",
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
                "text": "8.0 Ω",
                "at": [
                  165.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  155,
                  77.0,
                  155
                ]
              },
              {
                "line": [
                  113.0,
                  155,
                  147.0,
                  155
                ]
              },
              {
                "line": [
                  183.0,
                  155,
                  235,
                  155
                ]
              },
              {
                "line": [
                  77.0,
                  155,
                  85.0,
                  155
                ]
              },
              {
                "line": [
                  105.0,
                  155,
                  113.0,
                  155
                ]
              },
              {
                "line": [
                  85.0,
                  141,
                  85.0,
                  169
                ]
              },
              {
                "line": [
                  91.0,
                  148,
                  91.0,
                  162
                ]
              },
              {
                "line": [
                  92.0,
                  148,
                  92.0,
                  162
                ]
              },
              {
                "line": [
                  92.0,
                  155,
                  98.0,
                  155
                ],
                "dashed": true
              },
              {
                "line": [
                  99.0,
                  141,
                  99.0,
                  169
                ]
              },
              {
                "line": [
                  105.0,
                  148,
                  105.0,
                  162
                ]
              },
              {
                "line": [
                  106.0,
                  148,
                  106.0,
                  162
                ]
              },
              {
                "text": "6.0 V",
                "at": [
                  95.0,
                  183
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  147.0,
                  155,
                  155.0,
                  155
                ]
              },
              {
                "line": [
                  175.0,
                  155,
                  183.0,
                  155
                ]
              },
              {
                "circle": [
                  165.0,
                  155,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  165.0,
                  160
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  155
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  155
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "series-circuits.p-st-fairy",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A string of 20 identical fairy lights is connected in series to a 230 V supply.",
      "parts": [
        {
          "kind": "written",
          "id": "series-circuits.p-st-fairy-1",
          "question": "State what happens to the other lights if one breaks.",
          "modelAnswer": "They all go out.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "series-circuits.p-st-fairy-2",
          "question": "Calculate the p.d. across each light.",
          "modelAnswer": "The p.d. is shared equally: 230 ÷ 20.\n= 11.5 V.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "p.d. across each light",
                "value": 11.5,
                "unit": "V"
              }
            ],
            "method": [
              {
                "text": "Shares 230 V equally between 20 lights",
                "sub": "230/20"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "series-circuits.p-st-fairy-3",
          "question": "How does the current through the first light compare with the current through the last?",
          "options": [
            {
              "text": "It is zero",
              "feedback": "The same current flows."
            },
            {
              "text": "It is bigger",
              "feedback": "Series: same current."
            },
            {
              "text": "It is the same",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It is smaller",
              "feedback": "Series: same current."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "series-circuits.p-dimmer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A second identical lamp is added in series with the first. What happens to the brightness?",
      "options": [
        {
          "text": "The first stays the same and the second is dim",
          "feedback": "They share the current equally."
        },
        {
          "text": "Both are brighter",
          "feedback": "The resistance increases, so the current falls."
        },
        {
          "text": "Nothing changes",
          "feedback": "The current halves."
        },
        {
          "text": "Both lamps are dimmer than one alone",
          "correct": true,
          "feedback": "Yes. The current is smaller."
        }
      ]
    },
    {
      "id": "series-circuits.p-reversed-cell",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Four 1.5 V cells are in series, but one is turned the wrong way round. What is the total e.m.f.?",
      "options": [
        {
          "text": "4.5 V",
          "feedback": "Subtract the reversed one."
        },
        {
          "text": "1.5 V",
          "feedback": "Three add, one subtracts: 3.0 V."
        },
        {
          "text": "3.0 V",
          "correct": true,
          "feedback": "Yes. 4.5 − 1.5."
        },
        {
          "text": "6.0 V",
          "feedback": "The reversed cell subtracts."
        }
      ]
    },
    {
      "id": "series-circuits.p-pd-sum",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a 12 V battery is connected to two resistors in series. The p.d. across one is 4.0 V. What is the p.d. across the other?",
      "options": [
        {
          "text": "8.0 V",
          "correct": true,
          "feedback": "Yes. The p.d.s add up to the e.m.f."
        },
        {
          "text": "12 V",
          "feedback": "They share the 12 V."
        },
        {
          "text": "16 V",
          "feedback": "Subtract, don't add."
        },
        {
          "text": "4.0 V",
          "feedback": "Only if the resistors were equal."
        }
      ],
      "extended": true
    },
    {
      "id": "series-circuits.p-pd-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a 3 Ω and a 6 Ω resistor are in series with a 9 V battery. What is the p.d. across the 6 Ω resistor?",
      "options": [
        {
          "text": "6 V",
          "correct": true,
          "feedback": "Yes. I = 1 A; V = 1 × 6."
        },
        {
          "text": "9 V",
          "feedback": "The p.d. is shared."
        },
        {
          "text": "4.5 V",
          "feedback": "Only if they were equal."
        },
        {
          "text": "3 V",
          "feedback": "That's across the 3 Ω resistor."
        }
      ],
      "extended": true
    },
    {
      "id": "series-circuits.p-short-series-pd",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** state the rule for the p.d.s across components in series, and apply it to a 9.0 V battery with two lamps where one lamp has 5.0 V across it.",
      "modelAnswer": "The p.d.s across the components add up to the supply p.d. (e.m.f.).\nThe other lamp has 9.0 − 5.0 = 4.0 V across it.",
      "form": "short",
      "extended": true
    },
    {
      "id": "series-circuits.p-desc-add-lamp",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A lamp in series with a battery is joined by a second identical lamp in series. Describe what happens to the total resistance, the current and the brightness.",
      "modelAnswer": "The total resistance doubles.\nThe current halves (and is the same in both lamps).\nBoth lamps are dimmer than the single lamp was.",
      "form": "descriptive"
    },
    {
      "id": "series-circuits.p-x-ser-pd",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** in a series circuit with a 9.0 V supply, two voltmeters read 3.2 V and 2.5 V across two lamps. What is the p.d. across the third lamp?",
      "answer": 3.3,
      "tolerance": 0.05,
      "explanation": "9.0 − 3.2 − 2.5 = 3.3 V.",
      "form": "practical",
      "unit": "V",
      "extended": true
    },
    {
      "id": "series-circuits.p-d-ser-pd",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the circuit shown, what is the p.d. across the 8.0 Ω resistor?",
      "options": [
        {
          "text": "2.0 V",
          "feedback": "That's across the 4.0 Ω resistor."
        },
        {
          "text": "6.0 V",
          "feedback": "The 6.0 V is shared."
        },
        {
          "text": "4.0 V",
          "correct": true,
          "feedback": "Yes. I = 0.50 A; V = 0.50 × 8.0."
        },
        {
          "text": "3.0 V",
          "feedback": "Only if the resistors were equal."
        }
      ],
      "figure": {
        "alt": "A series circuit: a 6.0 V battery with a 4.0 Ω resistor and an 8.0 Ω resistor in series, and an ammeter.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 180,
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
                "text": "4.0 Ω",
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
                "text": "8.0 Ω",
                "at": [
                  165.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  155,
                  77.0,
                  155
                ]
              },
              {
                "line": [
                  113.0,
                  155,
                  147.0,
                  155
                ]
              },
              {
                "line": [
                  183.0,
                  155,
                  235,
                  155
                ]
              },
              {
                "line": [
                  77.0,
                  155,
                  85.0,
                  155
                ]
              },
              {
                "line": [
                  105.0,
                  155,
                  113.0,
                  155
                ]
              },
              {
                "line": [
                  85.0,
                  141,
                  85.0,
                  169
                ]
              },
              {
                "line": [
                  91.0,
                  148,
                  91.0,
                  162
                ]
              },
              {
                "line": [
                  92.0,
                  148,
                  92.0,
                  162
                ]
              },
              {
                "line": [
                  92.0,
                  155,
                  98.0,
                  155
                ],
                "dashed": true
              },
              {
                "line": [
                  99.0,
                  141,
                  99.0,
                  169
                ]
              },
              {
                "line": [
                  105.0,
                  148,
                  105.0,
                  162
                ]
              },
              {
                "line": [
                  106.0,
                  148,
                  106.0,
                  162
                ]
              },
              {
                "text": "6.0 V",
                "at": [
                  95.0,
                  183
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  147.0,
                  155,
                  155.0,
                  155
                ]
              },
              {
                "line": [
                  175.0,
                  155,
                  183.0,
                  155
                ]
              },
              {
                "circle": [
                  165.0,
                  155,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  165.0,
                  160
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  155
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  155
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
      "id": "series-circuits.p-st-ser-calc",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a 12 V battery is connected in series with a 2.0 Ω and a 4.0 Ω resistor.",
      "parts": [
        {
          "kind": "written",
          "id": "series-circuits.p-st-ser-calc-1",
          "question": "Calculate the total resistance.",
          "modelAnswer": "2.0 + 4.0 = 6.0 Ω.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Total resistance",
                "value": 6.0,
                "unit": "Ω"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "series-circuits.p-st-ser-calc-2",
          "question": "Calculate the current.",
          "modelAnswer": "I = V ÷ R = 12 ÷ 6.0.\nI = 2.0 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Current",
                "value": 2.0,
                "unit": "A",
                "ecf": "12 / p1"
              }
            ],
            "method": [
              {
                "text": "Uses I = V ÷ R: 12 ÷ 6.0",
                "eq": "ohm",
                "sub": "12/6"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "series-circuits.p-st-ser-calc-3",
          "question": "Calculate the p.d. across each resistor.",
          "modelAnswer": "2.0 Ω: 2.0 × 2.0 = 4.0 V.\n4.0 Ω: 2.0 × 4.0 = 8.0 V.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "p.d. across 2.0 Ω",
                "value": 4.0,
                "unit": "V",
                "ecf": "2 * p2"
              },
              {
                "label": "p.d. across 4.0 Ω",
                "value": 8.0,
                "unit": "V",
                "ecf": "4 * p2"
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "series-circuits.p-ratio-pd",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a 1 kΩ, a 2 kΩ and a 3 kΩ resistor are in series with a 12 V supply. What is the p.d. across the 2 kΩ resistor?",
      "options": [
        {
          "text": "6 V",
          "feedback": "That's across the 3 kΩ resistor."
        },
        {
          "text": "4 V",
          "correct": true,
          "feedback": "Yes. 2/6 of 12 V."
        },
        {
          "text": "2 V",
          "feedback": "That's across the 1 kΩ resistor."
        },
        {
          "text": "12 V",
          "feedback": "The p.d. is shared."
        }
      ],
      "extended": true
    },
    {
      "id": "series-circuits.p-add-resistor",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A resistor is added in series to a circuit with a lamp. What happens to the p.d. across the lamp?",
      "options": [
        {
          "text": "It decreases",
          "correct": true,
          "feedback": "Yes. The current falls and the p.d. is shared with the resistor."
        },
        {
          "text": "It becomes the full supply p.d.",
          "feedback": "It is shared."
        },
        {
          "text": "It increases",
          "feedback": "The lamp now shares the p.d."
        },
        {
          "text": "It stays the same",
          "feedback": "The new resistor takes some of the p.d."
        }
      ]
    },
    {
      "id": "series-circuits.p-short-circuit",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A wire is connected directly across one of two lamps in series. What happens?",
      "options": [
        {
          "text": "That lamp goes out and the other gets brighter",
          "correct": true,
          "feedback": "Yes. The wire short-circuits the first lamp; the other gets the full p.d."
        },
        {
          "text": "Both get brighter",
          "feedback": "The bypassed lamp has no current."
        },
        {
          "text": "Nothing changes",
          "feedback": "The wire gives the current an easier path."
        },
        {
          "text": "Both lamps go out",
          "feedback": "The other still has a complete path."
        }
      ]
    },
    {
      "id": "series-circuits.p-short-short",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why connecting a thick copper wire across one of two lamps in series makes that lamp go out and the other lamp brighter.",
      "modelAnswer": "The wire has almost no resistance, so the current takes that path and none flows through the bypassed lamp.\nThe total resistance falls, so the current increases and the other lamp gets the whole p.d.",
      "form": "short"
    },
    {
      "id": "series-circuits.p-x-ser-i",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A 4.5 V battery is connected to resistors of 22 Ω and 33 Ω in series. Calculate the current to 2 significant figures.",
      "answer": 0.082,
      "tolerance": 0.001,
      "explanation": "I = 4.5 ÷ (22 + 33) = 4.5 ÷ 55 = 0.082 A.",
      "form": "practical",
      "unit": "A",
      "sigFigs": [
        2,
        2
      ]
    },
    {
      "id": "series-circuits.p-x-meter-r",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An ammeter added to a series circuit makes the current fall slightly. Why?",
      "options": [
        {
          "text": "The ammeter has a small resistance, which adds to the total",
          "correct": true,
          "feedback": "Yes. Ideal ammeters would have zero resistance."
        },
        {
          "text": "Ammeters use up current",
          "feedback": "Current isn't used up."
        },
        {
          "text": "The ammeter is in parallel",
          "feedback": "It's in series, adding resistance."
        },
        {
          "text": "The ammeter adds an e.m.f.",
          "feedback": "It adds a small resistance."
        }
      ],
      "form": "practical"
    },
    {
      "id": "series-circuits.p-d-ser-change",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In the circuit shown, the 8.0 Ω resistor is replaced by a 2.0 Ω resistor. What is the new current?",
      "options": [
        {
          "text": "1.0 A",
          "correct": true,
          "feedback": "Yes. 6.0 V ÷ 6.0 Ω."
        },
        {
          "text": "0.50 A",
          "feedback": "That was the old current."
        },
        {
          "text": "3.0 A",
          "feedback": "Use the total resistance, 6.0 Ω."
        },
        {
          "text": "1.5 A",
          "feedback": "6.0 ÷ (4.0 + 2.0) = 1.0 A."
        }
      ],
      "figure": {
        "alt": "A series circuit: a 6.0 V battery with a 4.0 Ω resistor and an 8.0 Ω resistor in series, and an ammeter.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 180,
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
                "text": "4.0 Ω",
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
                "text": "8.0 Ω",
                "at": [
                  165.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  155,
                  77.0,
                  155
                ]
              },
              {
                "line": [
                  113.0,
                  155,
                  147.0,
                  155
                ]
              },
              {
                "line": [
                  183.0,
                  155,
                  235,
                  155
                ]
              },
              {
                "line": [
                  77.0,
                  155,
                  85.0,
                  155
                ]
              },
              {
                "line": [
                  105.0,
                  155,
                  113.0,
                  155
                ]
              },
              {
                "line": [
                  85.0,
                  141,
                  85.0,
                  169
                ]
              },
              {
                "line": [
                  91.0,
                  148,
                  91.0,
                  162
                ]
              },
              {
                "line": [
                  92.0,
                  148,
                  92.0,
                  162
                ]
              },
              {
                "line": [
                  92.0,
                  155,
                  98.0,
                  155
                ],
                "dashed": true
              },
              {
                "line": [
                  99.0,
                  141,
                  99.0,
                  169
                ]
              },
              {
                "line": [
                  105.0,
                  148,
                  105.0,
                  162
                ]
              },
              {
                "line": [
                  106.0,
                  148,
                  106.0,
                  162
                ]
              },
              {
                "text": "6.0 V",
                "at": [
                  95.0,
                  183
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  147.0,
                  155,
                  155.0,
                  155
                ]
              },
              {
                "line": [
                  175.0,
                  155,
                  183.0,
                  155
                ]
              },
              {
                "circle": [
                  165.0,
                  155,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  165.0,
                  160
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  155
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  155
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "series-circuits.p-st-cells-lamps",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A student connects three 1.5 V cells in series with two identical lamps, also in series. One cell has been put in the wrong way round.",
      "parts": [
        {
          "kind": "written",
          "id": "series-circuits.p-st-cells-lamps-1",
          "question": "Calculate the total e.m.f.",
          "modelAnswer": "1.5 + 1.5 − 1.5 = 1.5 V.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Total e.m.f.",
                "value": 1.5,
                "unit": "V"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "series-circuits.p-st-cells-lamps-2",
          "question": "**Extended:** state the p.d. across each lamp.",
          "modelAnswer": "0.75 V.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "series-circuits.p-st-cells-lamps-3",
          "question": "Each lamp has a resistance of 5.0 Ω. Calculate the current.",
          "modelAnswer": "Total R = 10 Ω.\nI = 1.5 ÷ 10 = 0.15 A.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Current",
                "value": 0.15,
                "unit": "A",
                "ecf": "p1 / 10"
              }
            ],
            "method": [
              {
                "text": "Total resistance = 5.0 + 5.0 = 10 Ω",
                "value": 10.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "series-circuits.p-st-cells-lamps-4",
          "question": "The cell is turned round correctly. Calculate the new current.",
          "modelAnswer": "4.5 ÷ 10 = 0.45 A.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "New current",
                "value": 0.45,
                "unit": "A"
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
