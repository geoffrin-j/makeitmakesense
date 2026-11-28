import type { Topic } from "../../schema";
import { code } from "../code";

export const standardMethods: Topic = {
  id: "standard-methods",
  title: "Standard methods: totals, counts, searching and sorting",
  summary: "Find the top scorer, the class average or one name in a list of thousands. Totalling, counting, maximum, minimum and average, linear search and bubble sort.",
  minutes: 22,
  screens: [
    {
      type: "hook",
      messages: ["A teacher has the marks of 30 students in a list. She wants the total, the average, the highest and lowest mark, and how many students passed."],
      question: {
        kind: "mcq",
        id: "standard-methods.loop",
        question: "What will every one of these algorithms need?",
        options: [
          { text: "A loop that visits each mark in turn", correct: true, feedback: "Yes. Each method goes through the list once, updating a variable." },
          { text: "30 separate IF statements", feedback: "A loop does the same job with far less code." },
          { text: "A sort first", feedback: "None of these needs the list sorted." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Totalling** adds each value to a running total, which starts at 0. **Counting** adds 1 to a counter each time something happens. **Average** = total ÷ number of values.",
        code("Total ← 0", "PassCount ← 0", "FOR Index ← 1 TO 30", "    Total ← Total + Marks[Index]", "    IF Marks[Index] >= 50", "      THEN", "        PassCount ← PassCount + 1", "    ENDIF", "NEXT Index", "Average ← Total / 30"),
      ],
    },
    {
      type: "chat",
      messages: [
        "**Maximum and minimum:** set Max and Min to the first value (or to an impossibly low/high value), then compare every value and replace when you find a bigger or smaller one.",
        code("Max ← Marks[1]", "Min ← Marks[1]", "FOR Index ← 2 TO 30", "    IF Marks[Index] > Max", "      THEN", "        Max ← Marks[Index]", "    ENDIF", "    IF Marks[Index] < Min", "      THEN", "        Min ← Marks[Index]", "    ENDIF", "NEXT Index"),
      ],
    },
    {
      type: "trap",
      messages: ["A student sets Max ← 0 before the loop, to find the maximum temperature in winter, when all temperatures are below 0 °C."],
      question: {
        kind: "mcq",
        id: "standard-methods.max-zero",
        question: "What will the algorithm output?",
        options: [
          { text: "0, which isn't one of the temperatures", correct: true, feedback: "Yes. No value is ever bigger than 0, so Max never changes. Start with the first value instead." },
          { text: "The highest temperature", feedback: "Every temperature is below 0, so none replaces Max." },
          { text: "The lowest temperature", feedback: "The algorithm only looks for bigger values." },
          { text: "An error", feedback: "It runs; it just gives the wrong answer." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Linear search",
      statement: "A linear search checks each item in a list in turn, from the first, until the item is found or the end of the list is reached.",
    },
    {
      type: "chat",
      messages: [
        code("INPUT Target", "Found ← FALSE", "Index ← 1", "REPEAT", "    IF Names[Index] = Target", "      THEN", "        Found ← TRUE", "      ELSE", "        Index ← Index + 1", "    ENDIF", "UNTIL Found OR Index > 50", "IF Found", "  THEN", "    OUTPUT Target, \" found at position \", Index", "  ELSE", "    OUTPUT Target, \" not found\"", "ENDIF"),
        "A linear search works on an unsorted list. It stops early when the item is found.",
      ],
    },
    {
      type: "visual",
      visual: "search-sort",
      caption: "Try a linear search, then a bubble sort. Watch each comparison, and in the sort, each swap and each pass.",
    },
    {
      type: "name-it",
      term: "Bubble sort",
      statement: "A bubble sort compares each pair of neighbouring items and swaps them if they are in the wrong order. It repeats this in passes through the list until a pass makes no swaps, so the list is sorted.",
    },
    {
      type: "chat",
      messages: [
        "After the first pass, the largest value has \"bubbled\" to the end, so each pass can stop one place earlier.",
        code("Last ← 10", "REPEAT", "    Swapped ← FALSE", "    FOR Index ← 1 TO Last - 1", "        IF Values[Index] > Values[Index + 1]", "          THEN", "            Temp ← Values[Index]", "            Values[Index] ← Values[Index + 1]", "            Values[Index + 1] ← Temp", "            Swapped ← TRUE", "        ENDIF", "    NEXT Index", "    Last ← Last - 1", "UNTIL NOT Swapped OR Last = 1"),
        "Temp holds one value during a swap; without it, one value would be overwritten and lost.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "standard-methods.pass",
        question: "The list 5, 1, 4, 2 has one pass of a bubble sort (ascending). What is it after the pass?",
        options: [
          { text: "1, 4, 2, 5", correct: true, feedback: "Yes: swap 5,1 → 1,5,4,2; swap 5,4 → 1,4,5,2; swap 5,2 → 1,4,2,5." },
          { text: "1, 2, 4, 5", feedback: "That's fully sorted, which needs more than one pass." },
          { text: "1, 5, 4, 2", feedback: "That's only the first comparison; the pass continues." },
          { text: "5, 4, 2, 1", feedback: "That's descending order." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "standard-methods.teach",
      prompt: "Teach it: describe how a bubble sort puts a list of numbers into ascending order.",
      modelAnswer:
        "The bubble sort goes through the list comparing each pair of neighbouring numbers. If the first is bigger than the second, they are swapped, using a temporary variable so no value is lost. One complete pass through the list moves the largest number to the end. Passes are repeated, each one stopping a place earlier, until a pass makes no swaps (a flag records whether any swap happened); then the list is in order.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "standard-methods.exam-average",
          question: "Which two values are needed to calculate an average?",
          options: [
            { text: "The total and the number of values", correct: true, feedback: "Yes. Average = total ÷ count." },
            { text: "The maximum and the minimum", feedback: "Those give the range, not the average." },
            { text: "The first and last values", feedback: "Every value counts towards the average." },
            { text: "The total and the maximum", feedback: "Divide by how many values there are." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "standard-methods.exam-linear",
          question: "Describe how a linear search finds a name in a list. [3]",
          modelAnswer: "Start at the first item in the list.\nCompare each item with the name being searched for, one at a time, in order.\nStop when the name is found (output its position) or when the end of the list is reached (not found).",
        },
        {
          format: "structured",
          kind: "written",
          id: "standard-methods.exam-temp",
          question: "Explain why a bubble sort uses a variable such as Temp when swapping two values. [2]",
          modelAnswer: "When the first value is overwritten by the second, its value would be lost.\nTemp stores the first value so it can then be copied into the second position.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Totalling", meaning: "Keeping a running total: Total ← Total + Value (Total starts at 0)." },
        { term: "Counting", meaning: "Adding 1 to a counter each time: Count ← Count + 1 (Count starts at 0)." },
        { term: "Linear search", meaning: "Checking each item in turn, from the start, until the item is found or the list ends." },
        { term: "Bubble sort", meaning: "Repeatedly comparing neighbouring items and swapping them if in the wrong order, until a pass makes no swaps." },
      ],
      points: [
        "Average = total ÷ number of values.",
        "Max/Min: start with the first value, compare every other value, replace when bigger/smaller.",
        "Bubble sort: a Swapped flag ends the sort early; Temp keeps a value during a swap; each pass can stop one place earlier.",
      ],
      mistakes: ["Don't start Max at 0 if values can be negative.", "Don't forget to initialise totals and counters before the loop."],
      examTips: ["Show a bubble sort pass by writing the list after each swap."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "standard-methods.p-count-init",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before a loop that counts how many marks are over 50, what should the counter be set to?",
      "options": [
        {
          "text": "The first mark",
          "feedback": "That's how a maximum starts, not a count."
        },
        {
          "text": "50",
          "feedback": "50 is the pass mark, not the count."
        },
        {
          "text": "1",
          "feedback": "Starting at 1 would count one too many."
        },
        {
          "text": "0",
          "correct": true,
          "feedback": "Yes. Nothing has been counted yet."
        }
      ]
    },
    {
      "id": "standard-methods.p-short-counting",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe how counting is done in an algorithm.",
      "modelAnswer": "A counter variable is set to 0 before the loop.\nEach time the event happens, 1 is added to it: Count ← Count + 1.",
      "form": "short"
    },
    {
      "id": "standard-methods.p-t-pass",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the trace table for this algorithm. The marks input are 35, 62, 40, 18.\n```\nPasses ← 0\nFOR Student ← 1 TO 4\n    INPUT Mark\n    IF Mark >= 40\n      THEN\n        Passes ← Passes + 1\n    ENDIF\nNEXT Student\nOUTPUT Passes\n```",
      "columns": [
        "Mark",
        "Passes",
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
          "35",
          "0",
          ""
        ],
        [
          "62",
          "1",
          ""
        ],
        [
          "40",
          "2",
          ""
        ],
        [
          "18",
          "",
          "2"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "Passes starts at 0 and increases for 62 and 40 (40 >= 40 is true). Output: 2.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "standard-methods.p-c-total5",
      "kind": "written",
      "marks": 4,
      "level": "easy",
      "question": "Write pseudocode to input 5 numbers and output their total.",
      "modelAnswer": "Initialises a total to 0 before the loop.\nUses a loop that runs 5 times (e.g. FOR … 1 TO 5).\nInputs a number inside the loop and adds it to the total.\nOutputs the total after the loop.\n```\nTotal ← 0\nFOR Count ← 1 TO 5\n    INPUT Number\n    Total ← Total + Number\nNEXT Count\nOUTPUT Total\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "standard-methods.p-c-positives",
      "kind": "written",
      "marks": 4,
      "level": "easy",
      "question": "Write pseudocode to input 20 numbers and output how many of them are positive (greater than 0).",
      "modelAnswer": "Initialises a counter to 0 before the loop.\nLoops 20 times, inputting a number each time.\nUses IF Number > 0 to add 1 to the counter.\nOutputs the counter after the loop.\n```\nCount ← 0\nFOR Index ← 1 TO 20\n    INPUT Number\n    IF Number > 0\n      THEN\n        Count ← Count + 1\n    ENDIF\nNEXT Index\nOUTPUT Count\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "standard-methods.p-c-fill",
      "kind": "typed",
      "marks": 3,
      "level": "easy",
      "question": "Complete the missing parts of this algorithm, which counts how many of 10 input temperatures are below 0.\n```\nCount ← (i)\nFOR Day ← 1 TO 10\n    INPUT Temperature\n    IF Temperature (ii)\n      THEN\n        Count ← (iii)\n    ENDIF\nNEXT Day\nOUTPUT Count\n```",
      "fields": [
        {
          "answers": [
            "0"
          ],
          "format": "denary",
          "label": "(i)"
        },
        {
          "answers": [
            "< 0",
            "<0"
          ],
          "format": "text",
          "label": "(ii)"
        },
        {
          "answers": [
            "Count + 1",
            "Count+1",
            "1 + Count",
            "1+Count"
          ],
          "format": "text",
          "label": "(iii)"
        }
      ],
      "explanation": "The count starts at 0; the condition is Temperature < 0; each match adds 1: Count + 1.",
      "form": "code"
    },
    {
      "id": "standard-methods.p-max-init",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An algorithm finds the highest of 10 temperatures, some of which are below 0. What should Max be set to before the loop?",
      "options": [
        {
          "text": "−1",
          "feedback": "All values might be below −1."
        },
        {
          "text": "0",
          "feedback": "If all values are negative, Max would wrongly stay 0."
        },
        {
          "text": "100",
          "feedback": "Nothing would ever be bigger than 100."
        },
        {
          "text": "The first temperature",
          "correct": true,
          "feedback": "Yes. It then compares the rest with a real value."
        }
      ]
    },
    {
      "id": "standard-methods.p-linear-unsorted",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which statement about a linear search is true?",
      "options": [
        {
          "text": "It sorts the list as it searches",
          "feedback": "It doesn't change the list."
        },
        {
          "text": "The list must be sorted first",
          "feedback": "That's not needed for a linear search."
        },
        {
          "text": "It works on a list that is not sorted",
          "correct": true,
          "feedback": "Yes. It checks each item in turn."
        },
        {
          "text": "It always checks every item",
          "feedback": "It stops when the item is found."
        }
      ]
    },
    {
      "id": "standard-methods.p-short-temp",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why a bubble sort uses a temporary variable when swapping two values.",
      "modelAnswer": "When one value is overwritten by the other, its original value would be lost.\nThe temporary variable stores it so it can be copied into the other position.",
      "form": "short"
    },
    {
      "id": "standard-methods.p-desc-linear",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how a linear search finds whether a name is in a list of 50 names.",
      "modelAnswer": "Start at the first name in the list.\nCompare each name with the name being searched for, in turn.\nStop when it is found (output the position) or when all 50 names have been checked (output not found).",
      "form": "descriptive"
    },
    {
      "id": "standard-methods.p-g-methods",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) the standard method each statement belongs to.",
      "columns": [
        "Totalling",
        "Counting",
        "Linear search",
        "Bubble sort"
      ],
      "rows": [
        {
          "label": "Compares neighbouring items and swaps them",
          "answer": [
            3
          ]
        },
        {
          "label": "Adds each value to a running total",
          "answer": [
            0
          ]
        },
        {
          "label": "Checks each item in turn until found",
          "answer": [
            2
          ]
        },
        {
          "label": "Adds 1 each time a condition is met",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Swapping neighbours: bubble sort. Running total: totalling. Checking each item: linear search. Adding 1: counting.",
      "form": "table"
    },
    {
      "id": "standard-methods.p-t-maxmin",
      "kind": "trace",
      "level": "average",
      "question": "Complete the trace table. Values holds 7, 3, 12, 5, 1 at indexes 1 to 5.\n```\nMax ← Values[1]\nMin ← Values[1]\nFOR Index ← 2 TO 5\n    IF Values[Index] > Max\n      THEN\n        Max ← Values[Index]\n    ENDIF\n    IF Values[Index] < Min\n      THEN\n        Min ← Values[Index]\n    ENDIF\nNEXT Index\nOUTPUT Max\nOUTPUT Min\n```",
      "columns": [
        "Index",
        "Max",
        "Min",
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
          "2",
          "7",
          "7",
          ""
        ],
        [
          "3",
          "12",
          "3",
          ""
        ],
        [
          "4",
          "",
          "",
          ""
        ],
        [
          "5",
          "",
          "1",
          "12"
        ],
        [
          "",
          "",
          "",
          "1"
        ],
        [
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "Max: 7 then 12. Min: 7, 3, then 1. Index runs 2 to 5. Outputs 12 then 1.",
      "form": "trace",
      "marks": 4
    },
    {
      "id": "standard-methods.p-t-search",
      "kind": "trace",
      "level": "average",
      "question": "Complete the trace table when Target is \\\"Eve\\\". Names holds \\\"Ali\\\", \\\"Bo\\\", \\\"Eve\\\", \\\"Kim\\\" at indexes 1 to 4.\n```\nFound ← FALSE\nIndex ← 1\nREPEAT\n    IF Names[Index] = Target\n      THEN\n        Found ← TRUE\n      ELSE\n        Index ← Index + 1\n    ENDIF\nUNTIL Found OR Index > 4\nIF Found\n  THEN\n    OUTPUT Index\n  ELSE\n    OUTPUT \"Not found\"\nENDIF\n```",
      "columns": [
        "Index",
        "Found",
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
        ]
      ],
      "answer": [
        [
          "1",
          "FALSE",
          ""
        ],
        [
          "2",
          "",
          ""
        ],
        [
          "3",
          "TRUE",
          "3"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "Index goes 1, 2, 3; at index 3 Names[3] = \"Eve\", so Found becomes TRUE and 3 is output.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "standard-methods.p-c-average",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Write pseudocode to input 30 test marks, then output the average mark and the highest mark.",
      "modelAnswer": "Initialises Total to 0 (and Highest, e.g. to −1 or the first mark).\nLoops 30 times, inputting a mark each time.\nAdds each mark to Total.\nUpdates Highest when a mark is greater than it.\nOutputs Total / 30 and Highest after the loop.\n```\nTotal ← 0\nHighest ← -1\nFOR Student ← 1 TO 30\n    INPUT Mark\n    Total ← Total + Mark\n    IF Mark > Highest\n      THEN\n        Highest ← Mark\n    ENDIF\nNEXT Student\nOUTPUT \"Average: \", Total / 30\nOUTPUT \"Highest: \", Highest\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "standard-methods.p-c-search",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "An array Codes[1:100] holds product codes. Write pseudocode to input a code and use a linear search to output its position, or \\\"Not found\\\".",
      "modelAnswer": "Inputs the code to search for.\nSets Found to FALSE and the index to 1 before the loop.\nCompares Codes[Index] with the code, setting Found to TRUE if equal, otherwise adding 1 to the index.\nStops the loop when found or when the index passes 100.\nOutputs the position if found, otherwise \"Not found\".\n```\nINPUT Target\nFound ← FALSE\nIndex ← 1\nREPEAT\n    IF Codes[Index] = Target\n      THEN\n        Found ← TRUE\n      ELSE\n        Index ← Index + 1\n    ENDIF\nUNTIL Found OR Index > 100\nIF Found\n  THEN\n    OUTPUT Index\n  ELSE\n    OUTPUT \"Not found\"\nENDIF\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "standard-methods.p-st-sort",
      "kind": "case",
      "marks": 9,
      "level": "average",
      "passage": "An array Values[1:4] holds 9, 4, 7, 2. A bubble sort puts it in ascending order. Part of the algorithm is:\n```\nFOR Index ← 1 TO 3\n    IF Values[Index] > Values[Index + 1]\n      THEN\n        Temp ← Values[Index]\n        Values[Index] ← Values[Index + 1]\n        Values[Index + 1] ← Temp\n    ENDIF\nNEXT Index\n```",
      "parts": [
        {
          "kind": "trace",
          "id": "standard-methods.p-st-sort-1",
          "question": "Complete the trace table for one pass (V1 to V4 are Values[1] to Values[4]).",
          "columns": [
            "Index",
            "Temp",
            "V1",
            "V2",
            "V3",
            "V4"
          ],
          "rows": [
            [
              null,
              null,
              null,
              null,
              null,
              null
            ],
            [
              null,
              null,
              null,
              null,
              null,
              null
            ],
            [
              null,
              null,
              null,
              null,
              null,
              null
            ],
            [
              null,
              null,
              null,
              null,
              null,
              null
            ],
            [
              null,
              null,
              null,
              null,
              null,
              null
            ]
          ],
          "answer": [
            [
              "1",
              "9",
              "9",
              "4",
              "7",
              "2"
            ],
            [
              "2",
              "9",
              "4",
              "9",
              "",
              ""
            ],
            [
              "3",
              "9",
              "",
              "7",
              "9",
              ""
            ],
            [
              "",
              "",
              "",
              "",
              "2",
              "9"
            ],
            [
              "",
              "",
              "",
              "",
              "",
              ""
            ]
          ],
          "explanation": "9 > 4: swap (Temp 9); 9 > 7: swap; 9 > 2: swap. After the pass: 4, 7, 2, 9.",
          "marks": 6
        },
        {
          "kind": "typed",
          "id": "standard-methods.p-st-sort-2",
          "question": "Write the list after this first pass, separated by commas.",
          "fields": [
            {
              "answers": [
                "4,7,2,9",
                "4, 7, 2, 9"
              ],
              "format": "text",
              "label": "List"
            }
          ],
          "explanation": "4, 7, 2, 9: the largest value has moved to the end.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "standard-methods.p-st-sort-3",
          "question": "Explain how the full algorithm knows when the list is sorted.",
          "modelAnswer": "A flag (e.g. Swapped) records whether any swap was made in a pass.\nWhen a pass makes no swaps, the list is sorted and the loop stops.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "standard-methods.p-bubble-passes",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A bubble sort with a Swapped flag sorts the list 1, 2, 3, 5, 4. How many passes does it make?",
      "options": [
        {
          "text": "4",
          "feedback": "The Swapped flag stops it early."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "Yes. Pass 1 swaps 5 and 4; pass 2 makes no swaps, so it stops."
        },
        {
          "text": "1",
          "feedback": "The flag needs a pass with no swaps before it stops."
        },
        {
          "text": "5",
          "feedback": "It never needs more passes than items − 1."
        }
      ]
    },
    {
      "id": "standard-methods.p-short-stop",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why a linear search on an unsorted list of 1000 items might check all 1000 items.",
      "modelAnswer": "The item might be the last one, or not in the list at all.\nThe search can only stop early when the item is found.",
      "form": "short"
    },
    {
      "id": "standard-methods.p-desc-bubble",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Describe how a bubble sort puts a list into ascending order, including how it knows when to stop.",
      "modelAnswer": "Neighbouring pairs of items are compared, starting from the beginning of the list.\nIf a pair is in the wrong order, they are swapped (using a temporary variable).\nThis is repeated to the end of the list (one pass), which moves the largest item to the end.\nPasses are repeated until a pass makes no swaps (a flag records this), so the list is sorted.",
      "form": "descriptive"
    },
    {
      "id": "standard-methods.p-t-search-miss",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the trace table when Target is \\\"Zed\\\". Names holds \\\"Ali\\\", \\\"Bo\\\", \\\"Eve\\\", \\\"Kim\\\" at indexes 1 to 4.\n```\nFound ← FALSE\nIndex ← 1\nREPEAT\n    IF Names[Index] = Target\n      THEN\n        Found ← TRUE\n      ELSE\n        Index ← Index + 1\n    ENDIF\nUNTIL Found OR Index > 4\nIF Found\n  THEN\n    OUTPUT Index\n  ELSE\n    OUTPUT \"Not found\"\nENDIF\n```",
      "columns": [
        "Index",
        "Found",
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
        ]
      ],
      "answer": [
        [
          "1",
          "FALSE",
          ""
        ],
        [
          "2",
          "",
          ""
        ],
        [
          "3",
          "",
          ""
        ],
        [
          "4",
          "",
          ""
        ],
        [
          "5",
          "",
          "Not found"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "Index goes up to 5 without a match; Found stays FALSE; \"Not found\" is output.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "standard-methods.p-t-bubble-b",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the trace table for one pass of this bubble sort. Values holds 5, 8, 3, 6 (V1 to V4).\n```\nFOR Index ← 1 TO 3\n    IF Values[Index] > Values[Index + 1]\n      THEN\n        Temp ← Values[Index]\n        Values[Index] ← Values[Index + 1]\n        Values[Index + 1] ← Temp\n    ENDIF\nNEXT Index\n```",
      "columns": [
        "Index",
        "Temp",
        "V1",
        "V2",
        "V3",
        "V4"
      ],
      "rows": [
        [
          null,
          null,
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null,
          null,
          null
        ],
        [
          null,
          null,
          null,
          null,
          null,
          null
        ]
      ],
      "answer": [
        [
          "1",
          "",
          "5",
          "8",
          "3",
          "6"
        ],
        [
          "2",
          "8",
          "",
          "3",
          "8",
          ""
        ],
        [
          "3",
          "8",
          "",
          "",
          "6",
          "8"
        ],
        [
          "",
          "",
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "5 < 8: no swap. 8 > 3: swap (Temp 8). 8 > 6: swap (Temp 8). After the pass: 5, 3, 6, 8.",
      "form": "trace",
      "marks": 6
    },
    {
      "id": "standard-methods.p-c-bubble",
      "kind": "written",
      "marks": 6,
      "level": "difficult",
      "question": "An array Scores[1:20] holds integers. Write pseudocode for a bubble sort that sorts Scores into descending order (highest first) and stops when a pass makes no swaps.",
      "modelAnswer": "Uses an outer loop that repeats until no swaps are made (e.g. REPEAT … UNTIL NOT Swapped).\nSets Swapped to FALSE at the start of each pass.\nUses an inner loop over Index 1 to 19 (or to Last − 1).\nCompares Scores[Index] < Scores[Index + 1] (descending order).\nSwaps the two values using a temporary variable.\nSets Swapped to TRUE when a swap is made.\n```\nREPEAT\n    Swapped ← FALSE\n    FOR Index ← 1 TO 19\n        IF Scores[Index] < Scores[Index + 1]\n          THEN\n            Temp ← Scores[Index]\n            Scores[Index] ← Scores[Index + 1]\n            Scores[Index + 1] ← Temp\n            Swapped ← TRUE\n        ENDIF\n    NEXT Index\nUNTIL NOT Swapped\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "standard-methods.p-c-minmax-rogue",
      "kind": "written",
      "marks": 6,
      "level": "difficult",
      "question": "Write pseudocode to input positive numbers until −1 is entered. Then output the smallest number, the largest number and the average (not counting −1). Assume at least one number is entered.",
      "modelAnswer": "Inputs the first number before the loop and sets Smallest and Largest to it.\nUses a pre-condition loop WHILE Number <> -1.\nAdds each number to a total and adds 1 to a count.\nUpdates Smallest and Largest with IF comparisons.\nInputs the next number at the end of the loop body.\nOutputs Smallest, Largest and Total / Count after the loop.\n```\nINPUT Number\nSmallest ← Number\nLargest ← Number\nTotal ← 0\nCount ← 0\nWHILE Number <> -1 DO\n    Total ← Total + Number\n    Count ← Count + 1\n    IF Number < Smallest\n      THEN\n        Smallest ← Number\n    ENDIF\n    IF Number > Largest\n      THEN\n        Largest ← Number\n    ENDIF\n    INPUT Number\nENDWHILE\nOUTPUT Smallest, Largest, Total / Count\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "standard-methods.p-st-search-plan",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A shop stores 500 product names in an array Products[1:500]. A user types a product name to find whether it is in stock.",
      "parts": [
        {
          "kind": "written",
          "id": "standard-methods.p-st-search-plan-1",
          "question": "Explain why a linear search is suitable here.",
          "modelAnswer": "The names are not necessarily in order, and a linear search works on an unsorted list.\nIt checks each name in turn until the product is found (or the end is reached).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "standard-methods.p-st-search-plan-2",
          "question": "Write pseudocode to input a product name and output \\\"In stock\\\" if it is in the array, or \\\"Not stocked\\\" if it is not.",
          "modelAnswer": "Inputs the product name to search for.\nInitialises Found to FALSE and Index to 1.\nLoops, comparing Products[Index] with the name and setting Found to TRUE on a match, otherwise adding 1 to Index.\nStops when Found is TRUE or Index > 500.\nOutputs \"In stock\" or \"Not stocked\" after the loop.\n```\nINPUT Item\nFound ← FALSE\nIndex ← 1\nREPEAT\n    IF Products[Index] = Item\n      THEN\n        Found ← TRUE\n      ELSE\n        Index ← Index + 1\n    ENDIF\nUNTIL Found OR Index > 500\nIF Found\n  THEN\n    OUTPUT \"In stock\"\n  ELSE\n    OUTPUT \"Not stocked\"\nENDIF\n```",
          "marks": 5,
          "code": true
        },
        {
          "kind": "mcq",
          "id": "standard-methods.p-st-search-plan-3",
          "question": "What is the most comparisons the search could need?",
          "options": [
            {
              "text": "250",
              "feedback": "That's the average, not the most."
            },
            {
              "text": "1",
              "feedback": "That's the fewest, if it is first."
            },
            {
              "text": "501",
              "feedback": "There are only 500 items."
            },
            {
              "text": "500",
              "correct": true,
              "feedback": "Yes, if the item is last or missing."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
