import type { Topic } from "../../schema";

export const resistance: Topic = {
  id: "resistance",
  title: "Resistance",
  summary: "The thin wire in a toaster glows red-hot, while the thick cable to the socket stays cool. R = V ÷ I, measuring resistance, how length and thickness matter, and (Extended) current–voltage graphs.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Inside a toaster, thin coiled wires glow red-hot. The same current flows in the thick copper cable to the plug, which stays cool."],
      question: {
        kind: "mcq",
        id: "resistance.toaster",
        question: "Why does the thin wire get so much hotter?",
        options: [
          { text: "It has a much larger resistance", correct: true, feedback: "Yes. Thin, long wires of certain metals resist the current much more, so more energy is transferred to heat there." },
          { text: "More current flows in it", feedback: "The current is the same in series; the resistance is different." },
          { text: "It's closer to the bread", feedback: "It's hot because of its resistance." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Resistance",
      statement: "Resistance R = potential difference ÷ current: R = V ÷ I. It is measured in ohms (Ω). A bigger resistance means a smaller current for the same p.d.",
      formula: "R = \\frac{V}{I}",
    },
    {
      type: "worked",
      problem: "A lamp has a p.d. of 6.0 V across it and a current of 0.50 A through it. Calculate its resistance.",
      steps: ["R = V ÷ I = 6.0 ÷ 0.50."],
      answer: "R = 12 Ω",
    },
    {
      type: "chat",
      messages: [
        "**Experiment to find a resistance:** connect the resistor in series with a cell (or power supply), an **ammeter** and a variable resistor. Connect a **voltmeter in parallel** across the resistor. Read V and I. Change the variable resistor to get several pairs of readings, calculate R = V ÷ I for each, and take the mean (or plot V against I).",
      ],
    },
    {
      type: "visual",
      visual: "wire-resistance",
      caption: "Change the length and the thickness of a metal wire.",
    },
    {
      type: "chat",
      messages: [
        "For a metal wire: a **longer** wire has **more** resistance, and a **thicker** wire (bigger cross-sectional area) has **less** resistance.",
        "**Extended:** resistance is **directly proportional to length** (double the length → double R) and **inversely proportional to cross-sectional area** (double the area → half R).",
      ],
    },
    {
      type: "worked",
      problem: "**Extended:** a 2.0 m wire has a resistance of 6.0 Ω. What is the resistance of a 3.0 m wire of the same material with twice the cross-sectional area?",
      steps: ["Length × 1.5 → R × 1.5 = 9.0 Ω.", "Area × 2 → R ÷ 2."],
      answer: "R = 4.5 Ω",
    },
    {
      type: "visual",
      visual: "iv-graph",
      caption: "Extended: compare the current–voltage graphs.",
    },
    {
      type: "chat",
      messages: [
        "**Extended: current–voltage graphs.**\n- **Resistor** (at constant temperature): a straight line through the origin. I is proportional to V, so R is constant.\n- **Filament lamp**: a curve that gets less steep as V increases. The filament gets hotter, and its resistance increases.\n- **Diode**: almost no current in the reverse direction (very high resistance); in the forward direction, current flows once the p.d. passes about 0.6 V, then rises steeply (low resistance). A diode lets current through in one direction only.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says: \"the I–V graph of a filament lamp curves, so Ohm's law shows its resistance falls as it heats up\"."],
      question: {
        kind: "mcq",
        id: "resistance.lamp",
        question: "What happens to the lamp's resistance as the current increases?",
        options: [
          { text: "It increases, because the filament gets hotter", correct: true, feedback: "Yes. The graph gets less steep: each extra volt gives less extra current." },
          { text: "It decreases", feedback: "The curve flattens, so V ÷ I gets bigger." },
          { text: "It stays the same", feedback: "That would be a straight line." },
          { text: "It becomes zero", feedback: "It increases." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "resistance.teach",
      prompt: "Teach it: describe how to measure the resistance of a resistor using an ammeter and a voltmeter, and how to calculate it.",
      modelAnswer:
        "Set up a circuit with a power supply, the resistor, an ammeter and a variable resistor in series, and connect a voltmeter in parallel across the resistor. Switch on and record the current from the ammeter and the p.d. from the voltmeter. Change the variable resistor to take several sets of readings. For each, calculate R = V ÷ I, and take the average; or plot V against I and find the gradient.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "resistance.exam-wire",
          question: "Which wire has the greatest resistance? (All are made of the same metal.)",
          options: [
            { text: "Long and thin", correct: true, feedback: "Yes." },
            { text: "Short and thin", feedback: "Longer means more resistance." },
            { text: "Long and thick", feedback: "Thicker means less resistance." },
            { text: "Short and thick", feedback: "That has the least resistance." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "resistance.exam-calc",
          question: "The current in a resistor is 0.25 A when the p.d. across it is 3.0 V. Calculate its resistance. [2]",
          modelAnswer: "R = V ÷ I = 3.0 ÷ 0.25.\nR = 12 Ω.",
        },
        {
          format: "structured",
          kind: "written",
          id: "resistance.exam-diode",
          question: "**Extended:** describe the current–voltage graph of a diode. [2]",
          modelAnswer: "In the reverse direction the current is (almost) zero.\nIn the forward direction the current rises steeply once the p.d. exceeds a small value (about 0.6 V).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Resistance", meaning: "The p.d. across a component divided by the current through it (R = V ÷ I), in ohms (Ω)." }],
      formulas: [{ tex: "R = \\frac{V}{I}", note: "Resistance = p.d. ÷ current.", units: "Ω = V/A" }],
      points: [
        "Measure R: ammeter in series, voltmeter in parallel, several readings, R = V ÷ I.",
        "Longer wire → more R; thicker wire → less R. Extended: R ∝ length, R ∝ 1/area.",
        "Extended I–V: resistor straight line through origin; lamp curve (R rises as it heats); diode conducts one way only.",
      ],
      mistakes: ["Convert mA to A before using R = V ÷ I.", "A curved I–V graph means the resistance is changing."],
      examTips: ["Sketch I–V graphs through the origin and show both positive and negative V."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "resistance.p-r-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In which unit is resistance measured?",
      "options": [
        {
          "text": "Volt (V)",
          "feedback": "That's p.d."
        },
        {
          "text": "Ohm (Ω)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ampere (A)",
          "feedback": "That's current."
        },
        {
          "text": "Joule (J)",
          "feedback": "That's energy."
        }
      ]
    },
    {
      "id": "resistance.p-r-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A p.d. of 12 V gives a current of 3.0 A through a resistor. What is its resistance?",
      "options": [
        {
          "text": "0.25 Ω",
          "feedback": "R = V ÷ I, not I ÷ V."
        },
        {
          "text": "36 Ω",
          "feedback": "Divide, don't multiply."
        },
        {
          "text": "4.0 Ω",
          "correct": true,
          "feedback": "Yes. R = V ÷ I."
        },
        {
          "text": "15 Ω",
          "feedback": "Divide V by I."
        }
      ]
    },
    {
      "id": "resistance.p-longer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A metal wire is replaced by a longer wire of the same metal and thickness. What happens to the resistance?",
      "options": [
        {
          "text": "It decreases",
          "feedback": "Longer means more resistance."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It stays the same",
          "feedback": "Length affects resistance."
        },
        {
          "text": "It becomes zero",
          "feedback": "It increases."
        }
      ]
    },
    {
      "id": "resistance.p-thicker",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A metal wire is replaced by a thicker wire of the same metal and length. What happens to the resistance?",
      "options": [
        {
          "text": "It decreases",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It increases",
          "feedback": "Thicker means less resistance."
        },
        {
          "text": "It stays the same",
          "feedback": "Thickness affects resistance."
        },
        {
          "text": "It doubles",
          "feedback": "It decreases."
        }
      ]
    },
    {
      "id": "resistance.p-short-wire",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State how the resistance of a metal wire depends on its length and on its thickness.",
      "modelAnswer": "A longer wire has a greater resistance.\nA thicker wire (larger cross-sectional area) has a smaller resistance.",
      "form": "short"
    },
    {
      "id": "resistance.p-calc-r",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A lamp has a p.d. of 6.0 V across it and a current of 0.30 A through it. Calculate its resistance.",
      "modelAnswer": "R = V ÷ I = 6.0 ÷ 0.30.\nR = 20 Ω.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Resistance",
            "value": 20.0,
            "unit": "Ω"
          }
        ],
        "method": [
          {
            "text": "Uses R = V ÷ I: 6.0 ÷ 0.30",
            "eq": "ohm",
            "sub": "6/0.3"
          }
        ]
      }
    },
    {
      "id": "resistance.p-calc-v",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A current of 2.0 A flows through a 6.0 Ω resistor. Calculate the p.d. across it.",
      "modelAnswer": "V = IR = 2.0 × 6.0.\nV = 12 V.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Potential difference",
            "value": 12.0,
            "unit": "V"
          }
        ],
        "method": [
          {
            "text": "Uses V = IR: 2.0 × 6.0",
            "eq": "ohm",
            "sub": "2*6"
          }
        ]
      }
    },
    {
      "id": "resistance.p-prac-r",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name the two meters needed to find the resistance of a resistor and state how each is connected.",
      "modelAnswer": "An ammeter, connected in series with the resistor.\nA voltmeter, connected in parallel (across) the resistor.",
      "form": "practical"
    },
    {
      "id": "resistance.p-d-circuit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows a circuit to measure the resistance of R. What does the voltmeter measure?",
      "options": [
        {
          "text": "The p.d. across the resistor",
          "correct": true,
          "feedback": "Yes. It is connected across R."
        },
        {
          "text": "The resistance of R",
          "feedback": "R is calculated from V and I."
        },
        {
          "text": "The e.m.f. of the cell",
          "feedback": "It's across R, not the cell."
        },
        {
          "text": "The current in the resistor",
          "feedback": "That's the ammeter."
        }
      ],
      "figure": {
        "alt": "A circuit to measure resistance: a cell, an ammeter and a resistor R in series, with a voltmeter connected across the resistor.",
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
                  112.0,
                  45
                ]
              },
              {
                "line": [
                  148.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  112.0,
                  45,
                  118.0,
                  45
                ]
              },
              {
                "line": [
                  142.0,
                  45,
                  148.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    118.0,
                    40
                  ],
                  [
                    142.0,
                    40
                  ],
                  [
                    142.0,
                    50
                  ],
                  [
                    118.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "R",
                "at": [
                  130.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  106.0,
                  45,
                  106.0,
                  13
                ]
              },
              {
                "line": [
                  106.0,
                  13,
                  120.0,
                  13
                ]
              },
              {
                "line": [
                  140.0,
                  13,
                  154.0,
                  13
                ]
              },
              {
                "line": [
                  154.0,
                  13,
                  154.0,
                  45
                ]
              },
              {
                "circle": [
                  130.0,
                  13,
                  10
                ]
              },
              {
                "text": "V",
                "at": [
                  130.0,
                  18
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "V",
                "at": [
                  144.0,
                  1
                ],
                "anchor": "start",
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
                  91.0,
                  155
                ]
              },
              {
                "line": [
                  99.0,
                  155,
                  113.0,
                  155
                ]
              },
              {
                "line": [
                  91.0,
                  141,
                  91.0,
                  169
                ]
              },
              {
                "line": [
                  99.0,
                  148,
                  99.0,
                  162
                ]
              },
              {
                "line": [
                  100.0,
                  148,
                  100.0,
                  162
                ]
              },
              {
                "line": [
                  98.0,
                  148,
                  98.0,
                  162
                ]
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
      "id": "resistance.p-d-sketch-resistor",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe the current–voltage graph for a fixed resistor at constant temperature.",
      "modelAnswer": "A straight line through the origin.\nThe current is proportional to the voltage (constant resistance).",
      "form": "diagram"
    },
    {
      "id": "resistance.p-st-measure",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student measures the resistance of a resistor using the circuit shown. The ammeter reads 0.20 A and the voltmeter reads 3.0 V.",
      "parts": [
        {
          "kind": "written",
          "id": "resistance.p-st-measure-1",
          "question": "Calculate the resistance.",
          "modelAnswer": "R = V ÷ I = 3.0 ÷ 0.20.\nR = 15 Ω.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Resistance",
                "value": 15.0,
                "unit": "Ω"
              }
            ],
            "method": [
              {
                "text": "Uses R = V ÷ I: 3.0 ÷ 0.20",
                "eq": "ohm",
                "sub": "3/0.2"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "resistance.p-st-measure-2",
          "question": "State why the student should take several readings.",
          "modelAnswer": "To check for anomalous results and calculate an average (more reliable result).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "resistance.p-st-measure-3",
          "question": "What should be added to the circuit to change the current?",
          "options": [
            {
              "text": "A fuse",
              "feedback": "A fuse protects; it doesn't control the current."
            },
            {
              "text": "A diode",
              "feedback": "A variable resistor."
            },
            {
              "text": "A second voltmeter",
              "feedback": "That wouldn't change the current."
            },
            {
              "text": "A variable resistor",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "A circuit to measure resistance: a cell, an ammeter and a resistor R in series, with a voltmeter connected across the resistor.",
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
                  112.0,
                  45
                ]
              },
              {
                "line": [
                  148.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  112.0,
                  45,
                  118.0,
                  45
                ]
              },
              {
                "line": [
                  142.0,
                  45,
                  148.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    118.0,
                    40
                  ],
                  [
                    142.0,
                    40
                  ],
                  [
                    142.0,
                    50
                  ],
                  [
                    118.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "R",
                "at": [
                  130.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  106.0,
                  45,
                  106.0,
                  13
                ]
              },
              {
                "line": [
                  106.0,
                  13,
                  120.0,
                  13
                ]
              },
              {
                "line": [
                  140.0,
                  13,
                  154.0,
                  13
                ]
              },
              {
                "line": [
                  154.0,
                  13,
                  154.0,
                  45
                ]
              },
              {
                "circle": [
                  130.0,
                  13,
                  10
                ]
              },
              {
                "text": "V",
                "at": [
                  130.0,
                  18
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "V",
                "at": [
                  144.0,
                  1
                ],
                "anchor": "start",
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
                  91.0,
                  155
                ]
              },
              {
                "line": [
                  99.0,
                  155,
                  113.0,
                  155
                ]
              },
              {
                "line": [
                  91.0,
                  141,
                  91.0,
                  169
                ]
              },
              {
                "line": [
                  99.0,
                  148,
                  99.0,
                  162
                ]
              },
              {
                "line": [
                  100.0,
                  148,
                  100.0,
                  162
                ]
              },
              {
                "line": [
                  98.0,
                  148,
                  98.0,
                  162
                ]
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
      }
    },
    {
      "id": "resistance.p-lamp-iv",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why is the current–voltage graph of a filament lamp curved?",
      "options": [
        {
          "text": "The filament gets hotter, so its resistance increases",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The resistance decreases",
          "feedback": "It increases."
        },
        {
          "text": "The voltmeter is faulty",
          "feedback": "It's the changing temperature."
        },
        {
          "text": "The filament gets cooler",
          "feedback": "It heats up."
        }
      ],
      "extended": true
    },
    {
      "id": "resistance.p-diode-iv",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which describes the current–voltage graph of a diode?",
      "options": [
        {
          "text": "Equal currents in both directions",
          "feedback": "A diode conducts one way."
        },
        {
          "text": "Almost no current in reverse; current rises steeply in the forward direction above a small voltage",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A curve getting less steep",
          "feedback": "That's a lamp."
        },
        {
          "text": "A straight line through the origin",
          "feedback": "That's a resistor."
        }
      ],
      "extended": true
    },
    {
      "id": "resistance.p-double-l",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a wire has a resistance of 4 Ω. What is the resistance of a wire of the same material and thickness but twice as long?",
      "options": [
        {
          "text": "16 Ω",
          "feedback": "R doubles, not quadruples."
        },
        {
          "text": "8 Ω",
          "correct": true,
          "feedback": "Yes. R is proportional to length."
        },
        {
          "text": "2 Ω",
          "feedback": "Longer means more resistance."
        },
        {
          "text": "4 Ω",
          "feedback": "R doubles."
        }
      ],
      "extended": true
    },
    {
      "id": "resistance.p-double-a",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a wire has a resistance of 6 Ω. What is the resistance of a wire of the same material and length but with twice the cross-sectional area?",
      "options": [
        {
          "text": "3 Ω",
          "correct": true,
          "feedback": "Yes. R is inversely proportional to area."
        },
        {
          "text": "1.5 Ω",
          "feedback": "Twice the area halves R."
        },
        {
          "text": "6 Ω",
          "feedback": "R halves."
        },
        {
          "text": "12 Ω",
          "feedback": "Thicker means less resistance."
        }
      ],
      "extended": true
    },
    {
      "id": "resistance.p-ma",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A current of 50 mA flows when 2.0 V is applied to a resistor. What is its resistance?",
      "options": [
        {
          "text": "100 Ω",
          "feedback": "Divide V by I."
        },
        {
          "text": "0.04 Ω",
          "feedback": "Convert 50 mA to 0.050 A."
        },
        {
          "text": "40 Ω",
          "correct": true,
          "feedback": "Yes. R = 2.0 ÷ 0.050."
        },
        {
          "text": "25 Ω",
          "feedback": "2.0 ÷ 0.050 = 40."
        }
      ]
    },
    {
      "id": "resistance.p-def-resistance",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State the equation that defines resistance.",
      "modelAnswer": "Resistance = potential difference ÷ current (R = V ÷ I).",
      "form": "definition"
    },
    {
      "id": "resistance.p-short-lamp",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why the resistance of a filament lamp increases as the current through it increases.",
      "modelAnswer": "A larger current makes the filament hotter.\nThe resistance of the metal filament increases with temperature.",
      "form": "short",
      "extended": true
    },
    {
      "id": "resistance.p-calc-wire",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a 1.0 m length of wire has a resistance of 2.4 Ω. Calculate the resistance of 2.5 m of the same wire.",
      "modelAnswer": "R is proportional to length: R = 2.4 × 2.5.\nR = 6.0 Ω.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Resistance",
            "value": 6.0,
            "unit": "Ω"
          }
        ],
        "method": [
          {
            "text": "Scales R with length: 2.4 × 2.5",
            "sub": "2.4*2.5"
          }
        ]
      }
    },
    {
      "id": "resistance.p-desc-measure",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe an experiment to determine the resistance of a resistor using a voltmeter and an ammeter.",
      "modelAnswer": "Connect the resistor in series with a power supply, an ammeter and a variable resistor.\nConnect a voltmeter in parallel across the resistor.\nRecord the current and the p.d.; change the variable resistor to take several pairs of readings.\nCalculate R = V ÷ I for each and find the mean (or plot V against I and find the gradient).",
      "form": "descriptive"
    },
    {
      "id": "resistance.p-x-plot-vi",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "A student measures the p.d. V across a resistor for different currents I. Plot V against I, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.1,
          1.4
        ],
        [
          0.2,
          2.9
        ],
        [
          0.3,
          4.6
        ],
        [
          0.4,
          6.0
        ],
        [
          0.5,
          7.4
        ],
        [
          0.6,
          9.1
        ]
      ],
      "x": {
        "label": "current / A",
        "max": 0.6,
        "step": 0.1
      },
      "y": {
        "label": "p.d. / V",
        "max": 10,
        "step": 2
      },
      "gradientMeaning": "the resistance of the resistor (Ω)",
      "explanation": "V = IR, so the gradient, about 15.3 Ω, is the resistance. The line passes through the origin, so R is constant.",
      "form": "practical",
      "table": [
        [
          "0.1",
          "1.4"
        ],
        [
          "0.2",
          "2.9"
        ],
        [
          "0.3",
          "4.6"
        ],
        [
          "0.4",
          "6.0"
        ],
        [
          "0.5",
          "7.4"
        ],
        [
          "0.6",
          "9.1"
        ]
      ],
      "gradientUnit": "Ω"
    },
    {
      "id": "resistance.p-x-heat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When measuring the resistance of a wire, why should the current be switched off between readings?",
      "options": [
        {
          "text": "Because ammeters need to cool",
          "feedback": "The wire's temperature matters."
        },
        {
          "text": "To save the meters",
          "feedback": "It keeps the wire's temperature steady."
        },
        {
          "text": "So the voltmeter resets",
          "feedback": "It's about the wire heating."
        },
        {
          "text": "So the wire doesn't heat up, which would change its resistance",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "resistance.p-x-variable",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is a variable resistor included when measuring the resistance of a component?",
      "options": [
        {
          "text": "To measure the resistance directly",
          "feedback": "R is calculated from V and I."
        },
        {
          "text": "To protect the voltmeter",
          "feedback": "It changes the current."
        },
        {
          "text": "To change the current and get several sets of readings",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To make the current constant",
          "feedback": "It lets you vary it."
        }
      ],
      "form": "practical"
    },
    {
      "id": "resistance.p-prac-wire-length",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** plan an experiment to show how the resistance of a wire depends on its length.",
      "modelAnswer": "Attach a long wire to a metre rule and connect a fixed length (e.g. 20 cm) into a circuit with an ammeter, with a voltmeter across that length.\nMeasure V and I and calculate R = V ÷ I.\nRepeat for different lengths (keep the current small to stop heating); plot R against length: a straight line through the origin.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "resistance.p-d-ivs",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** the diagram shows three current–voltage graphs. Which is for a filament lamp?",
      "options": [
        {
          "text": "(a)",
          "feedback": "That's a fixed resistor."
        },
        {
          "text": "(c)",
          "feedback": "That's a diode."
        },
        {
          "text": "None of them",
          "feedback": "(b) is the lamp."
        },
        {
          "text": "(b)",
          "correct": true,
          "feedback": "Yes. A curve that gets less steep in both directions."
        }
      ],
      "figure": {
        "alt": "Three current–voltage graphs. (a) A straight line through the origin. (b) A curve through the origin that gets less steep as the voltage increases, in both directions. (c) Zero current for all negative voltages and small positive voltages, then a steep rise.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 6,
              "min": -6
            },
            "y": {
              "label": "I",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -6.0,
                    -1.0
                  ],
                  [
                    -5.8,
                    -0.967
                  ],
                  [
                    -5.6,
                    -0.933
                  ],
                  [
                    -5.4,
                    -0.9
                  ],
                  [
                    -5.2,
                    -0.867
                  ],
                  [
                    -5.0,
                    -0.833
                  ],
                  [
                    -4.8,
                    -0.8
                  ],
                  [
                    -4.6,
                    -0.767
                  ],
                  [
                    -4.4,
                    -0.733
                  ],
                  [
                    -4.2,
                    -0.7
                  ],
                  [
                    -4.0,
                    -0.667
                  ],
                  [
                    -3.8,
                    -0.633
                  ],
                  [
                    -3.6,
                    -0.6
                  ],
                  [
                    -3.4,
                    -0.567
                  ],
                  [
                    -3.2,
                    -0.533
                  ],
                  [
                    -3.0,
                    -0.5
                  ],
                  [
                    -2.8,
                    -0.467
                  ],
                  [
                    -2.6,
                    -0.433
                  ],
                  [
                    -2.4,
                    -0.4
                  ],
                  [
                    -2.2,
                    -0.367
                  ],
                  [
                    -2.0,
                    -0.333
                  ],
                  [
                    -1.8,
                    -0.3
                  ],
                  [
                    -1.6,
                    -0.267
                  ],
                  [
                    -1.4,
                    -0.233
                  ],
                  [
                    -1.2,
                    -0.2
                  ],
                  [
                    -1.0,
                    -0.167
                  ],
                  [
                    -0.8,
                    -0.133
                  ],
                  [
                    -0.6,
                    -0.1
                  ],
                  [
                    -0.4,
                    -0.067
                  ],
                  [
                    -0.2,
                    -0.033
                  ],
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.2,
                    0.033
                  ],
                  [
                    0.4,
                    0.067
                  ],
                  [
                    0.6,
                    0.1
                  ],
                  [
                    0.8,
                    0.133
                  ],
                  [
                    1.0,
                    0.167
                  ],
                  [
                    1.2,
                    0.2
                  ],
                  [
                    1.4,
                    0.233
                  ],
                  [
                    1.6,
                    0.267
                  ],
                  [
                    1.8,
                    0.3
                  ],
                  [
                    2.0,
                    0.333
                  ],
                  [
                    2.2,
                    0.367
                  ],
                  [
                    2.4,
                    0.4
                  ],
                  [
                    2.6,
                    0.433
                  ],
                  [
                    2.8,
                    0.467
                  ],
                  [
                    3.0,
                    0.5
                  ],
                  [
                    3.2,
                    0.533
                  ],
                  [
                    3.4,
                    0.567
                  ],
                  [
                    3.6,
                    0.6
                  ],
                  [
                    3.8,
                    0.633
                  ],
                  [
                    4.0,
                    0.667
                  ],
                  [
                    4.2,
                    0.7
                  ],
                  [
                    4.4,
                    0.733
                  ],
                  [
                    4.6,
                    0.767
                  ],
                  [
                    4.8,
                    0.8
                  ],
                  [
                    5.0,
                    0.833
                  ],
                  [
                    5.2,
                    0.867
                  ],
                  [
                    5.4,
                    0.9
                  ],
                  [
                    5.6,
                    0.933
                  ],
                  [
                    5.8,
                    0.967
                  ],
                  [
                    6.0,
                    1.0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 6,
              "min": -6
            },
            "y": {
              "label": "I",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -6.0,
                    -1.0
                  ],
                  [
                    -5.8,
                    -0.982
                  ],
                  [
                    -5.6,
                    -0.963
                  ],
                  [
                    -5.4,
                    -0.944
                  ],
                  [
                    -5.2,
                    -0.924
                  ],
                  [
                    -5.0,
                    -0.905
                  ],
                  [
                    -4.8,
                    -0.885
                  ],
                  [
                    -4.6,
                    -0.864
                  ],
                  [
                    -4.4,
                    -0.843
                  ],
                  [
                    -4.2,
                    -0.822
                  ],
                  [
                    -4.0,
                    -0.8
                  ],
                  [
                    -3.8,
                    -0.778
                  ],
                  [
                    -3.6,
                    -0.755
                  ],
                  [
                    -3.4,
                    -0.732
                  ],
                  [
                    -3.2,
                    -0.708
                  ],
                  [
                    -3.0,
                    -0.683
                  ],
                  [
                    -2.8,
                    -0.658
                  ],
                  [
                    -2.6,
                    -0.631
                  ],
                  [
                    -2.4,
                    -0.604
                  ],
                  [
                    -2.2,
                    -0.576
                  ],
                  [
                    -2.0,
                    -0.546
                  ],
                  [
                    -1.8,
                    -0.516
                  ],
                  [
                    -1.6,
                    -0.483
                  ],
                  [
                    -1.4,
                    -0.449
                  ],
                  [
                    -1.2,
                    -0.413
                  ],
                  [
                    -1.0,
                    -0.373
                  ],
                  [
                    -0.8,
                    -0.33
                  ],
                  [
                    -0.6,
                    -0.282
                  ],
                  [
                    -0.4,
                    -0.226
                  ],
                  [
                    -0.2,
                    -0.154
                  ],
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.2,
                    0.154
                  ],
                  [
                    0.4,
                    0.226
                  ],
                  [
                    0.6,
                    0.282
                  ],
                  [
                    0.8,
                    0.33
                  ],
                  [
                    1.0,
                    0.373
                  ],
                  [
                    1.2,
                    0.413
                  ],
                  [
                    1.4,
                    0.449
                  ],
                  [
                    1.6,
                    0.483
                  ],
                  [
                    1.8,
                    0.516
                  ],
                  [
                    2.0,
                    0.546
                  ],
                  [
                    2.2,
                    0.576
                  ],
                  [
                    2.4,
                    0.604
                  ],
                  [
                    2.6,
                    0.631
                  ],
                  [
                    2.8,
                    0.658
                  ],
                  [
                    3.0,
                    0.683
                  ],
                  [
                    3.2,
                    0.708
                  ],
                  [
                    3.4,
                    0.732
                  ],
                  [
                    3.6,
                    0.755
                  ],
                  [
                    3.8,
                    0.778
                  ],
                  [
                    4.0,
                    0.8
                  ],
                  [
                    4.2,
                    0.822
                  ],
                  [
                    4.4,
                    0.843
                  ],
                  [
                    4.6,
                    0.864
                  ],
                  [
                    4.8,
                    0.885
                  ],
                  [
                    5.0,
                    0.905
                  ],
                  [
                    5.2,
                    0.924
                  ],
                  [
                    5.4,
                    0.944
                  ],
                  [
                    5.6,
                    0.963
                  ],
                  [
                    5.8,
                    0.982
                  ],
                  [
                    6.0,
                    1.0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 6,
              "min": -6
            },
            "y": {
              "label": "I",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -6.0,
                    0
                  ],
                  [
                    -5.8,
                    0
                  ],
                  [
                    -5.6,
                    0
                  ],
                  [
                    -5.4,
                    0
                  ],
                  [
                    -5.2,
                    0
                  ],
                  [
                    -5.0,
                    0
                  ],
                  [
                    -4.8,
                    0
                  ],
                  [
                    -4.6,
                    0
                  ],
                  [
                    -4.4,
                    0
                  ],
                  [
                    -4.2,
                    0
                  ],
                  [
                    -4.0,
                    0
                  ],
                  [
                    -3.8,
                    0
                  ],
                  [
                    -3.6,
                    0
                  ],
                  [
                    -3.4,
                    0
                  ],
                  [
                    -3.2,
                    0
                  ],
                  [
                    -3.0,
                    0
                  ],
                  [
                    -2.8,
                    0
                  ],
                  [
                    -2.6,
                    0
                  ],
                  [
                    -2.4,
                    0
                  ],
                  [
                    -2.2,
                    0
                  ],
                  [
                    -2.0,
                    0
                  ],
                  [
                    -1.8,
                    0
                  ],
                  [
                    -1.6,
                    0
                  ],
                  [
                    -1.4,
                    0
                  ],
                  [
                    -1.2,
                    0
                  ],
                  [
                    -1.0,
                    0
                  ],
                  [
                    -0.8,
                    0
                  ],
                  [
                    -0.6,
                    0
                  ],
                  [
                    -0.4,
                    0
                  ],
                  [
                    -0.2,
                    0
                  ],
                  [
                    0.0,
                    0
                  ],
                  [
                    0.2,
                    0
                  ],
                  [
                    0.4,
                    0
                  ],
                  [
                    0.6,
                    0
                  ],
                  [
                    0.8,
                    0.04
                  ],
                  [
                    1.0,
                    0.14
                  ],
                  [
                    1.2,
                    0.24
                  ],
                  [
                    1.4,
                    0.34
                  ],
                  [
                    1.6,
                    0.44
                  ],
                  [
                    1.8,
                    0.54
                  ],
                  [
                    2.0,
                    0.64
                  ],
                  [
                    2.2,
                    0.74
                  ],
                  [
                    2.4,
                    0.84
                  ],
                  [
                    2.6,
                    0.94
                  ],
                  [
                    2.8,
                    1
                  ],
                  [
                    3.0,
                    1
                  ],
                  [
                    3.2,
                    1
                  ],
                  [
                    3.4,
                    1
                  ],
                  [
                    3.6,
                    1
                  ],
                  [
                    3.8,
                    1
                  ],
                  [
                    4.0,
                    1
                  ],
                  [
                    4.2,
                    1
                  ],
                  [
                    4.4,
                    1
                  ],
                  [
                    4.6,
                    1
                  ],
                  [
                    4.8,
                    1
                  ],
                  [
                    5.0,
                    1
                  ],
                  [
                    5.2,
                    1
                  ],
                  [
                    5.4,
                    1
                  ],
                  [
                    5.6,
                    1
                  ],
                  [
                    5.8,
                    1
                  ],
                  [
                    6.0,
                    1
                  ]
                ],
                "smooth": false
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "resistance.p-d-diode",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the diagram, which graph shows a component that conducts in one direction only?",
      "options": [
        {
          "text": "(b)",
          "feedback": "A lamp conducts both ways."
        },
        {
          "text": "(a)",
          "feedback": "A resistor conducts both ways."
        },
        {
          "text": "(c)",
          "correct": true,
          "feedback": "Yes. A diode."
        },
        {
          "text": "(a) and (b)",
          "feedback": "Only (c)."
        }
      ],
      "figure": {
        "alt": "Three current–voltage graphs. (a) A straight line through the origin. (b) A curve through the origin that gets less steep as the voltage increases, in both directions. (c) Zero current for all negative voltages and small positive voltages, then a steep rise.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 6,
              "min": -6
            },
            "y": {
              "label": "I",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -6.0,
                    -1.0
                  ],
                  [
                    -5.8,
                    -0.967
                  ],
                  [
                    -5.6,
                    -0.933
                  ],
                  [
                    -5.4,
                    -0.9
                  ],
                  [
                    -5.2,
                    -0.867
                  ],
                  [
                    -5.0,
                    -0.833
                  ],
                  [
                    -4.8,
                    -0.8
                  ],
                  [
                    -4.6,
                    -0.767
                  ],
                  [
                    -4.4,
                    -0.733
                  ],
                  [
                    -4.2,
                    -0.7
                  ],
                  [
                    -4.0,
                    -0.667
                  ],
                  [
                    -3.8,
                    -0.633
                  ],
                  [
                    -3.6,
                    -0.6
                  ],
                  [
                    -3.4,
                    -0.567
                  ],
                  [
                    -3.2,
                    -0.533
                  ],
                  [
                    -3.0,
                    -0.5
                  ],
                  [
                    -2.8,
                    -0.467
                  ],
                  [
                    -2.6,
                    -0.433
                  ],
                  [
                    -2.4,
                    -0.4
                  ],
                  [
                    -2.2,
                    -0.367
                  ],
                  [
                    -2.0,
                    -0.333
                  ],
                  [
                    -1.8,
                    -0.3
                  ],
                  [
                    -1.6,
                    -0.267
                  ],
                  [
                    -1.4,
                    -0.233
                  ],
                  [
                    -1.2,
                    -0.2
                  ],
                  [
                    -1.0,
                    -0.167
                  ],
                  [
                    -0.8,
                    -0.133
                  ],
                  [
                    -0.6,
                    -0.1
                  ],
                  [
                    -0.4,
                    -0.067
                  ],
                  [
                    -0.2,
                    -0.033
                  ],
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.2,
                    0.033
                  ],
                  [
                    0.4,
                    0.067
                  ],
                  [
                    0.6,
                    0.1
                  ],
                  [
                    0.8,
                    0.133
                  ],
                  [
                    1.0,
                    0.167
                  ],
                  [
                    1.2,
                    0.2
                  ],
                  [
                    1.4,
                    0.233
                  ],
                  [
                    1.6,
                    0.267
                  ],
                  [
                    1.8,
                    0.3
                  ],
                  [
                    2.0,
                    0.333
                  ],
                  [
                    2.2,
                    0.367
                  ],
                  [
                    2.4,
                    0.4
                  ],
                  [
                    2.6,
                    0.433
                  ],
                  [
                    2.8,
                    0.467
                  ],
                  [
                    3.0,
                    0.5
                  ],
                  [
                    3.2,
                    0.533
                  ],
                  [
                    3.4,
                    0.567
                  ],
                  [
                    3.6,
                    0.6
                  ],
                  [
                    3.8,
                    0.633
                  ],
                  [
                    4.0,
                    0.667
                  ],
                  [
                    4.2,
                    0.7
                  ],
                  [
                    4.4,
                    0.733
                  ],
                  [
                    4.6,
                    0.767
                  ],
                  [
                    4.8,
                    0.8
                  ],
                  [
                    5.0,
                    0.833
                  ],
                  [
                    5.2,
                    0.867
                  ],
                  [
                    5.4,
                    0.9
                  ],
                  [
                    5.6,
                    0.933
                  ],
                  [
                    5.8,
                    0.967
                  ],
                  [
                    6.0,
                    1.0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 6,
              "min": -6
            },
            "y": {
              "label": "I",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -6.0,
                    -1.0
                  ],
                  [
                    -5.8,
                    -0.982
                  ],
                  [
                    -5.6,
                    -0.963
                  ],
                  [
                    -5.4,
                    -0.944
                  ],
                  [
                    -5.2,
                    -0.924
                  ],
                  [
                    -5.0,
                    -0.905
                  ],
                  [
                    -4.8,
                    -0.885
                  ],
                  [
                    -4.6,
                    -0.864
                  ],
                  [
                    -4.4,
                    -0.843
                  ],
                  [
                    -4.2,
                    -0.822
                  ],
                  [
                    -4.0,
                    -0.8
                  ],
                  [
                    -3.8,
                    -0.778
                  ],
                  [
                    -3.6,
                    -0.755
                  ],
                  [
                    -3.4,
                    -0.732
                  ],
                  [
                    -3.2,
                    -0.708
                  ],
                  [
                    -3.0,
                    -0.683
                  ],
                  [
                    -2.8,
                    -0.658
                  ],
                  [
                    -2.6,
                    -0.631
                  ],
                  [
                    -2.4,
                    -0.604
                  ],
                  [
                    -2.2,
                    -0.576
                  ],
                  [
                    -2.0,
                    -0.546
                  ],
                  [
                    -1.8,
                    -0.516
                  ],
                  [
                    -1.6,
                    -0.483
                  ],
                  [
                    -1.4,
                    -0.449
                  ],
                  [
                    -1.2,
                    -0.413
                  ],
                  [
                    -1.0,
                    -0.373
                  ],
                  [
                    -0.8,
                    -0.33
                  ],
                  [
                    -0.6,
                    -0.282
                  ],
                  [
                    -0.4,
                    -0.226
                  ],
                  [
                    -0.2,
                    -0.154
                  ],
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.2,
                    0.154
                  ],
                  [
                    0.4,
                    0.226
                  ],
                  [
                    0.6,
                    0.282
                  ],
                  [
                    0.8,
                    0.33
                  ],
                  [
                    1.0,
                    0.373
                  ],
                  [
                    1.2,
                    0.413
                  ],
                  [
                    1.4,
                    0.449
                  ],
                  [
                    1.6,
                    0.483
                  ],
                  [
                    1.8,
                    0.516
                  ],
                  [
                    2.0,
                    0.546
                  ],
                  [
                    2.2,
                    0.576
                  ],
                  [
                    2.4,
                    0.604
                  ],
                  [
                    2.6,
                    0.631
                  ],
                  [
                    2.8,
                    0.658
                  ],
                  [
                    3.0,
                    0.683
                  ],
                  [
                    3.2,
                    0.708
                  ],
                  [
                    3.4,
                    0.732
                  ],
                  [
                    3.6,
                    0.755
                  ],
                  [
                    3.8,
                    0.778
                  ],
                  [
                    4.0,
                    0.8
                  ],
                  [
                    4.2,
                    0.822
                  ],
                  [
                    4.4,
                    0.843
                  ],
                  [
                    4.6,
                    0.864
                  ],
                  [
                    4.8,
                    0.885
                  ],
                  [
                    5.0,
                    0.905
                  ],
                  [
                    5.2,
                    0.924
                  ],
                  [
                    5.4,
                    0.944
                  ],
                  [
                    5.6,
                    0.963
                  ],
                  [
                    5.8,
                    0.982
                  ],
                  [
                    6.0,
                    1.0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 6,
              "min": -6
            },
            "y": {
              "label": "I",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -6.0,
                    0
                  ],
                  [
                    -5.8,
                    0
                  ],
                  [
                    -5.6,
                    0
                  ],
                  [
                    -5.4,
                    0
                  ],
                  [
                    -5.2,
                    0
                  ],
                  [
                    -5.0,
                    0
                  ],
                  [
                    -4.8,
                    0
                  ],
                  [
                    -4.6,
                    0
                  ],
                  [
                    -4.4,
                    0
                  ],
                  [
                    -4.2,
                    0
                  ],
                  [
                    -4.0,
                    0
                  ],
                  [
                    -3.8,
                    0
                  ],
                  [
                    -3.6,
                    0
                  ],
                  [
                    -3.4,
                    0
                  ],
                  [
                    -3.2,
                    0
                  ],
                  [
                    -3.0,
                    0
                  ],
                  [
                    -2.8,
                    0
                  ],
                  [
                    -2.6,
                    0
                  ],
                  [
                    -2.4,
                    0
                  ],
                  [
                    -2.2,
                    0
                  ],
                  [
                    -2.0,
                    0
                  ],
                  [
                    -1.8,
                    0
                  ],
                  [
                    -1.6,
                    0
                  ],
                  [
                    -1.4,
                    0
                  ],
                  [
                    -1.2,
                    0
                  ],
                  [
                    -1.0,
                    0
                  ],
                  [
                    -0.8,
                    0
                  ],
                  [
                    -0.6,
                    0
                  ],
                  [
                    -0.4,
                    0
                  ],
                  [
                    -0.2,
                    0
                  ],
                  [
                    0.0,
                    0
                  ],
                  [
                    0.2,
                    0
                  ],
                  [
                    0.4,
                    0
                  ],
                  [
                    0.6,
                    0
                  ],
                  [
                    0.8,
                    0.04
                  ],
                  [
                    1.0,
                    0.14
                  ],
                  [
                    1.2,
                    0.24
                  ],
                  [
                    1.4,
                    0.34
                  ],
                  [
                    1.6,
                    0.44
                  ],
                  [
                    1.8,
                    0.54
                  ],
                  [
                    2.0,
                    0.64
                  ],
                  [
                    2.2,
                    0.74
                  ],
                  [
                    2.4,
                    0.84
                  ],
                  [
                    2.6,
                    0.94
                  ],
                  [
                    2.8,
                    1
                  ],
                  [
                    3.0,
                    1
                  ],
                  [
                    3.2,
                    1
                  ],
                  [
                    3.4,
                    1
                  ],
                  [
                    3.6,
                    1
                  ],
                  [
                    3.8,
                    1
                  ],
                  [
                    4.0,
                    1
                  ],
                  [
                    4.2,
                    1
                  ],
                  [
                    4.4,
                    1
                  ],
                  [
                    4.6,
                    1
                  ],
                  [
                    4.8,
                    1
                  ],
                  [
                    5.0,
                    1
                  ],
                  [
                    5.2,
                    1
                  ],
                  [
                    5.4,
                    1
                  ],
                  [
                    5.6,
                    1
                  ],
                  [
                    5.8,
                    1
                  ],
                  [
                    6.0,
                    1
                  ]
                ],
                "smooth": false
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "resistance.p-d-sketch-r",
      "kind": "sketch",
      "marks": 3,
      "level": "average",
      "question": "Sketch the current–voltage graph (I against V, positive values only) for a fixed resistor at constant temperature.",
      "x": {
        "label": "V / V",
        "max": 6,
        "ticks": [
          0,
          2,
          4,
          6
        ]
      },
      "y": {
        "label": "I / A",
        "max": 0.6,
        "ticks": [
          0,
          0.2,
          0.4,
          0.6
        ]
      },
      "segments": [
        {
          "from": 0.3,
          "to": 5.7,
          "shape": "rise",
          "label": "A straight line rising steadily"
        }
      ],
      "model": [
        [
          0,
          0
        ],
        [
          6,
          0.6
        ]
      ],
      "explanation": "A straight line through the origin: the current is proportional to the p.d.",
      "form": "diagram",
      "through": [
        {
          "x": 0,
          "y": 0,
          "tolX": 0.6,
          "tolY": 0.06,
          "label": "Starts at the origin"
        }
      ]
    },
    {
      "id": "resistance.p-st-wires",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** a student investigates the resistance of nichrome wires. A 50 cm wire with a cross-sectional area of 0.20 mm² has a resistance of 2.8 Ω.",
      "parts": [
        {
          "kind": "written",
          "id": "resistance.p-st-wires-1",
          "question": "State the resistance of a 100 cm wire with the same area.",
          "modelAnswer": "5.6 Ω.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "resistance.p-st-wires-2",
          "question": "Calculate the resistance of a 50 cm wire with an area of 0.40 mm².",
          "modelAnswer": "R is inversely proportional to area, so doubling the area halves R.\nR = 1.4 Ω.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Resistance",
                "value": 1.4,
                "unit": "Ω"
              }
            ],
            "method": [
              {
                "text": "Halves 2.8 Ω because the area is doubled",
                "sub": "2.8/2"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "resistance.p-st-wires-3",
          "question": "State one variable the student must keep constant, apart from the material.",
          "modelAnswer": "The temperature of the wire (keep the current small).",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "resistance.p-both-change",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a wire is stretched to twice its length, which halves its cross-sectional area. Its original resistance was 5 Ω. What is its new resistance?",
      "options": [
        {
          "text": "10 Ω",
          "feedback": "The area change also doubles R."
        },
        {
          "text": "5 Ω",
          "feedback": "Both changes increase R."
        },
        {
          "text": "20 Ω",
          "correct": true,
          "feedback": "Yes. Double the length × 2; half the area × 2."
        },
        {
          "text": "2.5 Ω",
          "feedback": "Both changes increase R."
        }
      ],
      "extended": true
    },
    {
      "id": "resistance.p-lamp-r-values",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** at 2.0 V a filament lamp takes 0.20 A; at 6.0 V it takes 0.30 A. How does its resistance change?",
      "options": [
        {
          "text": "It rises from 10 Ω to 20 Ω",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It stays at 10 Ω",
          "feedback": "Work out V ÷ I at each point."
        },
        {
          "text": "It rises from 0.1 Ω to 0.05 Ω",
          "feedback": "Use V ÷ I, not I ÷ V."
        },
        {
          "text": "It falls from 20 Ω to 10 Ω",
          "feedback": "It rises as the lamp heats."
        }
      ],
      "extended": true
    },
    {
      "id": "resistance.p-diode-reverse",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** what is the resistance of a diode when it is reverse-biased?",
      "options": [
        {
          "text": "Zero",
          "feedback": "Almost no current flows in reverse."
        },
        {
          "text": "The same as forward",
          "feedback": "It's very different."
        },
        {
          "text": "Very low",
          "feedback": "That's forward-biased."
        },
        {
          "text": "Very high",
          "correct": true,
          "feedback": "Yes. Almost no current flows."
        }
      ],
      "extended": true
    },
    {
      "id": "resistance.p-gradient-iv",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "On a graph of current I (y-axis) against p.d. V (x-axis) for a resistor, what does the gradient represent?",
      "options": [
        {
          "text": "Power",
          "feedback": "Power is I × V."
        },
        {
          "text": "R",
          "feedback": "That's for V against I."
        },
        {
          "text": "Charge",
          "feedback": "The gradient is I ÷ V."
        },
        {
          "text": "1 ÷ R",
          "correct": true,
          "feedback": "Yes. I = V ÷ R, so a steeper line means a smaller resistance."
        }
      ]
    },
    {
      "id": "resistance.p-def-ohm",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a resistance of 1 Ω.",
      "modelAnswer": "A resistance through which a current of 1 A flows when the p.d. across it is 1 V.",
      "form": "definition"
    },
    {
      "id": "resistance.p-short-diode",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain how the current–voltage graph of a diode shows that it conducts in one direction only.",
      "modelAnswer": "For negative (reverse) voltages the current is zero: very high resistance.\nFor forward voltages above about 0.6 V a large current flows: low resistance.",
      "form": "short",
      "extended": true
    },
    {
      "id": "resistance.p-calc-r-wire",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a 2.0 m wire with a cross-sectional area of 0.50 mm² has a resistance of 3.6 Ω. Calculate the resistance of 5.0 m of wire of the same material with an area of 1.5 mm².",
      "modelAnswer": "Length × 2.5 → R × 2.5 = 9.0 Ω.\nArea × 3 → R ÷ 3.\nR = 3.0 Ω.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Resistance",
            "value": 3.0,
            "unit": "Ω"
          }
        ],
        "method": [
          {
            "text": "Length × 2.5 gives 9.0 Ω",
            "sub": "3.6*2.5",
            "value": 9.0
          },
          {
            "text": "Area × 3 divides R by 3",
            "sub": "9/3"
          }
        ]
      }
    },
    {
      "id": "resistance.p-desc-iv-three",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** describe and explain the current–voltage graphs of a fixed resistor and a filament lamp.",
      "modelAnswer": "Resistor: a straight line through the origin.\nCurrent is proportional to voltage, so its resistance is constant (at constant temperature).\nLamp: a curve through the origin that gets less steep at higher voltages (in both directions).\nAs the current increases the filament gets hotter and its resistance increases.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "resistance.p-x-plot-r-l",
      "kind": "plot",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** a student measures the resistance R of different lengths L of the same wire. Choose suitable scales, plot R against L, draw the line of best fit and find its gradient.",
      "points": [
        [
          0.2,
          0.9
        ],
        [
          0.4,
          1.7
        ],
        [
          0.6,
          2.6
        ],
        [
          0.8,
          3.3
        ],
        [
          1.0,
          4.3
        ],
        [
          1.2,
          5.1
        ]
      ],
      "x": {
        "label": "length / m",
        "max": 1.2,
        "step": 0.2
      },
      "y": {
        "label": "resistance / Ω",
        "max": 6,
        "step": 1
      },
      "gradientMeaning": "the resistance per metre of the wire (Ω/m)",
      "explanation": "The line passes through the origin, so R is proportional to L. The gradient, about 4.21 Ω/m, is the resistance of each metre of wire.",
      "form": "practical",
      "scaleChoices": {
        "x": [
          0.1,
          0.2,
          0.5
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
          "0.2",
          "0.9"
        ],
        [
          "0.4",
          "1.7"
        ],
        [
          "0.6",
          "2.6"
        ],
        [
          "0.8",
          "3.3"
        ],
        [
          "1.0",
          "4.3"
        ],
        [
          "1.2",
          "5.1"
        ]
      ],
      "gradientUnit": "Ω/m",
      "extended": true
    },
    {
      "id": "resistance.p-x-r-sig",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "A voltmeter reads 4.65 V and an ammeter reads 0.38 A across and through a resistor. Calculate the resistance to 2 significant figures.",
      "answer": 12,
      "tolerance": 0.3,
      "explanation": "R = 4.65 ÷ 0.38 = 12.2 Ω, which is 12 Ω to 2 significant figures.",
      "form": "practical",
      "unit": "Ω",
      "units": [
        "ohm",
        "ohms"
      ],
      "sigFigs": [
        2,
        2
      ]
    },
    {
      "id": "resistance.p-prac-lamp",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** plan an experiment to obtain the current–voltage graph of a filament lamp for both positive and negative voltages.",
      "modelAnswer": "Connect the lamp in series with an ammeter and a variable resistor (or variable power supply), with a voltmeter across the lamp.\nIncrease the p.d. in steps, recording V and I at each step.\nReverse the connections to the supply and repeat for negative values.\nPlot I against V; the curve gets less steep at higher voltages.",
      "form": "practical",
      "extended": true
    },
    {
      "id": "resistance.p-x-zero",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An ammeter reads 0.02 A when no current flows. What should the student do with all her readings?",
      "options": [
        {
          "text": "Ignore it",
          "feedback": "It's a systematic error to correct."
        },
        {
          "text": "Add 0.02 A to each",
          "feedback": "The meter reads too high, so subtract."
        },
        {
          "text": "Double them",
          "feedback": "Subtract the zero error."
        },
        {
          "text": "Subtract 0.02 A from each one: it is a zero error",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "form": "practical"
    },
    {
      "id": "resistance.p-d-iv-lamp-r",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the graph shows the I–V curve of a filament lamp. What happens to the resistance as V increases?",
      "options": [
        {
          "text": "It decreases",
          "feedback": "Flatter curve, larger V ÷ I."
        },
        {
          "text": "It becomes zero",
          "feedback": "It increases."
        },
        {
          "text": "It increases",
          "correct": true,
          "feedback": "Yes. The curve flattens, so V ÷ I increases."
        },
        {
          "text": "It stays the same",
          "feedback": "That would be a straight line."
        }
      ],
      "figure": {
        "alt": "The current–voltage graph of a filament lamp: a curve through the origin that gets less steep at higher voltages in both directions.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 6,
              "min": -6
            },
            "y": {
              "label": "I",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -6.0,
                    -1.0
                  ],
                  [
                    -5.8,
                    -0.982
                  ],
                  [
                    -5.6,
                    -0.963
                  ],
                  [
                    -5.4,
                    -0.944
                  ],
                  [
                    -5.2,
                    -0.924
                  ],
                  [
                    -5.0,
                    -0.905
                  ],
                  [
                    -4.8,
                    -0.885
                  ],
                  [
                    -4.6,
                    -0.864
                  ],
                  [
                    -4.4,
                    -0.843
                  ],
                  [
                    -4.2,
                    -0.822
                  ],
                  [
                    -4.0,
                    -0.8
                  ],
                  [
                    -3.8,
                    -0.778
                  ],
                  [
                    -3.6,
                    -0.755
                  ],
                  [
                    -3.4,
                    -0.732
                  ],
                  [
                    -3.2,
                    -0.708
                  ],
                  [
                    -3.0,
                    -0.683
                  ],
                  [
                    -2.8,
                    -0.658
                  ],
                  [
                    -2.6,
                    -0.631
                  ],
                  [
                    -2.4,
                    -0.604
                  ],
                  [
                    -2.2,
                    -0.576
                  ],
                  [
                    -2.0,
                    -0.546
                  ],
                  [
                    -1.8,
                    -0.516
                  ],
                  [
                    -1.6,
                    -0.483
                  ],
                  [
                    -1.4,
                    -0.449
                  ],
                  [
                    -1.2,
                    -0.413
                  ],
                  [
                    -1.0,
                    -0.373
                  ],
                  [
                    -0.8,
                    -0.33
                  ],
                  [
                    -0.6,
                    -0.282
                  ],
                  [
                    -0.4,
                    -0.226
                  ],
                  [
                    -0.2,
                    -0.154
                  ],
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.2,
                    0.154
                  ],
                  [
                    0.4,
                    0.226
                  ],
                  [
                    0.6,
                    0.282
                  ],
                  [
                    0.8,
                    0.33
                  ],
                  [
                    1.0,
                    0.373
                  ],
                  [
                    1.2,
                    0.413
                  ],
                  [
                    1.4,
                    0.449
                  ],
                  [
                    1.6,
                    0.483
                  ],
                  [
                    1.8,
                    0.516
                  ],
                  [
                    2.0,
                    0.546
                  ],
                  [
                    2.2,
                    0.576
                  ],
                  [
                    2.4,
                    0.604
                  ],
                  [
                    2.6,
                    0.631
                  ],
                  [
                    2.8,
                    0.658
                  ],
                  [
                    3.0,
                    0.683
                  ],
                  [
                    3.2,
                    0.708
                  ],
                  [
                    3.4,
                    0.732
                  ],
                  [
                    3.6,
                    0.755
                  ],
                  [
                    3.8,
                    0.778
                  ],
                  [
                    4.0,
                    0.8
                  ],
                  [
                    4.2,
                    0.822
                  ],
                  [
                    4.4,
                    0.843
                  ],
                  [
                    4.6,
                    0.864
                  ],
                  [
                    4.8,
                    0.885
                  ],
                  [
                    5.0,
                    0.905
                  ],
                  [
                    5.2,
                    0.924
                  ],
                  [
                    5.4,
                    0.944
                  ],
                  [
                    5.6,
                    0.963
                  ],
                  [
                    5.8,
                    0.982
                  ],
                  [
                    6.0,
                    1.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "resistance.p-d-sketch-diode",
      "kind": "sketch",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** sketch the current–voltage graph of a diode for p.d.s from −2 V to +2 V.",
      "x": {
        "label": "V / V",
        "max": 2,
        "ticks": [
          -2,
          -1,
          0,
          1,
          2
        ],
        "min": -2
      },
      "y": {
        "label": "I / A",
        "max": 0.5,
        "ticks": [
          0,
          0.25,
          0.5
        ]
      },
      "segments": [
        {
          "from": -1.9,
          "to": 0.4,
          "shape": "flat",
          "label": "Zero current in reverse and below about 0.6 V"
        },
        {
          "from": 0.9,
          "to": 1.9,
          "shape": "rise",
          "label": "Current rises steeply above about 0.6 V"
        }
      ],
      "model": [
        [
          -2,
          0
        ],
        [
          0.6,
          0
        ],
        [
          1.2,
          0.2
        ],
        [
          2,
          0.5
        ]
      ],
      "explanation": "Zero current in reverse (very high resistance); current flows forwards once V exceeds about 0.6 V, rising steeply.",
      "form": "diagram",
      "extended": true
    },
    {
      "id": "resistance.p-d-ivs-gradient",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** which graph in the diagram shows a component whose resistance stays constant?",
      "options": [
        {
          "text": "(a)",
          "correct": true,
          "feedback": "Yes. Straight line through the origin."
        },
        {
          "text": "(c)",
          "feedback": "The diode's resistance changes."
        },
        {
          "text": "All of them",
          "feedback": "Only (a)."
        },
        {
          "text": "(b)",
          "feedback": "The lamp's resistance changes."
        }
      ],
      "figure": {
        "alt": "Three current–voltage graphs. (a) A straight line through the origin. (b) A curve through the origin that gets less steep as the voltage increases, in both directions. (c) Zero current for all negative voltages and small positive voltages, then a steep rise.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 6,
              "min": -6
            },
            "y": {
              "label": "I",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -6.0,
                    -1.0
                  ],
                  [
                    -5.8,
                    -0.967
                  ],
                  [
                    -5.6,
                    -0.933
                  ],
                  [
                    -5.4,
                    -0.9
                  ],
                  [
                    -5.2,
                    -0.867
                  ],
                  [
                    -5.0,
                    -0.833
                  ],
                  [
                    -4.8,
                    -0.8
                  ],
                  [
                    -4.6,
                    -0.767
                  ],
                  [
                    -4.4,
                    -0.733
                  ],
                  [
                    -4.2,
                    -0.7
                  ],
                  [
                    -4.0,
                    -0.667
                  ],
                  [
                    -3.8,
                    -0.633
                  ],
                  [
                    -3.6,
                    -0.6
                  ],
                  [
                    -3.4,
                    -0.567
                  ],
                  [
                    -3.2,
                    -0.533
                  ],
                  [
                    -3.0,
                    -0.5
                  ],
                  [
                    -2.8,
                    -0.467
                  ],
                  [
                    -2.6,
                    -0.433
                  ],
                  [
                    -2.4,
                    -0.4
                  ],
                  [
                    -2.2,
                    -0.367
                  ],
                  [
                    -2.0,
                    -0.333
                  ],
                  [
                    -1.8,
                    -0.3
                  ],
                  [
                    -1.6,
                    -0.267
                  ],
                  [
                    -1.4,
                    -0.233
                  ],
                  [
                    -1.2,
                    -0.2
                  ],
                  [
                    -1.0,
                    -0.167
                  ],
                  [
                    -0.8,
                    -0.133
                  ],
                  [
                    -0.6,
                    -0.1
                  ],
                  [
                    -0.4,
                    -0.067
                  ],
                  [
                    -0.2,
                    -0.033
                  ],
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.2,
                    0.033
                  ],
                  [
                    0.4,
                    0.067
                  ],
                  [
                    0.6,
                    0.1
                  ],
                  [
                    0.8,
                    0.133
                  ],
                  [
                    1.0,
                    0.167
                  ],
                  [
                    1.2,
                    0.2
                  ],
                  [
                    1.4,
                    0.233
                  ],
                  [
                    1.6,
                    0.267
                  ],
                  [
                    1.8,
                    0.3
                  ],
                  [
                    2.0,
                    0.333
                  ],
                  [
                    2.2,
                    0.367
                  ],
                  [
                    2.4,
                    0.4
                  ],
                  [
                    2.6,
                    0.433
                  ],
                  [
                    2.8,
                    0.467
                  ],
                  [
                    3.0,
                    0.5
                  ],
                  [
                    3.2,
                    0.533
                  ],
                  [
                    3.4,
                    0.567
                  ],
                  [
                    3.6,
                    0.6
                  ],
                  [
                    3.8,
                    0.633
                  ],
                  [
                    4.0,
                    0.667
                  ],
                  [
                    4.2,
                    0.7
                  ],
                  [
                    4.4,
                    0.733
                  ],
                  [
                    4.6,
                    0.767
                  ],
                  [
                    4.8,
                    0.8
                  ],
                  [
                    5.0,
                    0.833
                  ],
                  [
                    5.2,
                    0.867
                  ],
                  [
                    5.4,
                    0.9
                  ],
                  [
                    5.6,
                    0.933
                  ],
                  [
                    5.8,
                    0.967
                  ],
                  [
                    6.0,
                    1.0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 6,
              "min": -6
            },
            "y": {
              "label": "I",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -6.0,
                    -1.0
                  ],
                  [
                    -5.8,
                    -0.982
                  ],
                  [
                    -5.6,
                    -0.963
                  ],
                  [
                    -5.4,
                    -0.944
                  ],
                  [
                    -5.2,
                    -0.924
                  ],
                  [
                    -5.0,
                    -0.905
                  ],
                  [
                    -4.8,
                    -0.885
                  ],
                  [
                    -4.6,
                    -0.864
                  ],
                  [
                    -4.4,
                    -0.843
                  ],
                  [
                    -4.2,
                    -0.822
                  ],
                  [
                    -4.0,
                    -0.8
                  ],
                  [
                    -3.8,
                    -0.778
                  ],
                  [
                    -3.6,
                    -0.755
                  ],
                  [
                    -3.4,
                    -0.732
                  ],
                  [
                    -3.2,
                    -0.708
                  ],
                  [
                    -3.0,
                    -0.683
                  ],
                  [
                    -2.8,
                    -0.658
                  ],
                  [
                    -2.6,
                    -0.631
                  ],
                  [
                    -2.4,
                    -0.604
                  ],
                  [
                    -2.2,
                    -0.576
                  ],
                  [
                    -2.0,
                    -0.546
                  ],
                  [
                    -1.8,
                    -0.516
                  ],
                  [
                    -1.6,
                    -0.483
                  ],
                  [
                    -1.4,
                    -0.449
                  ],
                  [
                    -1.2,
                    -0.413
                  ],
                  [
                    -1.0,
                    -0.373
                  ],
                  [
                    -0.8,
                    -0.33
                  ],
                  [
                    -0.6,
                    -0.282
                  ],
                  [
                    -0.4,
                    -0.226
                  ],
                  [
                    -0.2,
                    -0.154
                  ],
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.2,
                    0.154
                  ],
                  [
                    0.4,
                    0.226
                  ],
                  [
                    0.6,
                    0.282
                  ],
                  [
                    0.8,
                    0.33
                  ],
                  [
                    1.0,
                    0.373
                  ],
                  [
                    1.2,
                    0.413
                  ],
                  [
                    1.4,
                    0.449
                  ],
                  [
                    1.6,
                    0.483
                  ],
                  [
                    1.8,
                    0.516
                  ],
                  [
                    2.0,
                    0.546
                  ],
                  [
                    2.2,
                    0.576
                  ],
                  [
                    2.4,
                    0.604
                  ],
                  [
                    2.6,
                    0.631
                  ],
                  [
                    2.8,
                    0.658
                  ],
                  [
                    3.0,
                    0.683
                  ],
                  [
                    3.2,
                    0.708
                  ],
                  [
                    3.4,
                    0.732
                  ],
                  [
                    3.6,
                    0.755
                  ],
                  [
                    3.8,
                    0.778
                  ],
                  [
                    4.0,
                    0.8
                  ],
                  [
                    4.2,
                    0.822
                  ],
                  [
                    4.4,
                    0.843
                  ],
                  [
                    4.6,
                    0.864
                  ],
                  [
                    4.8,
                    0.885
                  ],
                  [
                    5.0,
                    0.905
                  ],
                  [
                    5.2,
                    0.924
                  ],
                  [
                    5.4,
                    0.944
                  ],
                  [
                    5.6,
                    0.963
                  ],
                  [
                    5.8,
                    0.982
                  ],
                  [
                    6.0,
                    1.0
                  ]
                ],
                "smooth": true
              }
            ]
          },
          {
            "type": "graph",
            "x": {
              "label": "V",
              "max": 6,
              "min": -6
            },
            "y": {
              "label": "I",
              "max": 1.2,
              "min": -1.2
            },
            "lines": [
              {
                "points": [
                  [
                    -6.0,
                    0
                  ],
                  [
                    -5.8,
                    0
                  ],
                  [
                    -5.6,
                    0
                  ],
                  [
                    -5.4,
                    0
                  ],
                  [
                    -5.2,
                    0
                  ],
                  [
                    -5.0,
                    0
                  ],
                  [
                    -4.8,
                    0
                  ],
                  [
                    -4.6,
                    0
                  ],
                  [
                    -4.4,
                    0
                  ],
                  [
                    -4.2,
                    0
                  ],
                  [
                    -4.0,
                    0
                  ],
                  [
                    -3.8,
                    0
                  ],
                  [
                    -3.6,
                    0
                  ],
                  [
                    -3.4,
                    0
                  ],
                  [
                    -3.2,
                    0
                  ],
                  [
                    -3.0,
                    0
                  ],
                  [
                    -2.8,
                    0
                  ],
                  [
                    -2.6,
                    0
                  ],
                  [
                    -2.4,
                    0
                  ],
                  [
                    -2.2,
                    0
                  ],
                  [
                    -2.0,
                    0
                  ],
                  [
                    -1.8,
                    0
                  ],
                  [
                    -1.6,
                    0
                  ],
                  [
                    -1.4,
                    0
                  ],
                  [
                    -1.2,
                    0
                  ],
                  [
                    -1.0,
                    0
                  ],
                  [
                    -0.8,
                    0
                  ],
                  [
                    -0.6,
                    0
                  ],
                  [
                    -0.4,
                    0
                  ],
                  [
                    -0.2,
                    0
                  ],
                  [
                    0.0,
                    0
                  ],
                  [
                    0.2,
                    0
                  ],
                  [
                    0.4,
                    0
                  ],
                  [
                    0.6,
                    0
                  ],
                  [
                    0.8,
                    0.04
                  ],
                  [
                    1.0,
                    0.14
                  ],
                  [
                    1.2,
                    0.24
                  ],
                  [
                    1.4,
                    0.34
                  ],
                  [
                    1.6,
                    0.44
                  ],
                  [
                    1.8,
                    0.54
                  ],
                  [
                    2.0,
                    0.64
                  ],
                  [
                    2.2,
                    0.74
                  ],
                  [
                    2.4,
                    0.84
                  ],
                  [
                    2.6,
                    0.94
                  ],
                  [
                    2.8,
                    1
                  ],
                  [
                    3.0,
                    1
                  ],
                  [
                    3.2,
                    1
                  ],
                  [
                    3.4,
                    1
                  ],
                  [
                    3.6,
                    1
                  ],
                  [
                    3.8,
                    1
                  ],
                  [
                    4.0,
                    1
                  ],
                  [
                    4.2,
                    1
                  ],
                  [
                    4.4,
                    1
                  ],
                  [
                    4.6,
                    1
                  ],
                  [
                    4.8,
                    1
                  ],
                  [
                    5.0,
                    1
                  ],
                  [
                    5.2,
                    1
                  ],
                  [
                    5.4,
                    1
                  ],
                  [
                    5.6,
                    1
                  ],
                  [
                    5.8,
                    1
                  ],
                  [
                    6.0,
                    1
                  ]
                ],
                "smooth": false
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "resistance.p-d-read-r",
      "kind": "numeric",
      "marks": 2,
      "level": "difficult",
      "question": "The circuit shown has a 3.0 V cell. The ammeter reads 0.15 A. Assuming the voltmeter reads the full 3.0 V, calculate the resistance of R.",
      "answer": 20,
      "tolerance": 0.5,
      "explanation": "R = V ÷ I = 3.0 ÷ 0.15 = 20 Ω.",
      "form": "diagram",
      "unit": "Ω",
      "units": [
        "ohm",
        "ohms"
      ],
      "figure": {
        "alt": "A circuit to measure resistance: a cell, an ammeter and a resistor R in series, with a voltmeter connected across the resistor.",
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
                  112.0,
                  45
                ]
              },
              {
                "line": [
                  148.0,
                  45,
                  235,
                  45
                ]
              },
              {
                "line": [
                  112.0,
                  45,
                  118.0,
                  45
                ]
              },
              {
                "line": [
                  142.0,
                  45,
                  148.0,
                  45
                ]
              },
              {
                "poly": [
                  [
                    118.0,
                    40
                  ],
                  [
                    142.0,
                    40
                  ],
                  [
                    142.0,
                    50
                  ],
                  [
                    118.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "R",
                "at": [
                  130.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  106.0,
                  45,
                  106.0,
                  13
                ]
              },
              {
                "line": [
                  106.0,
                  13,
                  120.0,
                  13
                ]
              },
              {
                "line": [
                  140.0,
                  13,
                  154.0,
                  13
                ]
              },
              {
                "line": [
                  154.0,
                  13,
                  154.0,
                  45
                ]
              },
              {
                "circle": [
                  130.0,
                  13,
                  10
                ]
              },
              {
                "text": "V",
                "at": [
                  130.0,
                  18
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "V",
                "at": [
                  144.0,
                  1
                ],
                "anchor": "start",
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
                  91.0,
                  155
                ]
              },
              {
                "line": [
                  99.0,
                  155,
                  113.0,
                  155
                ]
              },
              {
                "line": [
                  91.0,
                  141,
                  91.0,
                  169
                ]
              },
              {
                "line": [
                  99.0,
                  148,
                  99.0,
                  162
                ]
              },
              {
                "line": [
                  100.0,
                  148,
                  100.0,
                  162
                ]
              },
              {
                "line": [
                  98.0,
                  148,
                  98.0,
                  162
                ]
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
      }
    },
    {
      "id": "resistance.p-st-lamp-graph",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a student measures the current in a filament lamp at different p.d.s: 1.0 V, 0.10 A; 3.0 V, 0.20 A; 6.0 V, 0.25 A.",
      "parts": [
        {
          "kind": "written",
          "id": "resistance.p-st-lamp-graph-1",
          "question": "Calculate the resistance of the lamp at 1.0 V and at 6.0 V.",
          "modelAnswer": "At 1.0 V: R = 1.0 ÷ 0.10 = 10 Ω.\nAt 6.0 V: R = 6.0 ÷ 0.25 = 24 Ω.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Resistance at 1.0 V",
                "value": 10.0,
                "unit": "Ω"
              },
              {
                "label": "Resistance at 6.0 V",
                "value": 24.0,
                "unit": "Ω"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "resistance.p-st-lamp-graph-2",
          "question": "Explain why the resistance changes.",
          "modelAnswer": "As the current increases the filament gets hotter.\nThe resistance of the metal increases as its temperature rises.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "resistance.p-st-lamp-graph-3",
          "question": "Describe the shape of the I–V graph.",
          "modelAnswer": "A curve through the origin that gets less steep as V increases.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
