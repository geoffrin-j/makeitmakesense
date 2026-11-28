import type { Topic } from "../../schema";

export const logicCircuits: Topic = {
  id: "logic-circuits",
  title: "Logic circuits and logic expressions",
  summary: "An alarm sounds if the window opens while the system is armed, or if the panic button is pressed. Turning statements into circuits, expressions and truth tables.",
  minutes: 22,
  screens: [
    {
      type: "hook",
      messages: ["A greenhouse fan should switch on if it is too hot AND the door is closed, OR if the humidity is too high."],
      question: {
        kind: "mcq",
        id: "logic-circuits.gates",
        question: "How many gates does this need, as written?",
        options: [
          { text: "Two: an AND gate for hot and door closed, then an OR gate with humidity", correct: true, feedback: "Yes. Each AND/OR in the statement is one gate." },
          { text: "One", feedback: "There are two operations: AND and OR." },
          { text: "Three", feedback: "Count the operators: AND, OR." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Turn a statement into a **logic expression**: give each input a letter and use AND, OR, NOT, NAND, NOR, XOR, with brackets to show the order. If T = too hot, D = door closed and H = humidity high: **X = (T AND D) OR H**.",
        "Then draw the **logic circuit**: one gate for each operator, in the order the brackets give, wired from inputs on the left to the output X on the right. Circuits must be drawn for the statement given, without simplifying. Exam circuits have at most three inputs and one output.",
      ],
    },
    {
      type: "visual",
      visual: "logic-circuit",
      caption: "Pick a circuit and switch the inputs. Each wire shows its value; the truth table highlights the current row.",
    },
    {
      type: "chat",
      messages: [
        "To complete a **truth table** for X = (A AND B) OR NOT C: list all 8 input combinations (000 to 111), work out each part in a working column, then the output.",
        "| A | B | C | A AND B | NOT C | X |\n|---|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 1 | 1 |\n| 0 | 0 | 1 | 0 | 0 | 0 |\n| 0 | 1 | 0 | 0 | 1 | 1 |\n| 0 | 1 | 1 | 0 | 0 | 0 |\n| 1 | 0 | 0 | 0 | 1 | 1 |\n| 1 | 0 | 1 | 0 | 0 | 0 |\n| 1 | 1 | 0 | 1 | 1 | 1 |\n| 1 | 1 | 1 | 1 | 0 | 1 |",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "logic-circuits.row",
        question: "For X = (A OR B) AND NOT C, what is X when A = 1, B = 0, C = 1?",
        options: [
          { text: "0", correct: true, feedback: "Yes: A OR B = 1, NOT C = 0, and 1 AND 0 = 0." },
          { text: "1", feedback: "NOT C is 0 when C = 1, so the AND gives 0." },
          { text: "It can't be worked out", feedback: "Work out each part, then combine them." },
        ],
      },
    },
    {
      type: "name-it",
      term: "From a truth table",
      statement: "To write an expression from a truth table, find each row where the output is 1, write that row as inputs joined by AND (with NOT for each 0), and join the rows with OR. Example: X is 1 only in rows 0 1 and 1 0, so X = (NOT A AND B) OR (A AND NOT B), which is A XOR B.",
    },
    {
      type: "trap",
      messages: ["A student writes the expression for the hook's fan as X = T AND D OR H, without brackets, and another student draws the OR gate first."],
      question: {
        kind: "mcq",
        id: "logic-circuits.brackets",
        question: "Why do brackets matter?",
        options: [
          { text: "T AND (D OR H) is a different circuit: the brackets fix which gate's output feeds which", correct: true, feedback: "Yes. With T = 0, D = 0, H = 1: (T AND D) OR H = 1 but T AND (D OR H) = 0." },
          { text: "They don't: the order never changes the output", feedback: "Try T = 0, D = 0, H = 1 both ways." },
          { text: "Brackets aren't allowed in logic expressions", feedback: "They're needed to show the order." },
          { text: "OR is always done first", feedback: "Use brackets rather than relying on an order." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write a logic expression for: \"The pump P is on if the water level L is low and the tank T is not empty, or if the manual switch M is on.\"",
      steps: [
        "Inputs: L (level low = 1), T (tank empty = 1), M (manual switch on = 1).",
        "\"Level low and tank not empty\": L AND NOT T.",
        "\"Or manual switch on\": combine with OR M, using brackets.",
      ],
      answer: "P = (L AND NOT T) OR M",
    },
    {
      type: "explain-it",
      id: "logic-circuits.teach",
      prompt: "Teach it: explain how to draw a logic circuit from the expression X = NOT (A OR B) AND C.",
      modelAnswer:
        "Work from the inside of the brackets out. First an OR gate takes inputs A and B. Its output goes into a NOT gate, giving NOT (A OR B); this could also be drawn as a NOR gate, but circuits should be drawn as the expression is written. Then an AND gate takes the output of the NOT gate and input C, and its output is X. Inputs are on the left, the output on the right, and every gate has two inputs except NOT, which has one.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "logic-circuits.exam-expr",
          question: "\"The light L comes on if switch A is on and switch B is off.\" Which expression is correct?",
          options: [
            { text: "L = A AND NOT B", correct: true, feedback: "Yes." },
            { text: "L = A OR NOT B", feedback: "\"and\" means AND." },
            { text: "L = NOT (A AND B)", feedback: "That's 1 for most inputs, including both off." },
            { text: "L = A AND B", feedback: "B must be off: NOT B." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "logic-circuits.exam-describe",
          question: "Describe the logic circuit for X = (A XOR B) AND C. [2]",
          modelAnswer: "An XOR gate with inputs A and B.\nAn AND gate with inputs from the XOR output and C, giving output X.",
        },
        {
          format: "structured",
          kind: "written",
          id: "logic-circuits.exam-count",
          question: "For X = (A AND B) OR NOT C, state how many rows of the truth table give X = 1, and give one of them. [2]",
          modelAnswer: "5 rows give X = 1.\nFor example A = 0, B = 0, C = 0 (or any row with C = 0, or A = 1, B = 1, C = 1).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Logic expression", meaning: "A statement of a circuit's output using inputs and AND, OR, NOT, NAND, NOR, XOR, with brackets, e.g. X = (A AND B) OR C." },
        { term: "Logic circuit", meaning: "Gates connected so that inputs produce the required output." },
      ],
      points: [
        "Statement → expression: one letter per input; one operator per gate; brackets for order.",
        "Expression → circuit: work from inside the brackets out; draw as written, without simplifying.",
        "Truth table: 8 rows for 3 inputs; use working columns for each gate.",
        "Truth table → expression: AND each row with output 1 (NOT for 0s), then OR the rows.",
      ],
      mistakes: ["Don't drop brackets: they decide which gate feeds which."],
      examTips: ["Add working columns (e.g. A AND B, NOT C) to a truth table to avoid mistakes."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "logic-circuits.p-desc-circuit",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the logic circuit shown.",
      "modelAnswer": "Inputs A and B go into an AND gate.\nInput C goes into a NOT gate.\nThe outputs of the AND and NOT gates go into an OR gate, which gives X.",
      "figure": {
        "alt": "Logic circuit: inputs A and B go into an AND gate; input C goes into a NOT gate; the outputs of the AND gate and the NOT gate go into an OR gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 98,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  60,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  60,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  73.0,
                  60,
                  73.0
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  77.0
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    127.0,
                    23.0
                  ],
                  [
                    127.0,
                    41.1
                  ],
                  [
                    154.0,
                    41.1
                  ]
                ]
              },
              {
                "poly": [
                  [
                    100,
                    73.0
                  ],
                  [
                    127.0,
                    73.0
                  ],
                  [
                    127.0,
                    54.9
                  ],
                  [
                    154.0,
                    54.9
                  ]
                ]
              },
              {
                "gate": "AND",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "NOT",
                "at": [
                  60,
                  58
                ]
              },
              {
                "gate": "OR",
                "at": [
                  150,
                  33
                ]
              },
              {
                "line": [
                  190,
                  48.0,
                  224,
                  48.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  52.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "form": "descriptive"
    },
    {
      "id": "logic-circuits.p-t-two",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the truth table for X = A AND NOT B.",
      "columns": [
        "A",
        "B",
        "X"
      ],
      "rows": [
        [
          "0",
          "0",
          null
        ],
        [
          "0",
          "1",
          null
        ],
        [
          "1",
          "0",
          null
        ],
        [
          "1",
          "1",
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "0"
        ],
        [
          "0",
          "1",
          "0"
        ],
        [
          "1",
          "0",
          "1"
        ],
        [
          "1",
          "1",
          "0"
        ]
      ],
      "explanation": "X is 1 only when A is 1 and B is 0.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "marks": 2
    },
    {
      "id": "logic-circuits.p-t-circuit",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the truth table for the logic circuit.",
      "columns": [
        "A",
        "B",
        "X"
      ],
      "rows": [
        [
          "0",
          "0",
          null
        ],
        [
          "0",
          "1",
          null
        ],
        [
          "1",
          "0",
          null
        ],
        [
          "1",
          "1",
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "1"
        ],
        [
          "0",
          "1",
          "0"
        ],
        [
          "1",
          "0",
          "0"
        ],
        [
          "1",
          "1",
          "0"
        ]
      ],
      "explanation": "The circuit is a single NOR gate: 1 only when both inputs are 0.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "figure": {
        "alt": "Logic circuit: inputs A and B go into a NOR gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 140,
            "h": 46,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  64.0,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  64.0,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "gate": "NOR",
                "at": [
                  60,
                  8
                ]
              },
              {
                "line": [
                  100,
                  23.0,
                  124,
                  23.0
                ]
              },
              {
                "text": "X",
                "at": [
                  132,
                  27.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "marks": 2
    },
    {
      "id": "logic-circuits.p-e-statement",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "A light L is on when switch A is on and switch B is on. Write a logic expression for L (write it as X = …).",
      "fields": [
        {
          "answers": [
            "A AND B"
          ],
          "format": "logic",
          "label": "X ="
        }
      ],
      "explanation": "Both switches must be on: X = A AND B.",
      "form": "code"
    },
    {
      "id": "logic-circuits.p-e-circuit",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Write the logic expression for the logic circuit.",
      "fields": [
        {
          "answers": [
            "(A AND B) OR NOT C"
          ],
          "format": "logic",
          "label": "X ="
        }
      ],
      "explanation": "X = (A AND B) OR NOT C.",
      "form": "code",
      "figure": {
        "alt": "Logic circuit: inputs A and B go into an AND gate; input C goes into a NOT gate; the outputs of the AND gate and the NOT gate go into an OR gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 98,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  60,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  60,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  73.0,
                  60,
                  73.0
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  77.0
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    127.0,
                    23.0
                  ],
                  [
                    127.0,
                    41.1
                  ],
                  [
                    154.0,
                    41.1
                  ]
                ]
              },
              {
                "poly": [
                  [
                    100,
                    73.0
                  ],
                  [
                    127.0,
                    73.0
                  ],
                  [
                    127.0,
                    54.9
                  ],
                  [
                    154.0,
                    54.9
                  ]
                ]
              },
              {
                "gate": "AND",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "NOT",
                "at": [
                  60,
                  58
                ]
              },
              {
                "gate": "OR",
                "at": [
                  150,
                  33
                ]
              },
              {
                "line": [
                  190,
                  48.0,
                  224,
                  48.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  52.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "logic-circuits.p-e-not",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "A fan F is on when the temperature sensor T is on and the window sensor W is NOT on. Write a logic expression (as X = …), using T and W.",
      "fields": [
        {
          "answers": [
            "T AND NOT W"
          ],
          "format": "logic",
          "label": "X ="
        }
      ],
      "explanation": "X = T AND NOT W.",
      "form": "code"
    },
    {
      "id": "logic-circuits.p-st-alarm",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A greenhouse alarm X sounds when the temperature is too high (T = 1) or the door is open (D = 1).",
      "parts": [
        {
          "kind": "typed",
          "id": "logic-circuits.p-st-alarm-1",
          "question": "Write the logic expression for X.",
          "fields": [
            {
              "answers": [
                "T OR D"
              ],
              "format": "logic",
              "label": "X ="
            }
          ],
          "explanation": "X = T OR D.",
          "marks": 1
        },
        {
          "kind": "trace",
          "id": "logic-circuits.p-st-alarm-2",
          "question": "Complete the truth table.",
          "columns": [
            "T",
            "D",
            "X"
          ],
          "rows": [
            [
              "0",
              "0",
              null
            ],
            [
              "0",
              "1",
              null
            ],
            [
              "1",
              "0",
              null
            ],
            [
              "1",
              "1",
              null
            ]
          ],
          "answer": [
            [
              "0",
              "0",
              "0"
            ],
            [
              "0",
              "1",
              "1"
            ],
            [
              "1",
              "0",
              "1"
            ],
            [
              "1",
              "1",
              "1"
            ]
          ],
          "explanation": "X is 0 only when T and D are both 0.",
          "markBy": "cells",
          "perMark": 2,
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "logic-circuits.p-st-alarm-3",
          "question": "Which single gate is needed?",
          "options": [
            {
              "text": "XOR",
              "feedback": "XOR would be 0 if both happen."
            },
            {
              "text": "NOT",
              "feedback": "NOT has one input."
            },
            {
              "text": "OR",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "AND",
              "feedback": "AND would need both."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "logic-circuits.p-rows3",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many rows does the truth table for a three-input circuit have?",
      "options": [
        {
          "text": "9",
          "feedback": "It's 2³, not 3²."
        },
        {
          "text": "8",
          "correct": true,
          "feedback": "Yes: 2 × 2 × 2."
        },
        {
          "text": "3",
          "feedback": "That's the number of inputs."
        },
        {
          "text": "6",
          "feedback": "Each input doubles the rows: 8."
        }
      ]
    },
    {
      "id": "logic-circuits.p-which-circuit",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which circuit matches X = (A OR B) AND NOT C?",
      "options": [
        {
          "text": "(a)",
          "feedback": "That's (A AND B) OR NOT C."
        },
        {
          "text": "(d)",
          "feedback": "That's (A NAND B) OR C."
        },
        {
          "text": "(b)",
          "correct": true,
          "feedback": "Yes: OR then AND, with NOT C."
        },
        {
          "text": "(c)",
          "feedback": "That's (A XOR B) AND C."
        }
      ],
      "figure": {
        "alt": "Four logic circuits, each with inputs A, B and C and output X. (a) A and B into an AND gate; C into a NOT gate; both into an OR gate. (b) A and B into an OR gate; C into a NOT gate; both into an AND gate. (c) A and B into an XOR gate; its output and C into an AND gate. (d) A and B into a NAND gate; its output and C into an OR gate.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 98,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  60,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  60,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  73.0,
                  60,
                  73.0
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  77.0
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    127.0,
                    23.0
                  ],
                  [
                    127.0,
                    41.1
                  ],
                  [
                    154.0,
                    41.1
                  ]
                ]
              },
              {
                "poly": [
                  [
                    100,
                    73.0
                  ],
                  [
                    127.0,
                    73.0
                  ],
                  [
                    127.0,
                    54.9
                  ],
                  [
                    154.0,
                    54.9
                  ]
                ]
              },
              {
                "gate": "AND",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "NOT",
                "at": [
                  60,
                  58
                ]
              },
              {
                "gate": "OR",
                "at": [
                  150,
                  33
                ]
              },
              {
                "line": [
                  190,
                  48.0,
                  224,
                  48.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  52.0
                ],
                "anchor": "middle"
              }
            ]
          },
          {
            "type": "scene",
            "w": 240,
            "h": 98,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  64.0,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  64.0,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  73.0,
                  60,
                  73.0
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  77.0
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    125.0,
                    23.0
                  ],
                  [
                    125.0,
                    41.1
                  ],
                  [
                    150,
                    41.1
                  ]
                ]
              },
              {
                "poly": [
                  [
                    100,
                    73.0
                  ],
                  [
                    125.0,
                    73.0
                  ],
                  [
                    125.0,
                    54.9
                  ],
                  [
                    150,
                    54.9
                  ]
                ]
              },
              {
                "gate": "OR",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "NOT",
                "at": [
                  60,
                  58
                ]
              },
              {
                "gate": "AND",
                "at": [
                  150,
                  33
                ]
              },
              {
                "line": [
                  190,
                  48.0,
                  224,
                  48.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  52.0
                ],
                "anchor": "middle"
              }
            ]
          },
          {
            "type": "scene",
            "w": 240,
            "h": 72,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  63.2,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  63.2,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    125.0,
                    23.0
                  ],
                  [
                    125.0,
                    38.1
                  ],
                  [
                    150,
                    38.1
                  ]
                ]
              },
              {
                "line": [
                  18,
                  51.9,
                  150,
                  51.9
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  55.9
                ],
                "anchor": "middle"
              },
              {
                "gate": "XOR",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "AND",
                "at": [
                  150,
                  30
                ]
              },
              {
                "line": [
                  190,
                  45.0,
                  224,
                  45.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  49.0
                ],
                "anchor": "middle"
              }
            ]
          },
          {
            "type": "scene",
            "w": 240,
            "h": 72,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  60,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  60,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    127.0,
                    23.0
                  ],
                  [
                    127.0,
                    38.1
                  ],
                  [
                    154.0,
                    38.1
                  ]
                ]
              },
              {
                "line": [
                  18,
                  51.9,
                  154.0,
                  51.9
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  55.9
                ],
                "anchor": "middle"
              },
              {
                "gate": "NAND",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "OR",
                "at": [
                  150,
                  30
                ]
              },
              {
                "line": [
                  190,
                  45.0,
                  224,
                  45.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  49.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "logic-circuits.p-row-eval",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "For X = (A XOR B) AND C, what is X when A = 1, B = 1, C = 1?",
      "options": [
        {
          "text": "1",
          "feedback": "1 XOR 1 is 0."
        },
        {
          "text": "0",
          "correct": true,
          "feedback": "Yes. A XOR B = 0, so the AND gives 0."
        },
        {
          "text": "2",
          "feedback": "Outputs are 0 or 1."
        },
        {
          "text": "It can't be worked out",
          "feedback": "Work out the XOR first."
        }
      ]
    },
    {
      "id": "logic-circuits.p-short-order",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why brackets are needed in the expression (A AND B) OR C.",
      "modelAnswer": "They show that A AND B is worked out first and then ORed with C.\nWithout them it could be read as A AND (B OR C), which is a different circuit.",
      "form": "short"
    },
    {
      "id": "logic-circuits.p-desc-from-tt",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how to write a logic expression from a truth table.",
      "modelAnswer": "Find each row where the output is 1.\nWrite each such row as its inputs joined with AND, using NOT for any input that is 0.\nJoin these row expressions together with OR.",
      "form": "descriptive"
    },
    {
      "id": "logic-circuits.p-g-rows",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "For X = (A AND B) OR NOT C, tick (✓) the output for each row.",
      "columns": [
        "0",
        "1"
      ],
      "rows": [
        {
          "label": "A = 0, B = 0, C = 0",
          "answer": [
            1
          ]
        },
        {
          "label": "A = 0, B = 1, C = 1",
          "answer": [
            0
          ]
        },
        {
          "label": "A = 1, B = 1, C = 1",
          "answer": [
            1
          ]
        },
        {
          "label": "A = 1, B = 0, C = 1",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "NOT C is 1 when C = 0, giving 1. With C = 1, X is 1 only when A and B are both 1.",
      "form": "table"
    },
    {
      "id": "logic-circuits.p-t-and-ornot",
      "kind": "trace",
      "level": "average",
      "question": "Complete the truth table for the logic circuit.",
      "columns": [
        "A",
        "B",
        "C",
        "X"
      ],
      "rows": [
        [
          "0",
          "0",
          "0",
          null
        ],
        [
          "0",
          "0",
          "1",
          null
        ],
        [
          "0",
          "1",
          "0",
          null
        ],
        [
          "0",
          "1",
          "1",
          null
        ],
        [
          "1",
          "0",
          "0",
          null
        ],
        [
          "1",
          "0",
          "1",
          null
        ],
        [
          "1",
          "1",
          "0",
          null
        ],
        [
          "1",
          "1",
          "1",
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "0",
          "1"
        ],
        [
          "0",
          "0",
          "1",
          "0"
        ],
        [
          "0",
          "1",
          "0",
          "1"
        ],
        [
          "0",
          "1",
          "1",
          "0"
        ],
        [
          "1",
          "0",
          "0",
          "1"
        ],
        [
          "1",
          "0",
          "1",
          "0"
        ],
        [
          "1",
          "1",
          "0",
          "1"
        ],
        [
          "1",
          "1",
          "1",
          "1"
        ]
      ],
      "explanation": "X = (A AND B) OR NOT C: 1 whenever C = 0, and also for A = 1, B = 1, C = 1.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "figure": {
        "alt": "Logic circuit: inputs A and B go into an AND gate; input C goes into a NOT gate; the outputs of the AND gate and the NOT gate go into an OR gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 98,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  60,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  60,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  73.0,
                  60,
                  73.0
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  77.0
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    127.0,
                    23.0
                  ],
                  [
                    127.0,
                    41.1
                  ],
                  [
                    154.0,
                    41.1
                  ]
                ]
              },
              {
                "poly": [
                  [
                    100,
                    73.0
                  ],
                  [
                    127.0,
                    73.0
                  ],
                  [
                    127.0,
                    54.9
                  ],
                  [
                    154.0,
                    54.9
                  ]
                ]
              },
              {
                "gate": "AND",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "NOT",
                "at": [
                  60,
                  58
                ]
              },
              {
                "gate": "OR",
                "at": [
                  150,
                  33
                ]
              },
              {
                "line": [
                  190,
                  48.0,
                  224,
                  48.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  52.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "marks": 4
    },
    {
      "id": "logic-circuits.p-t-xor-and",
      "kind": "trace",
      "level": "average",
      "question": "Complete the truth table for the logic circuit.",
      "columns": [
        "A",
        "B",
        "C",
        "X"
      ],
      "rows": [
        [
          "0",
          "0",
          "0",
          null
        ],
        [
          "0",
          "0",
          "1",
          null
        ],
        [
          "0",
          "1",
          "0",
          null
        ],
        [
          "0",
          "1",
          "1",
          null
        ],
        [
          "1",
          "0",
          "0",
          null
        ],
        [
          "1",
          "0",
          "1",
          null
        ],
        [
          "1",
          "1",
          "0",
          null
        ],
        [
          "1",
          "1",
          "1",
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "0",
          "0"
        ],
        [
          "0",
          "0",
          "1",
          "0"
        ],
        [
          "0",
          "1",
          "0",
          "0"
        ],
        [
          "0",
          "1",
          "1",
          "1"
        ],
        [
          "1",
          "0",
          "0",
          "0"
        ],
        [
          "1",
          "0",
          "1",
          "1"
        ],
        [
          "1",
          "1",
          "0",
          "0"
        ],
        [
          "1",
          "1",
          "1",
          "0"
        ]
      ],
      "explanation": "X = (A XOR B) AND C: 1 only when C = 1 and A and B are different (rows 011 and 101).",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "figure": {
        "alt": "Logic circuit: inputs A and B go into an XOR gate; its output and input C go into an AND gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 72,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  63.2,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  63.2,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    125.0,
                    23.0
                  ],
                  [
                    125.0,
                    38.1
                  ],
                  [
                    150,
                    38.1
                  ]
                ]
              },
              {
                "line": [
                  18,
                  51.9,
                  150,
                  51.9
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  55.9
                ],
                "anchor": "middle"
              },
              {
                "gate": "XOR",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "AND",
                "at": [
                  150,
                  30
                ]
              },
              {
                "line": [
                  190,
                  45.0,
                  224,
                  45.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  49.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "marks": 4
    },
    {
      "id": "logic-circuits.p-t-expr",
      "kind": "trace",
      "level": "average",
      "question": "Complete the truth table for X = (A OR B) AND NOT C.",
      "columns": [
        "A",
        "B",
        "C",
        "X"
      ],
      "rows": [
        [
          "0",
          "0",
          "0",
          null
        ],
        [
          "0",
          "0",
          "1",
          null
        ],
        [
          "0",
          "1",
          "0",
          null
        ],
        [
          "0",
          "1",
          "1",
          null
        ],
        [
          "1",
          "0",
          "0",
          null
        ],
        [
          "1",
          "0",
          "1",
          null
        ],
        [
          "1",
          "1",
          "0",
          null
        ],
        [
          "1",
          "1",
          "1",
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "0",
          "0"
        ],
        [
          "0",
          "0",
          "1",
          "0"
        ],
        [
          "0",
          "1",
          "0",
          "1"
        ],
        [
          "0",
          "1",
          "1",
          "0"
        ],
        [
          "1",
          "0",
          "0",
          "1"
        ],
        [
          "1",
          "0",
          "1",
          "0"
        ],
        [
          "1",
          "1",
          "0",
          "1"
        ],
        [
          "1",
          "1",
          "1",
          "0"
        ]
      ],
      "explanation": "1 when C = 0 and at least one of A and B is 1: rows 010, 100, 110.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "marks": 4
    },
    {
      "id": "logic-circuits.p-t-statement",
      "kind": "trace",
      "level": "average",
      "question": "A buzzer X sounds when the seat belt is not fastened (S = 0) and the engine is on (E = 1), or when the door is open (D = 1). Complete the truth table.",
      "columns": [
        "S",
        "E",
        "D",
        "X"
      ],
      "rows": [
        [
          "0",
          "0",
          "0",
          null
        ],
        [
          "0",
          "0",
          "1",
          null
        ],
        [
          "0",
          "1",
          "0",
          null
        ],
        [
          "0",
          "1",
          "1",
          null
        ],
        [
          "1",
          "0",
          "0",
          null
        ],
        [
          "1",
          "0",
          "1",
          null
        ],
        [
          "1",
          "1",
          "0",
          null
        ],
        [
          "1",
          "1",
          "1",
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "0",
          "0"
        ],
        [
          "0",
          "0",
          "1",
          "1"
        ],
        [
          "0",
          "1",
          "0",
          "1"
        ],
        [
          "0",
          "1",
          "1",
          "1"
        ],
        [
          "1",
          "0",
          "0",
          "0"
        ],
        [
          "1",
          "0",
          "1",
          "1"
        ],
        [
          "1",
          "1",
          "0",
          "0"
        ],
        [
          "1",
          "1",
          "1",
          "1"
        ]
      ],
      "explanation": "X = (NOT S AND E) OR D: every row with D = 1, plus S = 0, E = 1, D = 0.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "marks": 4
    },
    {
      "id": "logic-circuits.p-e-circuit-b",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write the logic expression for the logic circuit.",
      "fields": [
        {
          "answers": [
            "(A XOR B) AND C"
          ],
          "format": "logic",
          "label": "X ="
        }
      ],
      "explanation": "X = (A XOR B) AND C.",
      "form": "code",
      "figure": {
        "alt": "Logic circuit: inputs A and B go into an XOR gate; its output and input C go into an AND gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 72,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  63.2,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  63.2,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    125.0,
                    23.0
                  ],
                  [
                    125.0,
                    38.1
                  ],
                  [
                    150,
                    38.1
                  ]
                ]
              },
              {
                "line": [
                  18,
                  51.9,
                  150,
                  51.9
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  55.9
                ],
                "anchor": "middle"
              },
              {
                "gate": "XOR",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "AND",
                "at": [
                  150,
                  30
                ]
              },
              {
                "line": [
                  190,
                  45.0,
                  224,
                  45.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  49.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "logic-circuits.p-e-statement-b",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "A pump P switches on when the water level is low (L = 1) and the tank is not empty (T = 0), or when the manual switch is on (M = 1). Write the logic expression (as X = …), using L, T and M.",
      "fields": [
        {
          "answers": [
            "(L AND NOT T) OR M"
          ],
          "format": "logic",
          "label": "X ="
        }
      ],
      "explanation": "X = (L AND NOT T) OR M.",
      "form": "code"
    },
    {
      "id": "logic-circuits.p-e-table",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "A truth table has inputs A and B, and X = 1 only in the rows A = 0, B = 1 and A = 1, B = 0. Write a logic expression for X.",
      "fields": [
        {
          "answers": [
            "A XOR B"
          ],
          "format": "logic",
          "label": "X ="
        }
      ],
      "explanation": "X is 1 when the inputs are different: X = A XOR B (or (NOT A AND B) OR (A AND NOT B)).",
      "form": "code"
    },
    {
      "id": "logic-circuits.p-st-security",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A security light X comes on when it is dark (D = 1) and movement is detected (M = 1), or when the test switch is on (S = 1).",
      "parts": [
        {
          "kind": "typed",
          "id": "logic-circuits.p-st-security-1",
          "question": "Write the logic expression for X.",
          "fields": [
            {
              "answers": [
                "(D AND M) OR S"
              ],
              "format": "logic",
              "label": "X ="
            }
          ],
          "explanation": "X = (D AND M) OR S.",
          "marks": 1
        },
        {
          "kind": "trace",
          "id": "logic-circuits.p-st-security-2",
          "question": "Complete the truth table.",
          "columns": [
            "D",
            "M",
            "S",
            "X"
          ],
          "rows": [
            [
              "0",
              "0",
              "0",
              null
            ],
            [
              "0",
              "0",
              "1",
              null
            ],
            [
              "0",
              "1",
              "0",
              null
            ],
            [
              "0",
              "1",
              "1",
              null
            ],
            [
              "1",
              "0",
              "0",
              null
            ],
            [
              "1",
              "0",
              "1",
              null
            ],
            [
              "1",
              "1",
              "0",
              null
            ],
            [
              "1",
              "1",
              "1",
              null
            ]
          ],
          "answer": [
            [
              "0",
              "0",
              "0",
              "0"
            ],
            [
              "0",
              "0",
              "1",
              "1"
            ],
            [
              "0",
              "1",
              "0",
              "0"
            ],
            [
              "0",
              "1",
              "1",
              "1"
            ],
            [
              "1",
              "0",
              "0",
              "0"
            ],
            [
              "1",
              "0",
              "1",
              "1"
            ],
            [
              "1",
              "1",
              "0",
              "1"
            ],
            [
              "1",
              "1",
              "1",
              "1"
            ]
          ],
          "explanation": "X is 1 for every row with S = 1, and for D = 1, M = 1.",
          "markBy": "cells",
          "perMark": 2,
          "marks": 4
        },
        {
          "kind": "written",
          "id": "logic-circuits.p-st-security-3",
          "question": "Describe the logic circuit for X.",
          "modelAnswer": "D and M go into an AND gate.\nThe AND output and S go into an OR gate, whose output is X.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "logic-circuits.p-count-ones",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many rows of the truth table for X = NOT (A OR B) AND C give X = 1?",
      "options": [
        {
          "text": "0",
          "feedback": "Row 001 gives 1."
        },
        {
          "text": "4",
          "feedback": "C must also be 1."
        },
        {
          "text": "3",
          "feedback": "NOT (A OR B) is 1 only when A and B are both 0."
        },
        {
          "text": "1",
          "correct": true,
          "feedback": "Yes: only A = 0, B = 0, C = 1."
        }
      ]
    },
    {
      "id": "logic-circuits.p-equivalent",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which expression gives the same truth table as NOT (A AND B)?",
      "options": [
        {
          "text": "NOT A AND NOT B",
          "feedback": "That equals NOR."
        },
        {
          "text": "A XOR B",
          "feedback": "XOR is 0 when both are 0; NAND gives 1."
        },
        {
          "text": "A NOR B",
          "feedback": "NOR is NOT OR."
        },
        {
          "text": "A NAND B",
          "correct": true,
          "feedback": "Yes. NAND is NOT AND."
        }
      ]
    },
    {
      "id": "logic-circuits.p-from-tt",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 3-input truth table has X = 1 only in row A = 1, B = 0, C = 1. Which expression fits?",
      "options": [
        {
          "text": "NOT A AND B AND NOT C",
          "feedback": "That's row 010."
        },
        {
          "text": "A OR NOT B OR C",
          "feedback": "OR gives 1 in many rows."
        },
        {
          "text": "A AND NOT B AND C",
          "correct": true,
          "feedback": "Yes. Each input appears, with NOT for the 0."
        },
        {
          "text": "A AND B AND C",
          "feedback": "B must be 0."
        }
      ]
    },
    {
      "id": "logic-circuits.p-def-expr",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a logic expression.",
      "modelAnswer": "A way of writing a logic circuit's output in terms of its inputs and logic operators, e.g. X = (A AND B) OR C.",
      "form": "definition"
    },
    {
      "id": "logic-circuits.p-short-not-simplify",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A student is asked to draw the circuit for X = NOT (A OR B) and draws a single NOR gate. Explain why this may not get the marks, even though the truth table is the same.",
      "modelAnswer": "Circuits must be drawn for the expression as given, without simplifying.\nSo it should be an OR gate followed by a NOT gate.",
      "form": "short"
    },
    {
      "id": "logic-circuits.p-desc-design",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A machine M runs when the guard is closed (G = 1) and either the start button is pressed (S = 1) or the timer is on (T = 1), but never when the emergency stop is pressed (E = 1). Explain how to design the logic expression, and write it.",
      "modelAnswer": "The start button or the timer is needed: (S OR T).\nThe guard must also be closed: G AND (S OR T).\nThe emergency stop must not be pressed: AND NOT E.\nM = (G AND (S OR T)) AND NOT E.",
      "form": "descriptive"
    },
    {
      "id": "logic-circuits.p-g-check",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "For X = NOT A OR (B NOR C), tick (✓) the output for each row.",
      "columns": [
        "0",
        "1"
      ],
      "rows": [
        {
          "label": "A = 0, B = 1, C = 1",
          "answer": [
            1
          ]
        },
        {
          "label": "A = 1, B = 0, C = 0",
          "answer": [
            1
          ]
        },
        {
          "label": "A = 1, B = 1, C = 0",
          "answer": [
            0
          ]
        },
        {
          "label": "A = 1, B = 0, C = 1",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "NOT A is 1 when A = 0. With A = 1, X is 1 only when B NOR C is 1, i.e. B = 0 and C = 0.",
      "form": "table"
    },
    {
      "id": "logic-circuits.p-g-same",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) whether each pair of expressions always gives the same output.",
      "columns": [
        "Same",
        "Different"
      ],
      "rows": [
        {
          "label": "NOT (A OR B) and A NOR B",
          "answer": [
            0
          ]
        },
        {
          "label": "NOT (A AND B) and NOT A AND NOT B",
          "answer": [
            1
          ]
        },
        {
          "label": "A XOR B and (A OR B) AND NOT (A AND B)",
          "answer": [
            0
          ]
        },
        {
          "label": "A NAND B and A NOR B",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "NOR is NOT OR. NOT A AND NOT B equals NOR, not NAND. XOR is 'OR but not both'. NAND and NOR differ when one input is 1.",
      "form": "table"
    },
    {
      "id": "logic-circuits.p-t-nor-and",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the truth table for the logic circuit.",
      "columns": [
        "A",
        "B",
        "C",
        "X"
      ],
      "rows": [
        [
          "0",
          "0",
          "0",
          null
        ],
        [
          "0",
          "0",
          "1",
          null
        ],
        [
          "0",
          "1",
          "0",
          null
        ],
        [
          "0",
          "1",
          "1",
          null
        ],
        [
          "1",
          "0",
          "0",
          null
        ],
        [
          "1",
          "0",
          "1",
          null
        ],
        [
          "1",
          "1",
          "0",
          null
        ],
        [
          "1",
          "1",
          "1",
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "0",
          "0"
        ],
        [
          "0",
          "0",
          "1",
          "1"
        ],
        [
          "0",
          "1",
          "0",
          "0"
        ],
        [
          "0",
          "1",
          "1",
          "0"
        ],
        [
          "1",
          "0",
          "0",
          "0"
        ],
        [
          "1",
          "0",
          "1",
          "0"
        ],
        [
          "1",
          "1",
          "0",
          "0"
        ],
        [
          "1",
          "1",
          "1",
          "0"
        ]
      ],
      "explanation": "X = NOT (A OR B) AND C: 1 only for A = 0, B = 0, C = 1.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "figure": {
        "alt": "Logic circuit: inputs A and B go into an OR gate, then a NOT gate; the NOT output and input C go into an AND gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 70,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  54.0,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  54.0,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    90,
                    23.0
                  ],
                  [
                    100.0,
                    23.0
                  ],
                  [
                    100.0,
                    23.0
                  ],
                  [
                    110,
                    23.0
                  ]
                ]
              },
              {
                "poly": [
                  [
                    150,
                    23.0
                  ],
                  [
                    165.0,
                    23.0
                  ],
                  [
                    165.0,
                    36.1
                  ],
                  [
                    180,
                    36.1
                  ]
                ]
              },
              {
                "line": [
                  18,
                  49.9,
                  180,
                  49.9
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  53.9
                ],
                "anchor": "middle"
              },
              {
                "gate": "OR",
                "at": [
                  50,
                  8
                ]
              },
              {
                "gate": "NOT",
                "at": [
                  110,
                  8
                ]
              },
              {
                "gate": "AND",
                "at": [
                  180,
                  28
                ]
              },
              {
                "line": [
                  220,
                  43.0,
                  244,
                  43.0
                ]
              },
              {
                "text": "X",
                "at": [
                  252,
                  47.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "marks": 4
    },
    {
      "id": "logic-circuits.p-t-nota-nor",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the truth table for the logic circuit.",
      "columns": [
        "A",
        "B",
        "C",
        "X"
      ],
      "rows": [
        [
          "0",
          "0",
          "0",
          null
        ],
        [
          "0",
          "0",
          "1",
          null
        ],
        [
          "0",
          "1",
          "0",
          null
        ],
        [
          "0",
          "1",
          "1",
          null
        ],
        [
          "1",
          "0",
          "0",
          null
        ],
        [
          "1",
          "0",
          "1",
          null
        ],
        [
          "1",
          "1",
          "0",
          null
        ],
        [
          "1",
          "1",
          "1",
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "0",
          "1"
        ],
        [
          "0",
          "0",
          "1",
          "1"
        ],
        [
          "0",
          "1",
          "0",
          "1"
        ],
        [
          "0",
          "1",
          "1",
          "1"
        ],
        [
          "1",
          "0",
          "0",
          "1"
        ],
        [
          "1",
          "0",
          "1",
          "0"
        ],
        [
          "1",
          "1",
          "0",
          "0"
        ],
        [
          "1",
          "1",
          "1",
          "0"
        ]
      ],
      "explanation": "X = NOT A OR (B NOR C): every row with A = 0, plus A = 1, B = 0, C = 0.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "figure": {
        "alt": "Logic circuit: input A goes into a NOT gate; inputs B and C go into a NOR gate; the NOT output and NOR output go into an OR gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 98,
            "items": [
              {
                "line": [
                  18,
                  23.0,
                  60,
                  23.0
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  27.0
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  66.1,
                  64.0,
                  66.1
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  70.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  79.9,
                  64.0,
                  79.9
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  83.9
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    127.0,
                    23.0
                  ],
                  [
                    127.0,
                    41.1
                  ],
                  [
                    154.0,
                    41.1
                  ]
                ]
              },
              {
                "poly": [
                  [
                    100,
                    73.0
                  ],
                  [
                    127.0,
                    73.0
                  ],
                  [
                    127.0,
                    54.9
                  ],
                  [
                    154.0,
                    54.9
                  ]
                ]
              },
              {
                "gate": "NOT",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "NOR",
                "at": [
                  60,
                  58
                ]
              },
              {
                "gate": "OR",
                "at": [
                  150,
                  33
                ]
              },
              {
                "line": [
                  190,
                  48.0,
                  224,
                  48.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  52.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "marks": 4
    },
    {
      "id": "logic-circuits.p-t-xor3",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the truth table for the logic circuit.",
      "columns": [
        "A",
        "B",
        "C",
        "X"
      ],
      "rows": [
        [
          "0",
          "0",
          "0",
          null
        ],
        [
          "0",
          "0",
          "1",
          null
        ],
        [
          "0",
          "1",
          "0",
          null
        ],
        [
          "0",
          "1",
          "1",
          null
        ],
        [
          "1",
          "0",
          "0",
          null
        ],
        [
          "1",
          "0",
          "1",
          null
        ],
        [
          "1",
          "1",
          "0",
          null
        ],
        [
          "1",
          "1",
          "1",
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "0",
          "1"
        ],
        [
          "0",
          "0",
          "1",
          "0"
        ],
        [
          "0",
          "1",
          "0",
          "1"
        ],
        [
          "0",
          "1",
          "1",
          "0"
        ],
        [
          "1",
          "0",
          "0",
          "1"
        ],
        [
          "1",
          "0",
          "1",
          "0"
        ],
        [
          "1",
          "1",
          "0",
          "0"
        ],
        [
          "1",
          "1",
          "1",
          "1"
        ]
      ],
      "explanation": "X = (A AND B) XOR NOT C: 1 when exactly one of (A AND B) and NOT C is 1.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "figure": {
        "alt": "Logic circuit: inputs A and B go into an AND gate; input C goes into a NOT gate; the AND output and NOT output go into an XOR gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 98,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  60,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  60,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  73.0,
                  60,
                  73.0
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  77.0
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    126.6,
                    23.0
                  ],
                  [
                    126.6,
                    41.1
                  ],
                  [
                    153.2,
                    41.1
                  ]
                ]
              },
              {
                "poly": [
                  [
                    100,
                    73.0
                  ],
                  [
                    126.6,
                    73.0
                  ],
                  [
                    126.6,
                    54.9
                  ],
                  [
                    153.2,
                    54.9
                  ]
                ]
              },
              {
                "gate": "AND",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "NOT",
                "at": [
                  60,
                  58
                ]
              },
              {
                "gate": "XOR",
                "at": [
                  150,
                  33
                ]
              },
              {
                "line": [
                  190,
                  48.0,
                  224,
                  48.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  52.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      },
      "marks": 4
    },
    {
      "id": "logic-circuits.p-t-statement-b",
      "kind": "trace",
      "level": "difficult",
      "question": "An oven heater H is on when the door is closed (D = 1) and the temperature is below the setting (T = 0), unless the timer has finished (F = 1). Complete the truth table.",
      "columns": [
        "D",
        "T",
        "F",
        "X"
      ],
      "rows": [
        [
          "0",
          "0",
          "0",
          null
        ],
        [
          "0",
          "0",
          "1",
          null
        ],
        [
          "0",
          "1",
          "0",
          null
        ],
        [
          "0",
          "1",
          "1",
          null
        ],
        [
          "1",
          "0",
          "0",
          null
        ],
        [
          "1",
          "0",
          "1",
          null
        ],
        [
          "1",
          "1",
          "0",
          null
        ],
        [
          "1",
          "1",
          "1",
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "0",
          "0"
        ],
        [
          "0",
          "0",
          "1",
          "0"
        ],
        [
          "0",
          "1",
          "0",
          "0"
        ],
        [
          "0",
          "1",
          "1",
          "0"
        ],
        [
          "1",
          "0",
          "0",
          "1"
        ],
        [
          "1",
          "0",
          "1",
          "0"
        ],
        [
          "1",
          "1",
          "0",
          "0"
        ],
        [
          "1",
          "1",
          "1",
          "0"
        ]
      ],
      "explanation": "H = D AND NOT T AND NOT F: only the row D = 1, T = 0, F = 0.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "marks": 4
    },
    {
      "id": "logic-circuits.p-e-circuit-c",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write the logic expression for the logic circuit.",
      "fields": [
        {
          "answers": [
            "NOT (A OR B) AND C"
          ],
          "format": "logic",
          "label": "X ="
        }
      ],
      "explanation": "X = NOT (A OR B) AND C (or (A NOR B) AND C).",
      "form": "code",
      "figure": {
        "alt": "Logic circuit: inputs A and B go into an OR gate, then a NOT gate; the NOT output and input C go into an AND gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 70,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  54.0,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  54.0,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    90,
                    23.0
                  ],
                  [
                    100.0,
                    23.0
                  ],
                  [
                    100.0,
                    23.0
                  ],
                  [
                    110,
                    23.0
                  ]
                ]
              },
              {
                "poly": [
                  [
                    150,
                    23.0
                  ],
                  [
                    165.0,
                    23.0
                  ],
                  [
                    165.0,
                    36.1
                  ],
                  [
                    180,
                    36.1
                  ]
                ]
              },
              {
                "line": [
                  18,
                  49.9,
                  180,
                  49.9
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  53.9
                ],
                "anchor": "middle"
              },
              {
                "gate": "OR",
                "at": [
                  50,
                  8
                ]
              },
              {
                "gate": "NOT",
                "at": [
                  110,
                  8
                ]
              },
              {
                "gate": "AND",
                "at": [
                  180,
                  28
                ]
              },
              {
                "line": [
                  220,
                  43.0,
                  244,
                  43.0
                ]
              },
              {
                "text": "X",
                "at": [
                  252,
                  47.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "logic-circuits.p-e-table-b",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "A truth table for inputs A, B and C has X = 1 only in the rows 001 and 111. Write a logic expression for X.",
      "fields": [
        {
          "answers": [
            "(NOT A AND NOT B AND C) OR (A AND B AND C)"
          ],
          "format": "logic",
          "label": "X ="
        }
      ],
      "explanation": "One AND term per row with output 1, joined with OR: X = (NOT A AND NOT B AND C) OR (A AND B AND C).",
      "form": "code"
    },
    {
      "id": "logic-circuits.p-e-statement-c",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "A car's warning light W comes on if the fuel is low (F = 1) or the oil pressure is low (P = 1), but only while the engine is running (E = 1). Write the logic expression (as X = …), using F, P and E.",
      "fields": [
        {
          "answers": [
            "(F OR P) AND E"
          ],
          "format": "logic",
          "label": "X ="
        }
      ],
      "explanation": "X = (F OR P) AND E.",
      "form": "code"
    },
    {
      "id": "logic-circuits.p-st-machine",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A drinks machine dispenses (X = 1) when a coin is inserted (C = 1) and a drink is selected (S = 1), as long as the machine is not empty (E = 0).",
      "parts": [
        {
          "kind": "typed",
          "id": "logic-circuits.p-st-machine-1",
          "question": "Write the logic expression for X.",
          "fields": [
            {
              "answers": [
                "C AND S AND NOT E"
              ],
              "format": "logic",
              "label": "X ="
            }
          ],
          "explanation": "X = (C AND S) AND NOT E.",
          "marks": 1
        },
        {
          "kind": "trace",
          "id": "logic-circuits.p-st-machine-2",
          "question": "Complete the truth table.",
          "columns": [
            "C",
            "S",
            "E",
            "X"
          ],
          "rows": [
            [
              "0",
              "0",
              "0",
              null
            ],
            [
              "0",
              "0",
              "1",
              null
            ],
            [
              "0",
              "1",
              "0",
              null
            ],
            [
              "0",
              "1",
              "1",
              null
            ],
            [
              "1",
              "0",
              "0",
              null
            ],
            [
              "1",
              "0",
              "1",
              null
            ],
            [
              "1",
              "1",
              "0",
              null
            ],
            [
              "1",
              "1",
              "1",
              null
            ]
          ],
          "answer": [
            [
              "0",
              "0",
              "0",
              "0"
            ],
            [
              "0",
              "0",
              "1",
              "0"
            ],
            [
              "0",
              "1",
              "0",
              "0"
            ],
            [
              "0",
              "1",
              "1",
              "0"
            ],
            [
              "1",
              "0",
              "0",
              "0"
            ],
            [
              "1",
              "0",
              "1",
              "0"
            ],
            [
              "1",
              "1",
              "0",
              "1"
            ],
            [
              "1",
              "1",
              "1",
              "0"
            ]
          ],
          "explanation": "Only C = 1, S = 1, E = 0 gives 1.",
          "markBy": "cells",
          "perMark": 2,
          "marks": 4
        },
        {
          "kind": "written",
          "id": "logic-circuits.p-st-machine-3",
          "question": "Describe a logic circuit for X using two-input gates.",
          "modelAnswer": "C and S go into an AND gate.\nE goes into a NOT gate.\nThe AND output and the NOT output go into a second AND gate, whose output is X.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
    {
      "id": "logic-circuits.p-st-circuit",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Study the logic circuit.",
      "parts": [
        {
          "kind": "typed",
          "id": "logic-circuits.p-st-circuit-1",
          "question": "Write the logic expression for the circuit.",
          "fields": [
            {
              "answers": [
                "(A AND B) XOR NOT C"
              ],
              "format": "logic",
              "label": "X ="
            }
          ],
          "explanation": "X = (A AND B) XOR NOT C.",
          "marks": 1
        },
        {
          "kind": "trace",
          "id": "logic-circuits.p-st-circuit-2",
          "question": "Complete the truth table.",
          "columns": [
            "A",
            "B",
            "C",
            "X"
          ],
          "rows": [
            [
              "0",
              "0",
              "0",
              null
            ],
            [
              "0",
              "0",
              "1",
              null
            ],
            [
              "0",
              "1",
              "0",
              null
            ],
            [
              "0",
              "1",
              "1",
              null
            ],
            [
              "1",
              "0",
              "0",
              null
            ],
            [
              "1",
              "0",
              "1",
              null
            ],
            [
              "1",
              "1",
              "0",
              null
            ],
            [
              "1",
              "1",
              "1",
              null
            ]
          ],
          "answer": [
            [
              "0",
              "0",
              "0",
              "1"
            ],
            [
              "0",
              "0",
              "1",
              "0"
            ],
            [
              "0",
              "1",
              "0",
              "1"
            ],
            [
              "0",
              "1",
              "1",
              "0"
            ],
            [
              "1",
              "0",
              "0",
              "1"
            ],
            [
              "1",
              "0",
              "1",
              "0"
            ],
            [
              "1",
              "1",
              "0",
              "0"
            ],
            [
              "1",
              "1",
              "1",
              "1"
            ]
          ],
          "explanation": "Work out A AND B and NOT C for each row, then XOR them.",
          "markBy": "cells",
          "perMark": 2,
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "logic-circuits.p-st-circuit-3",
          "question": "For which inputs is X = 1 when A AND B = 1?",
          "options": [
            {
              "text": "Never",
              "feedback": "Row 111 gives 1."
            },
            {
              "text": "C = 0",
              "feedback": "Then NOT C = 1, and 1 XOR 1 = 0."
            },
            {
              "text": "Any value of C",
              "feedback": "C changes the XOR result."
            },
            {
              "text": "C = 1",
              "correct": true,
              "feedback": "Yes: 1 XOR NOT 1 = 1 XOR 0 = 1."
            }
          ]
        }
      ],
      "form": "structured",
      "figure": {
        "alt": "Logic circuit: inputs A and B go into an AND gate; input C goes into a NOT gate; the AND output and NOT output go into an XOR gate, whose output is X.",
        "panels": [
          {
            "type": "scene",
            "w": 240,
            "h": 98,
            "items": [
              {
                "line": [
                  18,
                  16.1,
                  60,
                  16.1
                ]
              },
              {
                "text": "A",
                "at": [
                  8,
                  20.1
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  29.9,
                  60,
                  29.9
                ]
              },
              {
                "text": "B",
                "at": [
                  8,
                  33.9
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  18,
                  73.0,
                  60,
                  73.0
                ]
              },
              {
                "text": "C",
                "at": [
                  8,
                  77.0
                ],
                "anchor": "middle"
              },
              {
                "poly": [
                  [
                    100,
                    23.0
                  ],
                  [
                    126.6,
                    23.0
                  ],
                  [
                    126.6,
                    41.1
                  ],
                  [
                    153.2,
                    41.1
                  ]
                ]
              },
              {
                "poly": [
                  [
                    100,
                    73.0
                  ],
                  [
                    126.6,
                    73.0
                  ],
                  [
                    126.6,
                    54.9
                  ],
                  [
                    153.2,
                    54.9
                  ]
                ]
              },
              {
                "gate": "AND",
                "at": [
                  60,
                  8
                ]
              },
              {
                "gate": "NOT",
                "at": [
                  60,
                  58
                ]
              },
              {
                "gate": "XOR",
                "at": [
                  150,
                  33
                ]
              },
              {
                "line": [
                  190,
                  48.0,
                  224,
                  48.0
                ]
              },
              {
                "text": "X",
                "at": [
                  232,
                  52.0
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
