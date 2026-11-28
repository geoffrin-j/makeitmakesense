import type { Topic } from "../../schema";

export const electricCurrent: Topic = {
  id: "electric-current",
  title: "Electric current",
  summary: "Flick a switch and the lamp lights instantly, although the electrons in the wire crawl along slower than a snail. What current is, how to measure it, d.c. and a.c., and (Extended) I = Q ÷ t.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["When you flick a light switch, the lamp comes on at once. Yet the free electrons in the copper wires drift along at less than a millimetre per second."],
      question: {
        kind: "mcq",
        id: "electric-current.instant",
        question: "How can the lamp light at once?",
        options: [
          { text: "The wires are already full of free electrons, and they all start moving together", correct: true, feedback: "Yes. Like water in a full pipe: push at one end and it flows out at the other at once." },
          { text: "Electrons from the switch race to the lamp at the speed of light", feedback: "The electrons drift slowly; the whole wire's electrons start moving together." },
          { text: "The lamp stores electrons until it's switched on", feedback: "Lamps don't store charge; the free electrons in all the wires move together." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Electric current** is a **flow of charge**. In a metal wire, the charge carriers are **free electrons**: electrons that aren't tied to any one atom and drift through the metal when a cell pushes them round a complete circuit.",
        "Current is measured in **amperes (A)** with an **ammeter**, connected **in series** (in the loop, so the current passes through it).",
        "Ammeters can be **analogue** (a needle on a scale) or **digital** (a number display). Choose a **range** bigger than the current you expect but not too big: a 0–1 A range reads a 0.25 A current more precisely than a 0–10 A range. On an analogue meter, read the scale straight on to avoid parallax.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Direct current (d.c.)** flows in one direction only, for example from a cell or battery. **Alternating current (a.c.)** keeps reversing direction, many times a second, for example from the mains supply (50 Hz or 60 Hz, depending on the country).",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** current measures how much charge passes a point each second.",
      term: "Current, I = Q ÷ t",
      statement: "Extended: electric current is the charge passing a point per unit time. I = Q ÷ t, where Q is the charge in coulombs (C) and t is the time in seconds. 1 A = 1 C/s.",
      formula: "I = \\frac{Q}{t}",
    },
    {
      type: "worked",
      problem: "**Extended:** a charge of 90 C passes through a lamp in 1.5 minutes. Calculate the current.",
      steps: ["t = 1.5 × 60 = 90 s.", "I = Q ÷ t = 90 ÷ 90."],
      answer: "I = 1.0 A",
    },
    {
      type: "chat",
      messages: [
        "**Extended: conventional current.** Before electrons were discovered, current was taken to flow from the **positive** terminal to the **negative** terminal. We still draw it that way: **conventional current** flows from + to −. The **free electrons** actually flow the other way, from **− to +**.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student draws arrows on a circuit diagram showing the electrons flowing from the + terminal of the cell round to the − terminal."],
      question: {
        kind: "mcq",
        id: "electric-current.direction",
        question: "What's wrong?",
        options: [
          { text: "That's the conventional current direction; electrons flow from − to +", correct: true, feedback: "Yes. The two are in opposite directions." },
          { text: "Nothing: electrons flow from + to −", feedback: "Electrons are negative, so they flow from − to +." },
          { text: "Current doesn't have a direction", feedback: "Conventional current goes + to −; electrons go − to +." },
          { text: "Electrons flow both ways in d.c.", feedback: "In d.c. they flow one way: − to +." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "electric-current.teach",
      prompt: "Teach it: explain what an electric current in a metal wire is, how it's measured, and the difference between d.c. and a.c.",
      modelAnswer:
        "A current is a flow of charge. In a metal wire it is the drift of free electrons, which the cell pushes round the complete circuit. It is measured in amperes with an ammeter connected in series, choosing a suitable range. Direct current flows in one direction only, as from a battery; alternating current keeps reversing direction, as from the mains.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "electric-current.exam-ammeter",
          question: "How is an ammeter connected to measure the current in a lamp?",
          options: [
            { text: "In series with the lamp", correct: true, feedback: "Yes." },
            { text: "In parallel with the lamp", feedback: "That's how a voltmeter is connected." },
            { text: "Across the cell only", feedback: "It must be in the loop with the lamp." },
            { text: "It doesn't matter", feedback: "It must be in series." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "electric-current.exam-calc",
          question: "**Extended:** a current of 0.20 A flows for 5.0 minutes. Calculate the charge that passes. [2]",
          modelAnswer: "Q = It = 0.20 × 300.\nQ = 60 C.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Electric current", meaning: "A flow of charge. Extended: the charge passing a point per unit time." },
        { term: "Direct current (d.c.)", meaning: "Current in one direction only." },
        { term: "Alternating current (a.c.)", meaning: "Current that keeps reversing direction." },
      ],
      formulas: [{ tex: "I = \\frac{Q}{t}", note: "Extended. Q in coulombs, t in seconds.", units: "A = C/s" }],
      points: [
        "In metals, current is the movement of free electrons.",
        "Ammeter: in series; pick a suitable range (analogue or digital).",
        "Extended: conventional current + to −; electrons − to +.",
      ],
      mistakes: ["Convert minutes to seconds in I = Q ÷ t.", "Ammeters go in series, never across a component."],
      examTips: ["Read analogue meters with your eye level with the needle."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electric-current.p-current-is",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is an electric current?",
      "options": [
        {
          "text": "A store of energy",
          "feedback": "Current is a flow of charge."
        },
        {
          "text": "A flow of charge",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A type of magnet",
          "feedback": "It's a flow of charge."
        },
        {
          "text": "The push of a cell",
          "feedback": "That's the e.m.f."
        }
      ]
    },
    {
      "id": "electric-current.p-unit-a",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In which unit is current measured?",
      "options": [
        {
          "text": "Ampere (A)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ohm (Ω)",
          "feedback": "That's resistance."
        },
        {
          "text": "Volt (V)",
          "feedback": "That's p.d."
        },
        {
          "text": "Watt (W)",
          "feedback": "That's power."
        }
      ]
    },
    {
      "id": "electric-current.p-ammeter-series",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How is an ammeter connected in a circuit?",
      "options": [
        {
          "text": "It is not connected",
          "feedback": "In series."
        },
        {
          "text": "In series",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "In parallel",
          "feedback": "That's a voltmeter."
        },
        {
          "text": "Across the cell",
          "feedback": "In series, in the loop."
        }
      ]
    },
    {
      "id": "electric-current.p-dc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which supplies direct current (d.c.)?",
      "options": [
        {
          "text": "A battery",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A power station generator",
          "feedback": "That's a.c."
        },
        {
          "text": "A transformer",
          "feedback": "Transformers need a.c."
        },
        {
          "text": "The mains socket",
          "feedback": "That's a.c."
        }
      ]
    },
    {
      "id": "electric-current.p-metals",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What carries the current in a metal wire?",
      "options": [
        {
          "text": "Protons",
          "feedback": "Protons are fixed in the nuclei."
        },
        {
          "text": "Ions",
          "feedback": "Ions carry current in solutions, not metals."
        },
        {
          "text": "Free electrons",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Atoms",
          "feedback": "Free electrons move."
        }
      ]
    },
    {
      "id": "electric-current.p-def-dc",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by direct current (d.c.).",
      "modelAnswer": "Current that flows in one direction only.",
      "form": "definition"
    },
    {
      "id": "electric-current.p-short-ac-dc",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the difference between direct current and alternating current.",
      "modelAnswer": "Direct current flows in one direction only.\nAlternating current keeps reversing its direction.",
      "form": "short"
    },
    {
      "id": "electric-current.p-desc-ammeter",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how to use an analogue ammeter to measure the current in a lamp.",
      "modelAnswer": "Connect the ammeter in series with the lamp.\nChoose a range bigger than the expected current (e.g. 0–1 A for a small current).\nRead the scale with your eye directly in line with the needle.",
      "form": "descriptive"
    },
    {
      "id": "electric-current.p-x-ammeter",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "Read the current shown on the ammeter.",
      "answer": 0.64,
      "tolerance": 0.005,
      "explanation": "The needle is 2 small divisions (0.04 A) past 0.6 A: 0.64 A.",
      "form": "practical",
      "unit": "A",
      "decimals": 2,
      "figure": {
        "alt": "An analogue ammeter with a scale from 0 to 1.0 A, marked every 0.1 A with small divisions of 0.02 A. The needle points at 0.64 A.",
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
                "text": "0.2",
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
                "text": "0.4",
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
                "text": "0.6",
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
                "text": "0.8",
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
                "text": "1",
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
                  144.9,
                  37.7
                ],
                "accent": true
              },
              {
                "text": "A",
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
      "id": "electric-current.p-x-range",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The current in a circuit is expected to be about 0.3 A. Which ammeter range is best?",
      "options": [
        {
          "text": "0–0.1 A",
          "feedback": "The current would go off the scale."
        },
        {
          "text": "0–0.5 A",
          "correct": true,
          "feedback": "Yes. The smallest range above the current, for the most precise reading."
        },
        {
          "text": "0–10 A",
          "feedback": "The needle would barely move."
        },
        {
          "text": "0–100 A",
          "feedback": "Far too large."
        }
      ],
      "form": "practical"
    },
    {
      "id": "electric-current.p-st-meters",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student sets up a circuit with a cell, a lamp, an ammeter and a voltmeter.",
      "parts": [
        {
          "kind": "written",
          "id": "electric-current.p-st-meters-1",
          "question": "State where the ammeter should be connected.",
          "modelAnswer": "In series with the lamp.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "electric-current.p-st-meters-2",
          "question": "State where the voltmeter should be connected.",
          "modelAnswer": "In parallel with (across) the lamp.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "electric-current.p-st-meters-3",
          "question": "The ammeter reads 0.25 A and the voltmeter 3.0 V. Calculate the resistance of the lamp.",
          "modelAnswer": "R = V ÷ I = 3.0 ÷ 0.25.\nR = 12 Ω.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Resistance",
                "value": 12.0,
                "unit": "Ω"
              }
            ],
            "method": [
              {
                "text": "Uses R = V ÷ I: 3.0 ÷ 0.25",
                "eq": "ohm",
                "sub": "3/0.25"
              }
            ]
          }
        }
      ],
      "form": "structured"
    },
    {
      "id": "electric-current.p-q-calc",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a current of 2.0 A flows for 30 s. How much charge passes?",
      "options": [
        {
          "text": "32 C",
          "feedback": "Multiply I and t."
        },
        {
          "text": "60 C",
          "correct": true,
          "feedback": "Yes. Q = It."
        },
        {
          "text": "15 C",
          "feedback": "Multiply, don't divide."
        },
        {
          "text": "0.067 C",
          "feedback": "Q = It = 2.0 × 30."
        }
      ],
      "extended": true
    },
    {
      "id": "electric-current.p-conventional",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which statement about current direction is correct?",
      "options": [
        {
          "text": "Both flow from + to −",
          "feedback": "Electrons flow the opposite way."
        },
        {
          "text": "Conventional current flows from − to +",
          "feedback": "It's + to −."
        },
        {
          "text": "Both flow from − to +",
          "feedback": "Conventional current is + to −."
        },
        {
          "text": "Conventional current flows from + to −; electrons flow from − to +",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "electric-current.p-ac-mains",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is the mains supply described as a.c.?",
      "options": [
        {
          "text": "It is always the same size",
          "feedback": "That would be steady d.c."
        },
        {
          "text": "It flows in one direction only",
          "feedback": "That's d.c."
        },
        {
          "text": "Its current keeps reversing direction",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It comes from batteries",
          "feedback": "Batteries give d.c."
        }
      ]
    },
    {
      "id": "electric-current.p-range-precision",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A current of 0.36 A is measured on a 0–1 A range and on a 0–10 A range. Which gives a more precise reading?",
      "options": [
        {
          "text": "Both are the same",
          "feedback": "Smaller divisions give more precision."
        },
        {
          "text": "The 0–1 A range",
          "correct": true,
          "feedback": "Yes. Its divisions are smaller."
        },
        {
          "text": "Neither can read it",
          "feedback": "The 0–1 A range can."
        },
        {
          "text": "The 0–10 A range",
          "feedback": "Its divisions are too large."
        }
      ]
    },
    {
      "id": "electric-current.p-def-current-ext",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** define electric current.",
      "modelAnswer": "The charge passing a point per unit time.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "electric-current.p-short-conventional",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** state the direction of conventional current and of the flow of free electrons in a circuit.",
      "modelAnswer": "Conventional current flows from the positive terminal to the negative terminal.\nFree electrons flow from negative to positive.",
      "form": "short",
      "extended": true
    },
    {
      "id": "electric-current.p-calc-q",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a current of 0.40 A flows through a lamp for 2.5 minutes. Calculate the charge that passes.",
      "modelAnswer": "Q = It = 0.40 × 150.\nQ = 60 C.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Charge",
            "value": 60.0,
            "unit": "C"
          }
        ],
        "method": [
          {
            "text": "Uses Q = It with t = 150 s",
            "eq": "charge",
            "sub": [
              "0.4*150",
              "0.40*150"
            ]
          }
        ]
      }
    },
    {
      "id": "electric-current.p-x-ma",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "An ammeter reads 250 mA. Write this current in amperes.",
      "answer": 0.25,
      "tolerance": 0.001,
      "explanation": "250 mA = 250 ÷ 1000 = 0.25 A.",
      "form": "practical",
      "unit": "A"
    },
    {
      "id": "electric-current.p-q-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** 1200 C of charge flows through a heater with a current of 5.0 A. For how long is the heater on?",
      "options": [
        {
          "text": "240 minutes",
          "feedback": "240 s = 4.0 minutes."
        },
        {
          "text": "0.0042 s",
          "feedback": "t = Q ÷ I."
        },
        {
          "text": "6000 s",
          "feedback": "Divide Q by I."
        },
        {
          "text": "4.0 minutes",
          "correct": true,
          "feedback": "Yes. t = Q ÷ I = 240 s."
        }
      ],
      "extended": true
    },
    {
      "id": "electric-current.p-electrons-count",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the charge on one electron is 1.6 × 10⁻¹⁹ C. How many electrons pass a point each second when the current is 1.0 A?",
      "options": [
        {
          "text": "6.25 × 10¹⁸",
          "correct": true,
          "feedback": "Yes. 1.0 C ÷ 1.6 × 10⁻¹⁹ C."
        },
        {
          "text": "1.6 × 10¹⁹",
          "feedback": "Divide 1 by 1.6 × 10⁻¹⁹."
        },
        {
          "text": "1",
          "feedback": "Far more than one."
        },
        {
          "text": "1.6 × 10⁻¹⁹",
          "feedback": "That's the charge on one electron."
        }
      ],
      "extended": true
    },
    {
      "id": "electric-current.p-digital-adv",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why might a student prefer a digital ammeter to an analogue one?",
      "options": [
        {
          "text": "It has no parallax error and gives a direct numerical reading",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It measures voltage as well",
          "feedback": "It's about reading the current accurately."
        },
        {
          "text": "It changes the current less because it is digital",
          "feedback": "The main advantage is the easy, parallax-free reading."
        },
        {
          "text": "It doesn't need to be in series",
          "feedback": "All ammeters go in series."
        }
      ]
    },
    {
      "id": "electric-current.p-def-ac",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by alternating current (a.c.).",
      "modelAnswer": "Current that keeps reversing its direction (many times each second).",
      "form": "definition"
    },
    {
      "id": "electric-current.p-calc-electrons",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a current of 0.32 A flows for 5.0 s. Each electron carries a charge of 1.6 × 10⁻¹⁹ C. Calculate the charge that flows and the number of electrons.",
      "modelAnswer": "Q = It = 0.32 × 5.0.\nQ = 1.6 C.\nNumber = 1.6 ÷ 1.6 × 10⁻¹⁹ = 1.0 × 10¹⁹ electrons.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Charge",
            "value": 1.6,
            "unit": "C"
          },
          {
            "label": "Number of electrons",
            "value": 1e+19,
            "ecf": "a1 / 1.6e-19"
          }
        ],
        "method": [
          {
            "text": "Uses Q = It: 0.32 × 5.0",
            "eq": "charge",
            "sub": "0.32*5"
          }
        ]
      }
    },
    {
      "id": "electric-current.p-x-digital",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A digital ammeter reading flickers between 0.31 A and 0.32 A. What is the best value to record?",
      "options": [
        {
          "text": "0.3 A",
          "feedback": "You can be more precise."
        },
        {
          "text": "0.315 A, or 0.32 A with an uncertainty of about 0.01 A",
          "correct": true,
          "feedback": "Yes. Take the middle value."
        },
        {
          "text": "0.31 A only",
          "feedback": "Record the middle value."
        },
        {
          "text": "0.63 A",
          "feedback": "Don't add them."
        }
      ],
      "form": "practical"
    },
    {
      "id": "electric-current.p-st-charge-flow",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a phone battery delivers a current of 0.25 A for 2.0 hours while the phone is used. The battery's e.m.f. is 3.7 V.",
      "parts": [
        {
          "kind": "written",
          "id": "electric-current.p-st-charge-flow-1",
          "question": "Calculate the charge that flows.",
          "modelAnswer": "Q = It = 0.25 × 7200.\nQ = 1800 C.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Charge",
                "value": 1800.0,
                "unit": "C"
              }
            ],
            "method": [
              {
                "text": "Uses Q = It with t = 2.0 × 3600 = 7200 s",
                "eq": "charge",
                "sub": "0.25*7200"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "electric-current.p-st-charge-flow-2",
          "question": "Calculate the energy transferred by the battery.",
          "modelAnswer": "W = EQ = 3.7 × 1800.\nW = 6660 J.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Energy",
                "value": 6660.0,
                "unit": "J",
                "ecf": "3.7 * p1"
              }
            ],
            "method": [
              {
                "text": "Uses W = EQ: 3.7 × 1800",
                "eq": "wq",
                "sub": "3.7*1800"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "electric-current.p-st-charge-flow-3",
          "question": "State the direction in which electrons flow in the external circuit.",
          "modelAnswer": "From the negative terminal to the positive terminal.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
