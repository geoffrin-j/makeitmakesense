import type { Topic } from "../../schema";

export const emfPd: Topic = {
  id: "emf-pd",
  title: "E.m.f. and potential difference",
  summary: "A 9 V battery and a 1.5 V cell can be the same size, but one pushes much harder. What e.m.f. and potential difference mean, how voltmeters are used, and (Extended) E = W ÷ Q and V = W ÷ Q.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A smoke alarm uses a small 9 V battery. A TV remote uses two 1.5 V cells. Each battery is labelled with a number of volts."],
      question: {
        kind: "mcq",
        id: "emf-pd.volts",
        question: "What does the number of volts tell you?",
        options: [
          { text: "How much energy the battery gives to each unit of charge it pushes round", correct: true, feedback: "Yes. A 9 V battery gives 9 J to each coulomb." },
          { text: "How much charge the battery stores", feedback: "That's its capacity. Volts are energy per unit charge." },
          { text: "How long the battery lasts", feedback: "Volts measure energy per unit charge." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Electromotive force (e.m.f.)",
      statement: "The electrical work done by a source (a cell, battery or power supply) in moving a unit charge around a complete circuit. It is measured in volts (V).",
    },
    {
      type: "name-it",
      term: "Potential difference (p.d.)",
      statement: "The work done by a unit charge passing through a component (energy transferred from electrical to other forms in the component). The p.d. between two points is measured in volts (V).",
    },
    {
      type: "chat",
      messages: [
        "So e.m.f. is about the **source** giving energy to the charges; p.d. is about a **component** (lamp, resistor, motor) taking energy from them. People often just say \"voltage\" for both.",
        "**Voltmeters** measure e.m.f. and p.d. They are connected **in parallel** (across the component), one lead on each side. Like ammeters, they can be **analogue** or **digital**, with different **ranges**: choose the smallest range that is bigger than the expected reading, for the most precise reading.",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** 1 volt = 1 joule per coulomb.",
      term: "E = W ÷ Q and V = W ÷ Q",
      statement: "Extended: e.m.f. E = W ÷ Q, where W is the work done (energy given) by the source in joules and Q the charge in coulombs. p.d. V = W ÷ Q, where W is the work done (energy transferred) in the component.",
      formula: "E = \\frac{W}{Q} \\qquad V = \\frac{W}{Q}",
    },
    {
      type: "worked",
      problem: "**Extended:** a 12 V battery pushes 500 C of charge round a circuit. How much energy does it transfer?",
      steps: ["W = EQ.", "W = 12 × 500."],
      answer: "W = 6000 J",
    },
    {
      type: "worked",
      problem: "**Extended:** 360 J of energy is transferred in a lamp while 60 C of charge passes through it. Calculate the p.d. across the lamp.",
      steps: ["V = W ÷ Q = 360 ÷ 60."],
      answer: "V = 6.0 V",
    },
    {
      type: "trap",
      messages: ["A student connects a voltmeter in series with a lamp to measure the p.d. across it. The lamp barely glows."],
      question: {
        kind: "mcq",
        id: "emf-pd.series-voltmeter",
        question: "Why?",
        options: [
          { text: "A voltmeter has a very high resistance, so in series it almost stops the current; it must go in parallel", correct: true, feedback: "Yes. Voltmeters go across a component." },
          { text: "The voltmeter uses up all the voltage", feedback: "It blocks the current because of its very high resistance." },
          { text: "Voltmeters only work with a.c.", feedback: "They work with d.c. too; it's connected wrongly." },
          { text: "The lamp is broken", feedback: "The voltmeter in series is the problem." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "emf-pd.teach",
      prompt: "Teach it: explain the difference between e.m.f. and potential difference, and say how a voltmeter is connected to measure each.",
      modelAnswer:
        "E.m.f. is the work done by a source, such as a cell, in moving a unit charge round the whole circuit: it's the energy given to each coulomb. Potential difference is the work done by a unit charge passing through a component, such as a lamp: the energy each coulomb transfers there. Both are measured in volts. To measure either, connect a voltmeter in parallel: across the cell for the e.m.f., across the lamp for its p.d.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "emf-pd.exam-unit",
          question: "In which unit is potential difference measured?",
          options: [
            { text: "Volt", correct: true, feedback: "Yes." },
            { text: "Ampere", feedback: "That's current." },
            { text: "Ohm", feedback: "That's resistance." },
            { text: "Coulomb", feedback: "That's charge." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "emf-pd.exam-define",
          question: "Define electromotive force (e.m.f.). [2]",
          modelAnswer: "The electrical work done by a source\nin moving a unit charge around a complete circuit.",
        },
        {
          format: "structured",
          kind: "written",
          id: "emf-pd.exam-calc",
          question: "**Extended:** a cell of e.m.f. 1.5 V moves 40 C of charge round a circuit. Calculate the work done by the cell. [2]",
          modelAnswer: "W = EQ = 1.5 × 40.\nW = 60 J.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "E.m.f.", meaning: "The electrical work done by a source in moving a unit charge around a complete circuit." },
        { term: "Potential difference", meaning: "The work done by a unit charge passing through a component." },
      ],
      formulas: [
        { tex: "E = \\frac{W}{Q}", note: "Extended: e.m.f.", units: "V = J/C" },
        { tex: "V = \\frac{W}{Q}", note: "Extended: p.d.", units: "V = J/C" },
      ],
      points: [
        "Both are measured in volts (V).",
        "Voltmeter: in parallel, across the source or component; choose a suitable range.",
      ],
      mistakes: ["Voltmeters never go in series.", "\"Unit charge\" means per coulomb."],
      examTips: ["Learn the definitions word for word: \"work done by a source… unit charge… complete circuit\"."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "emf-pd.p-unit-v",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In which unit is potential difference measured?",
      "options": [
        {
          "text": "Ohm (Ω)",
          "feedback": "That's resistance."
        },
        {
          "text": "Coulomb (C)",
          "feedback": "That's charge."
        },
        {
          "text": "Ampere (A)",
          "feedback": "That's current."
        },
        {
          "text": "Volt (V)",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "emf-pd.p-voltmeter",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How is a voltmeter connected to measure the p.d. across a lamp?",
      "options": [
        {
          "text": "Only across the cell",
          "feedback": "Across the component you are measuring."
        },
        {
          "text": "In parallel with the lamp",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Anywhere in the circuit",
          "feedback": "Across the lamp."
        },
        {
          "text": "In series with the lamp",
          "feedback": "That's an ammeter."
        }
      ]
    },
    {
      "id": "emf-pd.p-emf-source",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "E.m.f. describes the energy given to charge by…",
      "options": [
        {
          "text": "a resistor",
          "feedback": "That's p.d."
        },
        {
          "text": "an ammeter",
          "feedback": "Ammeters measure current."
        },
        {
          "text": "a source such as a cell",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a lamp",
          "feedback": "Lamps transfer energy away from the charges: p.d."
        }
      ]
    },
    {
      "id": "emf-pd.p-def-pd",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State the unit of potential difference.",
      "modelAnswer": "The volt (V).",
      "form": "definition"
    },
    {
      "id": "emf-pd.p-short-meters",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State how an ammeter and a voltmeter are connected in a circuit.",
      "modelAnswer": "The ammeter is connected in series.\nThe voltmeter is connected in parallel (across the component).",
      "form": "short"
    },
    {
      "id": "emf-pd.p-x-voltmeter",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Read the p.d. shown on the voltmeter.",
      "answer": 3.4,
      "tolerance": 0.03,
      "explanation": "The needle is 4 small divisions (0.4 V) past 3 V: 3.4 V.",
      "form": "practical",
      "unit": "V",
      "decimals": 1,
      "figure": {
        "alt": "An analogue voltmeter with a scale from 0 to 5 V, with small divisions of 0.1 V. The needle points at 3.4 V.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 140,
            "items": [
              {
                "poly": [
                  [
                    20,
                    10
                  ],
                  [
                    220,
                    10
                  ],
                  [
                    220,
                    135
                  ],
                  [
                    20,
                    135
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  52.5,
                  81.0,
                  42.1,
                  75.0
                ],
                "thin": true
              },
              {
                "text": "0",
                "at": [
                  33.4,
                  74.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  49.1,
                  75.0,
                  44.0,
                  71.8
                ],
                "thin": true
              },
              {
                "line": [
                  51.0,
                  72.1,
                  46.1,
                  68.6
                ],
                "thin": true
              },
              {
                "line": [
                  53.1,
                  69.2,
                  48.3,
                  65.6
                ],
                "thin": true
              },
              {
                "line": [
                  55.3,
                  66.5,
                  50.7,
                  62.6
                ],
                "thin": true
              },
              {
                "line": [
                  57.6,
                  63.8,
                  53.1,
                  59.8
                ],
                "thin": true
              },
              {
                "line": [
                  60.0,
                  61.2,
                  55.7,
                  57.0
                ],
                "thin": true
              },
              {
                "line": [
                  62.5,
                  58.8,
                  58.4,
                  54.4
                ],
                "thin": true
              },
              {
                "line": [
                  65.1,
                  56.4,
                  61.2,
                  51.9
                ],
                "thin": true
              },
              {
                "line": [
                  67.8,
                  54.2,
                  64.1,
                  49.5
                ],
                "thin": true
              },
              {
                "line": [
                  74.2,
                  56.9,
                  67.1,
                  47.2
                ],
                "thin": true
              },
              {
                "text": "1",
                "at": [
                  61.2,
                  43.1
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  73.5,
                  50.0,
                  70.2,
                  45.0
                ],
                "thin": true
              },
              {
                "line": [
                  76.5,
                  48.1,
                  73.4,
                  43.0
                ],
                "thin": true
              },
              {
                "line": [
                  79.5,
                  46.4,
                  76.6,
                  41.1
                ],
                "thin": true
              },
              {
                "line": [
                  82.7,
                  44.8,
                  80.0,
                  39.4
                ],
                "thin": true
              },
              {
                "line": [
                  85.8,
                  43.3,
                  83.4,
                  37.8
                ],
                "thin": true
              },
              {
                "line": [
                  89.1,
                  41.9,
                  86.9,
                  36.3
                ],
                "thin": true
              },
              {
                "line": [
                  92.4,
                  40.7,
                  90.4,
                  35.0
                ],
                "thin": true
              },
              {
                "line": [
                  95.7,
                  39.6,
                  94.0,
                  33.8
                ],
                "thin": true
              },
              {
                "line": [
                  99.1,
                  38.6,
                  97.6,
                  32.8
                ],
                "thin": true
              },
              {
                "line": [
                  103.8,
                  43.7,
                  101.3,
                  32.0
                ],
                "thin": true
              },
              {
                "text": "2",
                "at": [
                  99.2,
                  26.2
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  106.0,
                  37.2,
                  105.0,
                  31.3
                ],
                "thin": true
              },
              {
                "line": [
                  109.5,
                  36.7,
                  108.7,
                  30.7
                ],
                "thin": true
              },
              {
                "line": [
                  113.0,
                  36.3,
                  112.5,
                  30.3
                ],
                "thin": true
              },
              {
                "line": [
                  116.5,
                  36.1,
                  116.2,
                  30.1
                ],
                "thin": true
              },
              {
                "line": [
                  120.0,
                  36.0,
                  120.0,
                  30.0
                ],
                "thin": true
              },
              {
                "line": [
                  123.5,
                  36.1,
                  123.8,
                  30.1
                ],
                "thin": true
              },
              {
                "line": [
                  127.0,
                  36.3,
                  127.5,
                  30.3
                ],
                "thin": true
              },
              {
                "line": [
                  130.5,
                  36.7,
                  131.3,
                  30.7
                ],
                "thin": true
              },
              {
                "line": [
                  134.0,
                  37.2,
                  135.0,
                  31.3
                ],
                "thin": true
              },
              {
                "line": [
                  136.2,
                  43.7,
                  138.7,
                  32.0
                ],
                "thin": true
              },
              {
                "text": "3",
                "at": [
                  140.8,
                  26.2
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  140.9,
                  38.6,
                  142.4,
                  32.8
                ],
                "thin": true
              },
              {
                "line": [
                  144.3,
                  39.6,
                  146.0,
                  33.8
                ],
                "thin": true
              },
              {
                "line": [
                  147.6,
                  40.7,
                  149.6,
                  35.0
                ],
                "thin": true
              },
              {
                "line": [
                  150.9,
                  41.9,
                  153.1,
                  36.3
                ],
                "thin": true
              },
              {
                "line": [
                  154.2,
                  43.3,
                  156.6,
                  37.8
                ],
                "thin": true
              },
              {
                "line": [
                  157.3,
                  44.8,
                  160.0,
                  39.4
                ],
                "thin": true
              },
              {
                "line": [
                  160.5,
                  46.4,
                  163.4,
                  41.1
                ],
                "thin": true
              },
              {
                "line": [
                  163.5,
                  48.1,
                  166.6,
                  43.0
                ],
                "thin": true
              },
              {
                "line": [
                  166.5,
                  50.0,
                  169.8,
                  45.0
                ],
                "thin": true
              },
              {
                "line": [
                  165.8,
                  56.9,
                  172.9,
                  47.2
                ],
                "thin": true
              },
              {
                "text": "4",
                "at": [
                  178.8,
                  43.1
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  172.2,
                  54.2,
                  175.9,
                  49.5
                ],
                "thin": true
              },
              {
                "line": [
                  174.9,
                  56.4,
                  178.8,
                  51.9
                ],
                "thin": true
              },
              {
                "line": [
                  177.5,
                  58.8,
                  181.6,
                  54.4
                ],
                "thin": true
              },
              {
                "line": [
                  180.0,
                  61.2,
                  184.3,
                  57.0
                ],
                "thin": true
              },
              {
                "line": [
                  182.4,
                  63.8,
                  186.9,
                  59.8
                ],
                "thin": true
              },
              {
                "line": [
                  184.7,
                  66.5,
                  189.3,
                  62.6
                ],
                "thin": true
              },
              {
                "line": [
                  186.9,
                  69.2,
                  191.7,
                  65.6
                ],
                "thin": true
              },
              {
                "line": [
                  189.0,
                  72.1,
                  193.9,
                  68.6
                ],
                "thin": true
              },
              {
                "line": [
                  190.9,
                  75.0,
                  196.0,
                  71.8
                ],
                "thin": true
              },
              {
                "line": [
                  187.5,
                  81.0,
                  197.9,
                  75.0
                ],
                "thin": true
              },
              {
                "text": "5",
                "at": [
                  206.6,
                  74.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  120,
                  120,
                  151.7,
                  40.0
                ],
                "accent": true
              },
              {
                "text": "V",
                "at": [
                  120,
                  100
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "emf-pd.p-x-parallax",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How should a student read an analogue voltmeter to avoid parallax error?",
      "options": [
        {
          "text": "From the side",
          "feedback": "That causes parallax."
        },
        {
          "text": "With the eye directly in front of the needle",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "From above the meter",
          "feedback": "Look straight on."
        },
        {
          "text": "Without looking at the scale",
          "feedback": "Look straight at the needle."
        }
      ],
      "form": "practical"
    },
    {
      "id": "emf-pd.p-d-wrong",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows a student's circuit. What is wrong with it?",
      "options": [
        {
          "text": "The cell is backwards",
          "feedback": "The meters are the problem."
        },
        {
          "text": "There are too many wires",
          "feedback": "The meters are swapped."
        },
        {
          "text": "The voltmeter and ammeter have been swapped",
          "correct": true,
          "feedback": "Yes. The ammeter should be in series and the voltmeter across the lamp."
        },
        {
          "text": "Nothing",
          "feedback": "The meters are in the wrong places."
        }
      ],
      "figure": {
        "alt": "A circuit in which the voltmeter is connected in series with a lamp and a cell, and the ammeter is connected across the lamp.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 170,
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
                  121.0,
                  45
                ]
              },
              {
                "line": [
                  139.0,
                  45,
                  148.0,
                  45
                ]
              },
              {
                "circle": [
                  130.0,
                  45,
                  9
                ]
              },
              {
                "line": [
                  123.6,
                  38.6,
                  136.4,
                  51.4
                ]
              },
              {
                "line": [
                  123.6,
                  51.4,
                  136.4,
                  38.6
                ]
              },
              {
                "text": "L",
                "at": [
                  130.0,
                  73
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  145,
                  77.0,
                  145
                ]
              },
              {
                "line": [
                  113.0,
                  145,
                  147.0,
                  145
                ]
              },
              {
                "line": [
                  183.0,
                  145,
                  235,
                  145
                ]
              },
              {
                "line": [
                  77.0,
                  145,
                  91.0,
                  145
                ]
              },
              {
                "line": [
                  99.0,
                  145,
                  113.0,
                  145
                ]
              },
              {
                "line": [
                  91.0,
                  131,
                  91.0,
                  159
                ]
              },
              {
                "line": [
                  99.0,
                  138,
                  99.0,
                  152
                ]
              },
              {
                "line": [
                  100.0,
                  138,
                  100.0,
                  152
                ]
              },
              {
                "line": [
                  98.0,
                  138,
                  98.0,
                  152
                ]
              },
              {
                "line": [
                  147.0,
                  145,
                  155.0,
                  145
                ]
              },
              {
                "line": [
                  175.0,
                  145,
                  183.0,
                  145
                ]
              },
              {
                "circle": [
                  165.0,
                  145,
                  10
                ]
              },
              {
                "text": "V",
                "at": [
                  165.0,
                  150
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  25,
                  45,
                  25,
                  145
                ]
              },
              {
                "line": [
                  235,
                  45,
                  235,
                  145
                ]
              },
              {
                "line": [
                  92,
                  45,
                  92,
                  15
                ]
              },
              {
                "line": [
                  92,
                  15,
                  113,
                  15
                ]
              },
              {
                "circle": [
                  123,
                  15,
                  10
                ]
              },
              {
                "text": "A",
                "at": [
                  123,
                  20
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  133,
                  15,
                  168,
                  15
                ]
              },
              {
                "line": [
                  168,
                  15,
                  168,
                  45
                ]
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "emf-pd.p-emf-def",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the definition of e.m.f.?",
      "options": [
        {
          "text": "The charge passing a point per second",
          "feedback": "That's current."
        },
        {
          "text": "The electrical work done by a source in moving a unit charge around a complete circuit",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The work done by a unit charge passing through a component",
          "feedback": "That's p.d."
        },
        {
          "text": "The p.d. divided by the current",
          "feedback": "That's resistance."
        }
      ]
    },
    {
      "id": "emf-pd.p-pd-def",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the definition of potential difference across a component?",
      "options": [
        {
          "text": "The work done by a source moving unit charge round a circuit",
          "feedback": "That's e.m.f."
        },
        {
          "text": "The work done by a unit charge passing through the component",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The energy stored in the component",
          "feedback": "It's work done per unit charge."
        },
        {
          "text": "The current through the component",
          "feedback": "That's current."
        }
      ]
    },
    {
      "id": "emf-pd.p-w-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a 6.0 V battery moves 20 C of charge round a circuit. How much work does it do?",
      "options": [
        {
          "text": "0.30 J",
          "feedback": "W = EQ."
        },
        {
          "text": "26 J",
          "feedback": "Multiply E and Q."
        },
        {
          "text": "3.3 J",
          "feedback": "Multiply, don't divide."
        },
        {
          "text": "120 J",
          "correct": true,
          "feedback": "Yes. W = EQ."
        }
      ],
      "extended": true
    },
    {
      "id": "emf-pd.p-jc",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** 1 volt is equal to…",
      "options": [
        {
          "text": "1 coulomb per second",
          "feedback": "That's an ampere."
        },
        {
          "text": "1 joule per coulomb",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "1 ampere per ohm",
          "feedback": "V = IR: 1 V = 1 A × 1 Ω."
        },
        {
          "text": "1 joule per second",
          "feedback": "That's a watt."
        }
      ],
      "extended": true
    },
    {
      "id": "emf-pd.p-def-emf",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "Define electromotive force (e.m.f.).",
      "modelAnswer": "The electrical work done by a source in moving a unit charge around a complete circuit.",
      "form": "definition"
    },
    {
      "id": "emf-pd.p-calc-pd",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** 450 J of energy is transferred when 30 C of charge passes through a motor. Calculate the p.d. across the motor.",
      "modelAnswer": "V = W ÷ Q = 450 ÷ 30.\nV = 15 V.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Potential difference",
            "value": 15.0,
            "unit": "V"
          }
        ],
        "method": [
          {
            "text": "Uses V = W ÷ Q: 450 ÷ 30",
            "eq": "wq",
            "sub": "450/30"
          }
        ]
      }
    },
    {
      "id": "emf-pd.p-x-vm2",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "Read the p.d. shown on the voltmeter.",
      "answer": 9.5,
      "tolerance": 0.1,
      "explanation": "The needle is at 9.5 V: one small division (0.5 V) past 9 V.",
      "form": "practical",
      "unit": "V",
      "decimals": 1,
      "figure": {
        "alt": "An analogue voltmeter with a scale from 0 to 15 V, with small divisions of 0.5 V. The needle points at 9.5 V.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 140,
            "items": [
              {
                "poly": [
                  [
                    20,
                    10
                  ],
                  [
                    220,
                    10
                  ],
                  [
                    220,
                    135
                  ],
                  [
                    20,
                    135
                  ]
                ],
                "closed": true
              },
              {
                "line": [
                  52.5,
                  81.0,
                  42.1,
                  75.0
                ],
                "thin": true
              },
              {
                "text": "0",
                "at": [
                  33.4,
                  74.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  50.4,
                  73.0,
                  45.4,
                  69.7
                ],
                "thin": true
              },
              {
                "line": [
                  53.8,
                  68.3,
                  49.1,
                  64.6
                ],
                "thin": true
              },
              {
                "line": [
                  57.6,
                  63.8,
                  53.1,
                  59.8
                ],
                "thin": true
              },
              {
                "line": [
                  61.6,
                  59.6,
                  57.5,
                  55.3
                ],
                "thin": true
              },
              {
                "line": [
                  66.0,
                  55.7,
                  62.1,
                  51.1
                ],
                "thin": true
              },
              {
                "line": [
                  70.6,
                  52.0,
                  67.1,
                  47.2
                ],
                "thin": true
              },
              {
                "line": [
                  75.5,
                  48.8,
                  72.3,
                  43.7
                ],
                "thin": true
              },
              {
                "line": [
                  80.6,
                  45.8,
                  77.7,
                  40.5
                ],
                "thin": true
              },
              {
                "line": [
                  85.8,
                  43.3,
                  83.4,
                  37.8
                ],
                "thin": true
              },
              {
                "line": [
                  93.3,
                  46.7,
                  89.2,
                  35.4
                ],
                "thin": true
              },
              {
                "text": "5",
                "at": [
                  85.8,
                  30.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  96.8,
                  39.3,
                  95.2,
                  33.5
                ],
                "thin": true
              },
              {
                "line": [
                  102.5,
                  37.8,
                  101.3,
                  32.0
                ],
                "thin": true
              },
              {
                "line": [
                  108.3,
                  36.8,
                  107.5,
                  30.9
                ],
                "thin": true
              },
              {
                "line": [
                  114.1,
                  36.2,
                  113.7,
                  30.2
                ],
                "thin": true
              },
              {
                "line": [
                  120.0,
                  36.0,
                  120.0,
                  30.0
                ],
                "thin": true
              },
              {
                "line": [
                  125.9,
                  36.2,
                  126.3,
                  30.2
                ],
                "thin": true
              },
              {
                "line": [
                  131.7,
                  36.8,
                  132.5,
                  30.9
                ],
                "thin": true
              },
              {
                "line": [
                  137.5,
                  37.8,
                  138.7,
                  32.0
                ],
                "thin": true
              },
              {
                "line": [
                  143.2,
                  39.3,
                  144.8,
                  33.5
                ],
                "thin": true
              },
              {
                "line": [
                  146.7,
                  46.7,
                  150.8,
                  35.4
                ],
                "thin": true
              },
              {
                "text": "10",
                "at": [
                  154.2,
                  30.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  154.2,
                  43.3,
                  156.6,
                  37.8
                ],
                "thin": true
              },
              {
                "line": [
                  159.4,
                  45.8,
                  162.3,
                  40.5
                ],
                "thin": true
              },
              {
                "line": [
                  164.5,
                  48.8,
                  167.7,
                  43.7
                ],
                "thin": true
              },
              {
                "line": [
                  169.4,
                  52.0,
                  172.9,
                  47.2
                ],
                "thin": true
              },
              {
                "line": [
                  174.0,
                  55.7,
                  177.9,
                  51.1
                ],
                "thin": true
              },
              {
                "line": [
                  178.4,
                  59.6,
                  182.5,
                  55.3
                ],
                "thin": true
              },
              {
                "line": [
                  182.4,
                  63.8,
                  186.9,
                  59.8
                ],
                "thin": true
              },
              {
                "line": [
                  186.2,
                  68.3,
                  190.9,
                  64.6
                ],
                "thin": true
              },
              {
                "line": [
                  189.6,
                  73.0,
                  194.6,
                  69.7
                ],
                "thin": true
              },
              {
                "line": [
                  187.5,
                  81.0,
                  197.9,
                  75.0
                ],
                "thin": true
              },
              {
                "text": "15",
                "at": [
                  206.6,
                  74.0
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "line": [
                  120,
                  120,
                  143.7,
                  37.3
                ],
                "accent": true
              },
              {
                "text": "V",
                "at": [
                  120,
                  100
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "emf-pd.p-d-voltmeter-which",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In the measuring circuit shown, which change would make the voltmeter reading larger?",
      "options": [
        {
          "text": "Using a cell with a larger e.m.f.",
          "correct": true,
          "feedback": "Yes. More p.d. across R."
        },
        {
          "text": "Moving the voltmeter across the ammeter",
          "feedback": "An ammeter has almost no p.d. across it."
        },
        {
          "text": "Adding a second ammeter in series",
          "feedback": "Meters don't increase the p.d."
        },
        {
          "text": "Reversing the voltmeter only",
          "feedback": "That would make it read negative."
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
      "id": "emf-pd.p-st-battery",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a 12 V car battery drives a current of 5.0 A through the headlamps for 20 minutes.",
      "parts": [
        {
          "kind": "written",
          "id": "emf-pd.p-st-battery-1",
          "question": "Calculate the charge that passes through the lamps.",
          "modelAnswer": "Q = It = 5.0 × 1200.\nQ = 6000 C.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Charge",
                "value": 6000.0,
                "unit": "C"
              }
            ],
            "method": [
              {
                "text": "Uses Q = It with t = 1200 s",
                "eq": "charge",
                "sub": "5*1200"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "emf-pd.p-st-battery-2",
          "question": "Calculate the work done by the battery.",
          "modelAnswer": "W = EQ = 12 × 6000.\nW = 72 000 J.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Work done",
                "value": 72000.0,
                "unit": "J",
                "ecf": "12 * p1"
              }
            ],
            "method": [
              {
                "text": "Uses W = EQ: 12 × 6000",
                "eq": "wq",
                "sub": "12*6000"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "emf-pd.p-st-battery-3",
          "question": "What does \\\"12 V\\\" tell you about the battery?",
          "options": [
            {
              "text": "It gives 12 J of energy to each coulomb of charge",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It supplies 12 A",
              "feedback": "That's current."
            },
            {
              "text": "It has 12 cells",
              "feedback": "It's energy per unit charge."
            },
            {
              "text": "It stores 12 J",
              "feedback": "It's energy per coulomb."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "emf-pd.p-pd-from-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a lamp transfers 180 J of energy while a current of 0.50 A flows through it for 1.0 minute. What is the p.d. across it?",
      "options": [
        {
          "text": "360 V",
          "feedback": "Find the charge first: Q = It."
        },
        {
          "text": "90 V",
          "feedback": "Use t = 60 s."
        },
        {
          "text": "3.0 V",
          "feedback": "Q = 0.50 × 60 = 30 C."
        },
        {
          "text": "6.0 V",
          "correct": true,
          "feedback": "Yes. Q = 30 C; V = 180 ÷ 30."
        }
      ],
      "extended": true
    },
    {
      "id": "emf-pd.p-same-emf",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two lamps are connected one after another to a 6.0 V battery. A voltmeter across each lamp reads 3.0 V. Which statement is true?",
      "options": [
        {
          "text": "Energy is created in the lamps",
          "feedback": "Energy is transferred to them."
        },
        {
          "text": "The battery gives 3.0 J per coulomb",
          "feedback": "It gives 6.0 J per coulomb."
        },
        {
          "text": "Each coulomb gains 6.0 J from the battery and transfers 3.0 J in each lamp",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Each lamp uses 6.0 V",
          "feedback": "The p.d.s share the e.m.f."
        }
      ]
    },
    {
      "id": "emf-pd.p-range-v",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A voltmeter has ranges 0–3 V, 0–15 V and 0–300 V. A p.d. of about 10 V is expected. Which range gives the best reading?",
      "options": [
        {
          "text": "0–300 V",
          "feedback": "Too coarse."
        },
        {
          "text": "0–15 V",
          "correct": true,
          "feedback": "Yes. The smallest range that can show 10 V."
        },
        {
          "text": "Any of them",
          "feedback": "0–15 V is best."
        },
        {
          "text": "0–3 V",
          "feedback": "10 V is off the scale."
        }
      ]
    },
    {
      "id": "emf-pd.p-emf-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** each 5.0 C of charge gains 45 J of energy passing through a battery. What is the battery's e.m.f.?",
      "options": [
        {
          "text": "50 V",
          "feedback": "Divide, don't add."
        },
        {
          "text": "9.0 V",
          "correct": true,
          "feedback": "Yes. E = W ÷ Q."
        },
        {
          "text": "225 V",
          "feedback": "Divide W by Q."
        },
        {
          "text": "0.11 V",
          "feedback": "E = W ÷ Q, not Q ÷ W."
        }
      ],
      "extended": true
    },
    {
      "id": "emf-pd.p-def-pd-full",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Define potential difference (p.d.).",
      "modelAnswer": "The work done by a unit charge passing through a component.",
      "form": "definition"
    },
    {
      "id": "emf-pd.p-short-voltmeter-why",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why a voltmeter must have a very high resistance.",
      "modelAnswer": "It is connected in parallel, so it should take almost no current from the circuit.\nOtherwise it would change the current and p.d. it is measuring.",
      "form": "short"
    },
    {
      "id": "emf-pd.p-desc-emf-pd",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between the e.m.f. of a battery and the p.d. across a lamp in the circuit, in terms of energy and charge.",
      "modelAnswer": "The e.m.f. is the work done by the battery on each unit of charge as it moves it round the complete circuit (energy given to the charge).\nThe p.d. across the lamp is the work done by each unit of charge as it passes through the lamp (energy transferred in the lamp).\nBoth are measured in volts (joules per coulomb).",
      "form": "descriptive"
    },
  ],
  // practice-bank:end
};
