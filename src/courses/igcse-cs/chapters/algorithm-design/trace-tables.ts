import type { Topic } from "../../schema";
import { code, numbered } from "../code";

export const traceTables: Topic = {
  id: "trace-tables",
  title: "Trace tables and finding errors",
  summary: "Be the computer: run an algorithm in your head, one line at a time, writing down every variable. Trace tables, dry runs, and finding and fixing errors.",
  minutes: 20,
  screens: [
    {
      type: "hook",
      messages: ["A program should output the total of five numbers, but it outputs the wrong answer. The code looks fine at a glance."],
      question: {
        kind: "mcq",
        id: "trace-tables.how",
        question: "What is a reliable way to find the mistake without a computer?",
        options: [
          { text: "Follow the algorithm step by step with test values, writing down each variable as it changes", correct: true, feedback: "Yes. That's a dry run, recorded in a trace table." },
          { text: "Read it again faster", feedback: "Errors hide in the details; tracing reveals them." },
          { text: "Rewrite it from scratch", feedback: "You'd risk making the same mistake again." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Trace table",
      statement: "A trace table records a dry run of an algorithm: a column for each variable, output (and user prompt), and a new entry each time a value changes, line by line.",
    },
    {
      type: "chat",
      messages: [
        "Trace this algorithm with the inputs 4, 7, 2:\n" + code("Total ← 0", "Count ← 0", "REPEAT", "    INPUT Number", "    Total ← Total + Number", "    Count ← Count + 1", "UNTIL Count = 3", "OUTPUT Total"),
        "| Total | Count | Number | OUTPUT |\n|---|---|---|---|\n| 0 | 0 | | |\n| 4 | 1 | 4 | |\n| 11 | 2 | 7 | |\n| 13 | 3 | 2 | |\n| | | | 13 |",
        "Write a value only when it changes, in order down the table. The OUTPUT column shows what is output, when it is output.",
      ],
    },
    {
      type: "visual",
      visual: "trace-stepper",
      caption: "Step through each algorithm one line at a time. The current line is highlighted and the trace table fills in as values change.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "trace-tables.loop-count",
        question: "How many times does this loop run?\n" + code("X ← 1", "WHILE X < 20 DO", "    X ← X * 3", "ENDWHILE"),
        options: [
          { text: "3 times (X becomes 3, 9, then 27)", correct: true, feedback: "Yes. After X = 27 the condition X < 20 is false." },
          { text: "2 times", feedback: "X = 9 is still less than 20, so it runs again." },
          { text: "20 times", feedback: "X is multiplied by 3, not increased by 1." },
          { text: "It never stops", feedback: "X passes 20 after three runs." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Exams also ask you to **identify errors** and **suggest corrections**. Common errors: a total or counter not initialised (or initialised inside the loop), the wrong comparison (< for <=), the loop running the wrong number of times, the wrong variable updated, or an output inside the loop instead of after it.",
        "This should output the average of 10 numbers:\n" + numbered("Total ← 0", "FOR Count ← 1 TO 10", "    INPUT Number", "    Total ← Number", "NEXT Count", "Average ← Total / 10", "OUTPUT Average"),
      ],
    },
    {
      type: "trap",
      messages: ["Look at line 4 of the algorithm above."],
      question: {
        kind: "mcq",
        id: "trace-tables.error",
        question: "What is the error, and the correction?",
        options: [
          { text: "Line 4 replaces the total; it should be Total ← Total + Number", correct: true, feedback: "Yes. As written, Total ends up as just the last number." },
          { text: "Line 1 should be Total ← 1", feedback: "A total starts at 0." },
          { text: "Line 2 should be FOR Count ← 0 TO 10", feedback: "That would input 11 numbers." },
          { text: "Line 6 should divide by Count + 1", feedback: "There are 10 numbers; dividing by 10 is right." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Complete a trace table for this algorithm when the input is 5.\n" + code("INPUT N", "Result ← 1", "WHILE N > 1 DO", "    Result ← Result * N", "    N ← N - 2", "ENDWHILE", "OUTPUT Result"),
      steps: [
        "N = 5, Result = 1. 5 > 1, so Result = 1 × 5 = 5 and N = 3.",
        "3 > 1, so Result = 5 × 3 = 15 and N = 1.",
        "1 > 1 is false, so the loop ends and 15 is output.",
      ],
      answer: "N: 5, 3, 1. Result: 1, 5, 15. OUTPUT: 15.",
    },
    {
      type: "explain-it",
      id: "trace-tables.teach",
      prompt: "Teach it: explain how to complete a trace table for an algorithm, and why trace tables are useful.",
      modelAnswer:
        "Make a column for each variable and one for output. Go through the algorithm one line at a time using the given test data, as the computer would. Each time a variable changes, write its new value in its column below the previous value; when something is output, write it in the output column. Loops are followed round as many times as the condition allows. Trace tables are useful because they show exactly what the algorithm does with test data, so you can check the result is right and find the line where an error happens.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "trace-tables.exam-dry",
          question: "What is a dry run of an algorithm?",
          options: [
            { text: "Working through the algorithm by hand, line by line, with test data", correct: true, feedback: "Yes." },
            { text: "Running the program with no input", feedback: "A dry run uses test data, by hand." },
            { text: "Compiling the program without errors", feedback: "A dry run doesn't use a computer." },
            { text: "Deleting unused variables", feedback: "A dry run traces the steps." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "trace-tables.exam-output",
          question: "State the output of this algorithm. [1]\n" + code("A ← 2", "B ← 5", "FOR i ← 1 TO 3", "    A ← A + B", "NEXT i", "OUTPUT A"),
          modelAnswer: "17 (A becomes 7, 12, 17).",
        },
        {
          format: "structured",
          kind: "written",
          id: "trace-tables.exam-fix",
          question: "This algorithm should count how many of 20 input numbers are negative. Identify the error and write the corrected line. [2]\n" + numbered("Count ← 0", "FOR Index ← 1 TO 20", "    INPUT Number", "    IF Number > 0", "      THEN", "        Count ← Count + 1", "    ENDIF", "NEXT Index", "OUTPUT Count"),
          modelAnswer: "Line 4 is wrong: it counts positive numbers instead of negative numbers.\nCorrected line: IF Number < 0",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dry run", meaning: "Working through an algorithm by hand with test data, as the computer would." },
        { term: "Trace table", meaning: "A table recording the values of variables and outputs at each step of a dry run." },
      ],
      points: [
        "One column per variable, plus OUTPUT; write a value only when it changes, in order.",
        "Follow loops round exactly as the condition says; check the condition each time.",
        "Common errors: not initialising, initialising inside the loop, < instead of <=, wrong variable, output inside the loop.",
      ],
      mistakes: ["Don't skip the last check of a loop condition: that's where loops end."],
      examTips: ["When correcting an error, give the line number and the whole corrected line."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "trace-tables.p-t-total",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the trace table for this algorithm. The inputs are 6, 3, 8.\n```\nTotal ← 0\nCount ← 0\nREPEAT\n    INPUT Number\n    Total ← Total + Number\n    Count ← Count + 1\nUNTIL Count = 3\nOUTPUT Total\n```",
      "columns": [
        "Total",
        "Count",
        "Number",
        "OUTPUT"
      ],
      "rows": [
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "6",
          ""
        ],
        [
          "6",
          "1",
          "3",
          ""
        ],
        [
          "9",
          "2",
          "8",
          ""
        ],
        [
          "17",
          "3",
          "",
          "17"
        ],
        [
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "Total: 0, 6, 9, 17. Count: 0, 1, 2, 3. Number: 6, 3, 8. Output: 17.",
      "form": "trace",
      "marks": 4
    },
    {
      "id": "trace-tables.p-t-square",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the trace table for this algorithm.\n```\nFOR Count ← 1 TO 4\n    Square ← Count * Count\n    OUTPUT Square\nNEXT Count\n```",
      "columns": [
        "Count",
        "Square",
        "OUTPUT"
      ],
      "rows": [
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ]
      ],
      "answer": [
        [
          "1",
          "1",
          "1"
        ],
        [
          "2",
          "4",
          "4"
        ],
        [
          "3",
          "9",
          "9"
        ],
        [
          "4",
          "16",
          "16"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "Count goes 1 to 4; each Square is Count × Count and is output: 1, 4, 9, 16.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "trace-tables.p-t-flow",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the trace table for the flowchart, using the inputs 4, −2, 5, 0.",
      "columns": [
        "N",
        "Total",
        "Count",
        "OUTPUT"
      ],
      "rows": [
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ]
      ],
      "answer": [
        [
          "4",
          "0",
          "0",
          ""
        ],
        [
          "-2",
          "4",
          "1",
          ""
        ],
        [
          "5",
          "9",
          "2",
          ""
        ],
        [
          "0",
          "",
          "",
          "9"
        ],
        [
          "",
          "",
          "",
          "2"
        ],
        [
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "4 is added (Total 4, Count 1); −2 is not positive, so nothing changes; 5 is added (Total 9, Count 2); 0 ends the loop and 9 and 2 are output.",
      "form": "trace",
      "figure": {
        "alt": "Flowchart: Start; process Total ← 0, Count ← 0; input N; decision N = 0? Yes leads to output Total and Count then Stop. No leads to decision N > 0? Yes leads to process Total ← Total + N, Count ← Count + 1, then back to input N; No leads straight back to input N.",
        "panels": [
          {
            "type": "scene",
            "w": 230,
            "h": 300,
            "items": [
              {
                "line": [
                  110,
                  26,
                  110,
                  39
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  110,
                  69,
                  110,
                  86
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  110,
                  110,
                  110,
                  126
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  155,
                  146,
                  172,
                  146
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "Yes",
                "at": [
                  159,
                  158
                ],
                "small": true
              },
              {
                "line": [
                  196,
                  166,
                  196,
                  191
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  110,
                  166,
                  110,
                  186
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "No",
                "at": [
                  114,
                  178
                ],
                "small": true
              },
              {
                "line": [
                  110,
                  226,
                  110,
                  247
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "Yes",
                "at": [
                  114,
                  238
                ],
                "small": true
              },
              {
                "line": [
                  110,
                  277,
                  110,
                  292
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  292,
                  16,
                  292
                ],
                "thin": true
              },
              {
                "line": [
                  16,
                  292,
                  16,
                  98
                ],
                "thin": true
              },
              {
                "line": [
                  16,
                  98,
                  62,
                  98
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  65,
                  206,
                  30,
                  206
                ],
                "thin": true
              },
              {
                "line": [
                  30,
                  206,
                  30,
                  98
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "No",
                "at": [
                  69,
                  218
                ],
                "small": true
              },
              {
                "box": "terminator",
                "at": [
                  110,
                  16
                ],
                "w": 70,
                "h": 20,
                "text": "Start"
              },
              {
                "box": "process",
                "at": [
                  110,
                  54
                ],
                "w": 130,
                "h": 30,
                "text": "Total ← 0\nCount ← 0"
              },
              {
                "box": "io",
                "at": [
                  110,
                  98
                ],
                "w": 90,
                "h": 24,
                "text": "INPUT N"
              },
              {
                "box": "decision",
                "at": [
                  110,
                  146
                ],
                "w": 90,
                "h": 40,
                "text": "N = 0?"
              },
              {
                "box": "decision",
                "at": [
                  110,
                  206
                ],
                "w": 90,
                "h": 40,
                "text": "N > 0?"
              },
              {
                "box": "process",
                "at": [
                  110,
                  262
                ],
                "w": 150,
                "h": 30,
                "text": "Total ← Total + N\nCount ← Count + 1"
              },
              {
                "box": "io",
                "at": [
                  196,
                  146
                ],
                "w": 44,
                "h": 40,
                "text": "OUTPUT\nTotal,\nCount"
              },
              {
                "box": "terminator",
                "at": [
                  196,
                  200
                ],
                "w": 44,
                "h": 18,
                "text": "Stop"
              }
            ]
          }
        ]
      },
      "marks": 4
    },
    {
      "id": "trace-tables.p-dry-run",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is a dry run?",
      "options": [
        {
          "text": "Working through an algorithm by hand with test data",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Compiling a program",
          "feedback": "A dry run is done by hand."
        },
        {
          "text": "Testing hardware",
          "feedback": "It traces an algorithm."
        },
        {
          "text": "Running a program with no data",
          "feedback": "A dry run uses test data."
        }
      ]
    },
    {
      "id": "trace-tables.p-t-digits",
      "kind": "trace",
      "level": "average",
      "question": "Complete the trace table when Number is 472.\n```\nSum ← 0\nWHILE Number > 0 DO\n    Digit ← MOD(Number, 10)\n    Sum ← Sum + Digit\n    Number ← DIV(Number, 10)\nENDWHILE\nOUTPUT Sum\n```",
      "columns": [
        "Number",
        "Digit",
        "Sum",
        "OUTPUT"
      ],
      "rows": [
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ]
      ],
      "answer": [
        [
          "472",
          "2",
          "0",
          ""
        ],
        [
          "47",
          "7",
          "2",
          ""
        ],
        [
          "4",
          "4",
          "9",
          ""
        ],
        [
          "0",
          "",
          "13",
          "13"
        ],
        [
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "Each pass takes the last digit (MOD 10), adds it, and removes it (DIV 10): digits 2, 7, 4; Sum 2, 9, 13; Number 47, 4, 0. Output 13.",
      "form": "trace",
      "marks": 4
    },
    {
      "id": "trace-tables.p-t-total-b",
      "kind": "trace",
      "level": "average",
      "question": "Complete the trace table for this algorithm. The inputs are 12, 5, 9, 4.\n```\nTotal ← 0\nCount ← 0\nREPEAT\n    INPUT Number\n    Total ← Total + Number\n    Count ← Count + 1\nUNTIL Count = 4\nOUTPUT Total\n```",
      "columns": [
        "Total",
        "Count",
        "Number",
        "OUTPUT"
      ],
      "rows": [
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ]
      ],
      "answer": [
        [
          "0",
          "0",
          "12",
          ""
        ],
        [
          "12",
          "1",
          "5",
          ""
        ],
        [
          "17",
          "2",
          "9",
          ""
        ],
        [
          "26",
          "3",
          "4",
          ""
        ],
        [
          "30",
          "4",
          "",
          "30"
        ],
        [
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "Total: 0, 12, 17, 26, 30. Count: 0 to 4. Output 30.",
      "form": "trace",
      "marks": 4
    },
    {
      "id": "trace-tables.p-c-errors",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "This algorithm should output the total of 10 input numbers. Give the number of the line with the error, and the corrected line.\n```numbered\nTotal ← 0\nFOR Count ← 1 TO 10\n    INPUT Number\n    Total ← Total * Number\nNEXT Count\nOUTPUT Total\n```",
      "fields": [
        {
          "answers": [
            "4"
          ],
          "format": "denary",
          "label": "Line number"
        },
        {
          "answers": [
            "Total ← Total + Number",
            "Total <- Total + Number",
            "Total = Total + Number",
            "Total ← Number + Total",
            "Total <- Number + Total"
          ],
          "format": "text",
          "label": "Corrected line"
        }
      ],
      "explanation": "Line 4 multiplies instead of adding: it should be Total ← Total + Number.",
      "form": "code"
    },
    {
      "id": "trace-tables.p-loop-times",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many times is the OUTPUT statement executed?\n```\nFOR i ← 1 TO 4\n    FOR j ← i TO 4\n        OUTPUT i * j\n    NEXT j\nNEXT i\n```",
      "options": [
        {
          "text": "8",
          "feedback": "Count each inner loop: 4, 3, 2, 1."
        },
        {
          "text": "4",
          "feedback": "The inner loop runs several times for each i."
        },
        {
          "text": "16",
          "feedback": "The inner loop starts at i, not 1."
        },
        {
          "text": "10",
          "correct": true,
          "feedback": "Yes: 4 + 3 + 2 + 1."
        }
      ]
    },
    {
      "id": "trace-tables.p-def-trace",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State the purpose of a trace table.",
      "modelAnswer": "To record the values of variables (and outputs) at each step of a dry run, to check an algorithm works or find errors.",
      "form": "definition"
    },
    {
      "id": "trace-tables.p-short-error",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "This algorithm should output the largest of 10 input numbers, but it always outputs the last number. Explain why, and correct it.\n```numbered\nLargest ← 0\nFOR Count ← 1 TO 10\n    INPUT Number\n    Largest ← Number\n    IF Number > Largest\n      THEN\n        OUTPUT Largest\n    ENDIF\nNEXT Count\n```",
      "modelAnswer": "Line 4 sets Largest to every number, so it always ends as the last number.\nThe assignment should be inside the IF: IF Number > Largest THEN Largest ← Number.\nThe OUTPUT should be after the loop (and Largest should start at the first number or a very low value).",
      "form": "short"
    },
    {
      "id": "trace-tables.p-g-loops",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) how many times the body of each loop runs.",
      "columns": [
        "0",
        "1",
        "5"
      ],
      "rows": [
        {
          "label": "X ← 10, WHILE X < 5 DO … X ← X + 1 … ENDWHILE",
          "answer": [
            0
          ]
        },
        {
          "label": "X ← 10, REPEAT … X ← X + 1 … UNTIL X > 5",
          "answer": [
            1
          ]
        },
        {
          "label": "FOR X ← 1 TO 5 … NEXT X",
          "answer": [
            2
          ]
        },
        {
          "label": "FOR X ← 10 TO 6 STEP -1 … NEXT X",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "WHILE tests first (10 < 5 false): 0. REPEAT runs once before testing. FOR 1 TO 5 and 10 down to 6 both run 5 times.",
      "form": "table"
    },
    {
      "id": "trace-tables.p-t-collatz",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the trace table when X is 6.\n```\nY ← 0\nWHILE X > 1 DO\n    IF MOD(X, 2) = 0\n      THEN\n        X ← DIV(X, 2)\n      ELSE\n        X ← 3 * X + 1\n    ENDIF\n    Y ← Y + 1\nENDWHILE\nOUTPUT Y\n```",
      "columns": [
        "X",
        "Y",
        "OUTPUT"
      ],
      "rows": [
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ],
        [
          null,
          null,
          null
        ]
      ],
      "answer": [
        [
          "6",
          "0",
          ""
        ],
        [
          "3",
          "1",
          ""
        ],
        [
          "10",
          "2",
          ""
        ],
        [
          "5",
          "3",
          ""
        ],
        [
          "16",
          "4",
          ""
        ],
        [
          "8",
          "5",
          ""
        ],
        [
          "4",
          "6",
          ""
        ],
        [
          "2",
          "7",
          ""
        ],
        [
          "1",
          "8",
          "8"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "X: 6, 3, 10, 5, 16, 8, 4, 2, 1. Y counts the steps: 8 is output.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "trace-tables.p-t-flow-b",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the trace table for the flowchart, using the inputs 7, 3, −6, −1, 0.",
      "columns": [
        "N",
        "Total",
        "Count",
        "OUTPUT"
      ],
      "rows": [
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null
        ]
      ],
      "answer": [
        [
          "7",
          "0",
          "0",
          ""
        ],
        [
          "3",
          "7",
          "1",
          ""
        ],
        [
          "-6",
          "10",
          "2",
          ""
        ],
        [
          "-1",
          "",
          "",
          ""
        ],
        [
          "0",
          "",
          "",
          "10"
        ],
        [
          "",
          "",
          "",
          "2"
        ],
        [
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "7 and 3 are added (Total 10, Count 2); −6 and −1 are skipped; 0 ends the loop. Outputs 10 and 2.",
      "form": "trace",
      "figure": {
        "alt": "Flowchart: Start; process Total ← 0, Count ← 0; input N; decision N = 0? Yes leads to output Total and Count then Stop. No leads to decision N > 0? Yes leads to process Total ← Total + N, Count ← Count + 1, then back to input N; No leads straight back to input N.",
        "panels": [
          {
            "type": "scene",
            "w": 230,
            "h": 300,
            "items": [
              {
                "line": [
                  110,
                  26,
                  110,
                  39
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  110,
                  69,
                  110,
                  86
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  110,
                  110,
                  110,
                  126
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  155,
                  146,
                  172,
                  146
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "Yes",
                "at": [
                  159,
                  158
                ],
                "small": true
              },
              {
                "line": [
                  196,
                  166,
                  196,
                  191
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  110,
                  166,
                  110,
                  186
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "No",
                "at": [
                  114,
                  178
                ],
                "small": true
              },
              {
                "line": [
                  110,
                  226,
                  110,
                  247
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "Yes",
                "at": [
                  114,
                  238
                ],
                "small": true
              },
              {
                "line": [
                  110,
                  277,
                  110,
                  292
                ],
                "thin": true
              },
              {
                "line": [
                  110,
                  292,
                  16,
                  292
                ],
                "thin": true
              },
              {
                "line": [
                  16,
                  292,
                  16,
                  98
                ],
                "thin": true
              },
              {
                "line": [
                  16,
                  98,
                  62,
                  98
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  65,
                  206,
                  30,
                  206
                ],
                "thin": true
              },
              {
                "line": [
                  30,
                  206,
                  30,
                  98
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "No",
                "at": [
                  69,
                  218
                ],
                "small": true
              },
              {
                "box": "terminator",
                "at": [
                  110,
                  16
                ],
                "w": 70,
                "h": 20,
                "text": "Start"
              },
              {
                "box": "process",
                "at": [
                  110,
                  54
                ],
                "w": 130,
                "h": 30,
                "text": "Total ← 0\nCount ← 0"
              },
              {
                "box": "io",
                "at": [
                  110,
                  98
                ],
                "w": 90,
                "h": 24,
                "text": "INPUT N"
              },
              {
                "box": "decision",
                "at": [
                  110,
                  146
                ],
                "w": 90,
                "h": 40,
                "text": "N = 0?"
              },
              {
                "box": "decision",
                "at": [
                  110,
                  206
                ],
                "w": 90,
                "h": 40,
                "text": "N > 0?"
              },
              {
                "box": "process",
                "at": [
                  110,
                  262
                ],
                "w": 150,
                "h": 30,
                "text": "Total ← Total + N\nCount ← Count + 1"
              },
              {
                "box": "io",
                "at": [
                  196,
                  146
                ],
                "w": 44,
                "h": 40,
                "text": "OUTPUT\nTotal,\nCount"
              },
              {
                "box": "terminator",
                "at": [
                  196,
                  200
                ],
                "w": 44,
                "h": 18,
                "text": "Stop"
              }
            ]
          }
        ]
      },
      "marks": 4
    },
    {
      "id": "trace-tables.p-c-errors-b",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "This algorithm should output how many of 25 input heights are over 1.5 metres. It contains two errors. Give the line number of each error.\n```numbered\nCount ← 0\nFOR Index ← 1 TO 25\n    INPUT Height\n    Count ← 0\n    IF Height < 1.5\n      THEN\n        Count ← Count + 1\n    ENDIF\nNEXT Index\nOUTPUT Count\n```",
      "fields": [
        {
          "answers": [
            "4"
          ],
          "format": "denary",
          "label": "First error (line)"
        },
        {
          "answers": [
            "5"
          ],
          "format": "denary",
          "label": "Second error (line)"
        }
      ],
      "explanation": "Line 4 resets Count to 0 every time (it should be removed). Line 5 counts heights under 1.5; it should be IF Height > 1.5.",
      "form": "code"
    },
    {
      "id": "trace-tables.p-st-fix",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "This algorithm should input 10 numbers and output the average of the numbers that are greater than 0.\n```numbered\nTotal ← 0\nCount ← 0\nFOR Index ← 1 TO 10\n    INPUT Number\n    IF Number > 0\n      THEN\n        Total ← Total + Number\n    ENDIF\n    Count ← Count + 1\nNEXT Index\nOUTPUT Total / Count\n```",
      "parts": [
        {
          "kind": "typed",
          "id": "trace-tables.p-st-fix-1",
          "question": "Give the line number of the error.",
          "fields": [
            {
              "answers": [
                "9"
              ],
              "format": "denary",
              "label": "Line"
            }
          ],
          "explanation": "Line 9 counts every number, not just positive ones.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "trace-tables.p-st-fix-2",
          "question": "Explain the error and how to correct it.",
          "modelAnswer": "Count is increased for every number, so the average divides by 10 instead of the number of positive values.\nMove Count ← Count + 1 inside the IF, after line 7 (before ENDIF).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "trace-tables.p-st-fix-3",
          "question": "Explain a second problem that could happen if all ten numbers are negative, and how to avoid it.",
          "modelAnswer": "Count would be 0, so Total / Count would divide by zero (an error).\nCheck IF Count > 0 before dividing, and output a message otherwise.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
