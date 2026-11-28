import type { Topic } from "../../schema";

export const logicGates: Topic = {
  id: "logic-gates",
  title: "Logic gates and truth tables",
  summary: "Inside every processor are billions of tiny switches that each make one simple decision. The six logic gates, their symbols and their truth tables.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A car's interior light comes on if the driver's door OR the passenger's door is open. A safe opens only if the key is turned AND the code is right."],
      question: {
        kind: "mcq",
        id: "logic-gates.idea",
        question: "What do these two have in common?",
        options: [
          { text: "Each output depends only on whether the inputs are on (1) or off (0)", correct: true, feedback: "Yes. Circuits like these are built from logic gates." },
          { text: "Both need a computer program", feedback: "They can be built from simple circuits." },
          { text: "Both always give the same output", feedback: "The output depends on the inputs." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **logic gate** takes one or two binary inputs (0 or 1) and gives one binary output. A **truth table** lists the output for every possible combination of inputs: 2 rows for one input, 4 rows for two, 8 rows for three.",
        "**NOT** (one input): the output is the opposite of the input. **AND**: the output is 1 only if both inputs are 1. **OR**: the output is 1 if either input (or both) is 1.",
      ],
    },
    {
      type: "visual",
      visual: "logic-gates",
      caption: "Choose a gate and switch the inputs A and B. Watch the output and the matching row of its truth table.",
    },
    {
      type: "chat",
      messages: [
        "**NAND** is NOT AND: the output is 0 only if both inputs are 1. **NOR** is NOT OR: the output is 1 only if both inputs are 0. **XOR** (exclusive OR, also EOR): the output is 1 if the inputs are different.",
        "| A | B | AND | OR | NAND | NOR | XOR |\n|---|---|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 1 | 0 | 1 |\n| 1 | 1 | 1 | 1 | 0 | 0 | 0 |",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "logic-gates.xor",
        question: "Which gate gives an output of 1 when exactly one of its inputs is 1?",
        options: [
          { text: "XOR", correct: true, feedback: "Yes. Different inputs give 1." },
          { text: "OR", feedback: "OR also gives 1 when both inputs are 1." },
          { text: "AND", feedback: "AND needs both inputs to be 1." },
          { text: "NOR", feedback: "NOR gives 1 only when both are 0." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Gate symbols",
      statement: "NOT: a triangle with a small circle at the output. AND: a D shape (flat back, round front). OR: a curved back and pointed front. NAND and NOR: the AND and OR shapes with a small circle at the output. XOR: the OR shape with an extra curved line behind it.",
    },
    {
      type: "trap",
      messages: ["A student says: \"A NAND gate is just an AND gate with its inputs reversed.\""],
      question: {
        kind: "mcq",
        id: "logic-gates.nand",
        question: "What's right?",
        options: [
          { text: "NAND reverses the output of AND: it is 0 only when both inputs are 1", correct: true, feedback: "Yes. The small circle on the output means NOT." },
          { text: "The student is right", feedback: "Reversing the inputs of AND gives NOR, not NAND." },
          { text: "NAND is the same as OR", feedback: "OR gives 0 for 0,0; NAND gives 1." },
          { text: "NAND always outputs 1", feedback: "It outputs 0 when both inputs are 1." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "logic-gates.teach",
      prompt: "Teach it: describe the function of the OR, NOR and XOR gates, and how their outputs differ when both inputs are 1.",
      modelAnswer:
        "An OR gate outputs 1 if at least one of its inputs is 1. A NOR gate is OR followed by NOT: it outputs 1 only when both inputs are 0. An XOR gate outputs 1 only when its two inputs are different. When both inputs are 1, OR outputs 1, NOR outputs 0 and XOR outputs 0.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "logic-gates.exam-nor",
          question: "A NOR gate has inputs A = 0 and B = 0. What is its output?",
          options: [
            { text: "1", correct: true, feedback: "Yes. 0 OR 0 = 0, then NOT gives 1." },
            { text: "0", feedback: "NOR is NOT OR: 0 OR 0 is 0, reversed to 1." },
            { text: "It depends on the gate's size", feedback: "Outputs depend only on inputs." },
            { text: "NOR has only one input", feedback: "NOR has two inputs; NOT has one." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "logic-gates.exam-and",
          question: "Describe the function of an AND gate. [1]",
          modelAnswer: "The output is 1 only when both inputs are 1 (otherwise it is 0).",
        },
        {
          format: "structured",
          kind: "written",
          id: "logic-gates.exam-rows",
          question: "State how many rows a truth table needs for a circuit with three inputs, and explain why. [2]",
          modelAnswer: "8 rows.\nEach input can be 0 or 1, so there are 2 × 2 × 2 = 8 combinations of inputs.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Logic gate", meaning: "An electronic component that gives a binary output from one or two binary inputs." },
        { term: "Truth table", meaning: "A table showing the output for every possible combination of inputs." },
      ],
      points: [
        "NOT: reverses. AND: 1 if both 1. OR: 1 if either 1.",
        "NAND: 0 only if both 1. NOR: 1 only if both 0. XOR: 1 if inputs differ.",
        "Rows: 1 input → 2; 2 inputs → 4; 3 inputs → 8 (count up in binary 000 to 111).",
        "NOT has one input; all other gates have two.",
      ],
      mistakes: ["Don't confuse OR with XOR when both inputs are 1."],
      examTips: ["Write truth-table inputs in binary order: 00, 01, 10, 11."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "logic-gates.p-and",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the output of an AND gate when A = 1 and B = 0?",
      "options": [
        {
          "text": "2",
          "feedback": "Outputs are 0 or 1."
        },
        {
          "text": "It depends on the gate's size",
          "feedback": "Only the inputs matter."
        },
        {
          "text": "1",
          "feedback": "That would be OR."
        },
        {
          "text": "0",
          "correct": true,
          "feedback": "Yes. AND needs both inputs to be 1."
        }
      ]
    },
    {
      "id": "logic-gates.p-not",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many inputs does a NOT gate have?",
      "options": [
        {
          "text": "0",
          "feedback": "It needs an input to reverse."
        },
        {
          "text": "1",
          "correct": true,
          "feedback": "Yes. It reverses a single input."
        },
        {
          "text": "2",
          "feedback": "All the other gates have two."
        },
        {
          "text": "3",
          "feedback": "Gates in this syllabus have at most two inputs."
        }
      ]
    },
    {
      "id": "logic-gates.p-rows",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many rows (not counting the heading) does a truth table for two inputs have?",
      "options": [
        {
          "text": "2",
          "feedback": "That's for one input."
        },
        {
          "text": "4",
          "correct": true,
          "feedback": "Yes: 00, 01, 10, 11."
        },
        {
          "text": "3",
          "feedback": "Two inputs give 2 × 2 = 4 combinations."
        },
        {
          "text": "8",
          "feedback": "That's for three inputs."
        }
      ]
    },
    {
      "id": "logic-gates.p-symbol",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which symbol is an XOR gate?",
      "options": [
        {
          "text": "(a)",
          "feedback": "That's NAND (AND shape with a circle)."
        },
        {
          "text": "(d)",
          "feedback": "That's NOR (OR shape with a circle)."
        },
        {
          "text": "(b)",
          "feedback": "That's OR."
        },
        {
          "text": "(c)",
          "correct": true,
          "feedback": "Yes: the OR shape with an extra curved line behind it."
        }
      ],
      "figure": {
        "alt": "Four logic gate symbols: (a) a D-shaped gate with a small circle at its output; (b) a gate with a curved back and pointed front; (c) a curved-back gate with an extra curved line behind it; (d) a curved-back gate with a small circle at its output.",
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
                "gate": "NAND",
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
          },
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
                "gate": "OR",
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
          },
          {
            "type": "scene",
            "w": 140,
            "h": 46,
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
                "gate": "XOR",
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
          },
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
      }
    },
    {
      "id": "logic-gates.p-def-or",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Describe the function of an OR gate.",
      "modelAnswer": "The output is 1 if either input or both inputs are 1 (it is 0 only when both are 0).",
      "form": "definition"
    },
    {
      "id": "logic-gates.p-def-not",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Describe the function of a NOT gate.",
      "modelAnswer": "It has one input, and the output is the opposite of the input (0 becomes 1, 1 becomes 0).",
      "form": "definition"
    },
    {
      "id": "logic-gates.p-short-xor-or",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the difference between the outputs of OR and XOR gates.",
      "modelAnswer": "When both inputs are 1, OR outputs 1 but XOR outputs 0.\nFor all other inputs their outputs are the same.",
      "form": "short"
    },
    {
      "id": "logic-gates.p-g-out",
      "kind": "grid",
      "marks": 5,
      "level": "easy",
      "question": "Tick (✓) the output of each gate when A = 1 and B = 1.",
      "columns": [
        "0",
        "1"
      ],
      "rows": [
        {
          "label": "AND",
          "answer": [
            1
          ]
        },
        {
          "label": "OR",
          "answer": [
            1
          ]
        },
        {
          "label": "NAND",
          "answer": [
            0
          ]
        },
        {
          "label": "NOR",
          "answer": [
            0
          ]
        },
        {
          "label": "XOR",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "With both inputs 1: AND 1, OR 1, NAND 0, NOR 0, XOR 0.",
      "form": "table"
    },
    {
      "id": "logic-gates.p-g-names",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) the gate described in each row.",
      "columns": [
        "AND",
        "OR",
        "NOT",
        "XOR"
      ],
      "rows": [
        {
          "label": "Output is 1 only if both inputs are 1",
          "answer": [
            0
          ]
        },
        {
          "label": "Output is the opposite of the input",
          "answer": [
            2
          ]
        },
        {
          "label": "Output is 1 if the inputs are different",
          "answer": [
            3
          ]
        },
        {
          "label": "Output is 1 if at least one input is 1",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Both 1: AND. Opposite: NOT. Different: XOR. At least one: OR.",
      "form": "table"
    },
    {
      "id": "logic-gates.p-t-nand",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the truth table for a NAND gate.",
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
          "0"
        ]
      ],
      "explanation": "NAND is the opposite of AND: 1, 1, 1, 0.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "marks": 2
    },
    {
      "id": "logic-gates.p-t-nor",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the truth table for a NOR gate.",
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
      "explanation": "NOR is the opposite of OR: 1, 0, 0, 0.",
      "form": "trace",
      "markBy": "cells",
      "perMark": 2,
      "marks": 2
    },
    {
      "id": "logic-gates.p-st-gates",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A logic gate has inputs A and B and output X. Its output is 1 only when both inputs are 0.",
      "parts": [
        {
          "kind": "mcq",
          "id": "logic-gates.p-st-gates-1",
          "question": "Which gate is it?",
          "options": [
            {
              "text": "NAND",
              "feedback": "NAND is 0 only when both are 1."
            },
            {
              "text": "XOR",
              "feedback": "XOR is 0 when both are 0."
            },
            {
              "text": "NOR",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "AND",
              "feedback": "AND is 1 only when both are 1."
            }
          ]
        },
        {
          "kind": "trace",
          "id": "logic-gates.p-st-gates-2",
          "question": "Complete its truth table.",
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
          "explanation": "1, 0, 0, 0.",
          "markBy": "cells",
          "perMark": 2,
          "marks": 2
        },
        {
          "kind": "written",
          "id": "logic-gates.p-st-gates-3",
          "question": "Describe the symbol for this gate.",
          "modelAnswer": "The OR shape (curved back, pointed front) with a small circle at the output.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "logic-gates.p-nand-out",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which gate gives the output 0 only when both inputs are 1?",
      "options": [
        {
          "text": "NOR",
          "feedback": "NOR is 0 unless both inputs are 0."
        },
        {
          "text": "NAND",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "XOR",
          "feedback": "XOR is also 0 when both are 0."
        },
        {
          "text": "AND",
          "feedback": "AND is 1 when both are 1."
        }
      ]
    },
    {
      "id": "logic-gates.p-def-nor",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "Describe the function of a NOR gate.",
      "modelAnswer": "The output is 1 only when both inputs are 0 (it is the opposite of OR).",
      "form": "definition"
    },
    {
      "id": "logic-gates.p-def-truth",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what a truth table shows.",
      "modelAnswer": "The output of a logic gate or circuit for every possible combination of inputs.",
      "form": "definition"
    },
    {
      "id": "logic-gates.p-g-zero",
      "kind": "grid",
      "marks": 5,
      "level": "average",
      "question": "Tick (✓) the output of each gate when A = 0 and B = 0.",
      "columns": [
        "0",
        "1"
      ],
      "rows": [
        {
          "label": "AND",
          "answer": [
            0
          ]
        },
        {
          "label": "OR",
          "answer": [
            0
          ]
        },
        {
          "label": "NAND",
          "answer": [
            1
          ]
        },
        {
          "label": "NOR",
          "answer": [
            1
          ]
        },
        {
          "label": "XOR",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "With both inputs 0: AND 0, OR 0, NAND 1, NOR 1, XOR 0.",
      "form": "table"
    },
    {
      "id": "logic-gates.p-st-nand",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Engineers can build any logic circuit from NAND gates only.",
      "parts": [
        {
          "kind": "trace",
          "id": "logic-gates.p-st-nand-1",
          "question": "Complete the truth table for A NAND B.",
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
              "0"
            ]
          ],
          "explanation": "1, 1, 1, 0.",
          "markBy": "cells",
          "perMark": 2,
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "logic-gates.p-st-nand-2",
          "question": "If both inputs of a NAND gate are joined to the same input A, what does the gate do?",
          "options": [
            {
              "text": "Its output is always 0",
              "feedback": "With A = 0 it gives 1."
            },
            {
              "text": "Its output is always 1",
              "feedback": "With A = 1 it gives 0."
            },
            {
              "text": "It works as an AND gate",
              "feedback": "1 NAND 1 = 0, 0 NAND 0 = 1: that's NOT."
            },
            {
              "text": "It works as a NOT gate",
              "correct": true,
              "feedback": "Yes: A NAND A = NOT A."
            }
          ]
        },
        {
          "kind": "written",
          "id": "logic-gates.p-st-nand-3",
          "question": "Explain how the NAND symbol differs from the AND symbol.",
          "modelAnswer": "It has a small circle at the output (showing NOT).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "logic-gates.p-xor-rows",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For how many of the 8 input rows is (A XOR B) XOR C equal to 1?",
      "options": [
        {
          "text": "8",
          "feedback": "Rows with zero or two 1s give 0."
        },
        {
          "text": "2",
          "feedback": "Count rows with one or three 1s."
        },
        {
          "text": "6",
          "feedback": "Rows with two 1s give 0."
        },
        {
          "text": "4",
          "correct": true,
          "feedback": "Yes: whenever an odd number of inputs are 1."
        }
      ]
    },
    {
      "id": "logic-gates.p-def-xor",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Describe the function of an XOR gate.",
      "modelAnswer": "The output is 1 only when the two inputs are different (one is 0 and the other is 1).",
      "form": "definition"
    },
  ],
  // practice-bank:end
};
