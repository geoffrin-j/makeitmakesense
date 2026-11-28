import type { Topic } from "../../schema";
import { code } from "../code";

export const arrays: Topic = {
  id: "arrays",
  title: "Arrays: 1D and 2D",
  summary: "Thirty names in thirty variables, or one list with thirty slots? One-dimensional and two-dimensional arrays, indexes, and filling and reading them with loops.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A teacher needs to store the names of 30 students. A student suggests 30 variables: Name1, Name2, … Name30."],
      question: {
        kind: "mcq",
        id: "arrays.why",
        question: "What's the problem with that?",
        options: [
          { text: "You can't loop through 30 separate variables; an array lets one loop visit every name", correct: true, feedback: "Yes. An array uses an index, so a loop variable can pick each element." },
          { text: "Computers can only have 10 variables", feedback: "There's no such limit." },
          { text: "Nothing: it's the best way", feedback: "It makes totalling, searching and sorting very long-winded." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Array",
      statement: "An array is a fixed-length data structure of elements of the same data type, stored under one identifier. Each element is reached by its index (position) in square brackets.",
    },
    {
      type: "chat",
      messages: [
        "Declaring and using a 1D array (here the first index is 1; it can be 0 or 1, and the declaration says which):\n" + code("DECLARE Names : ARRAY[1:30] OF STRING", "Names[1] ← \"Asha\"", "OUTPUT Names[1]"),
        "The index can be a variable, so a loop can fill or read the whole array:\n" + code("FOR Index ← 1 TO 30", "    OUTPUT \"Enter name \", Index", "    INPUT Names[Index]", "NEXT Index"),
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "arrays.index",
        question: "Scores holds 12, 7, 19, 4 at indexes 1 to 4. What is Scores[2] + Scores[4]?",
        options: [
          { text: "11", correct: true, feedback: "Yes: 7 + 4." },
          { text: "31", feedback: "That's Scores[1] + Scores[3]." },
          { text: "6", feedback: "That adds the indexes, not the values." },
          { text: "23", feedback: "Check which value is at each index." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **2D array** is like a table with rows and columns. Each element needs two indexes: [row, column].\n" + code("DECLARE Marks : ARRAY[1:30, 1:3] OF INTEGER", "Marks[5, 2] ← 78"),
        "That stores 3 marks for each of 30 students; Marks[5, 2] is student 5's second mark. Nested loops visit every element:\n" + code("FOR Student ← 1 TO 30", "    Total ← 0", "    FOR Test ← 1 TO 3", "        Total ← Total + Marks[Student, Test]", "    NEXT Test", "    OUTPUT \"Student \", Student, \" total \", Total", "NEXT Student"),
      ],
    },
    {
      type: "trap",
      messages: ["Names is declared as ARRAY[1:30]. A loop runs FOR Index ← 1 TO 31 and reads Names[Index]."],
      question: {
        kind: "mcq",
        id: "arrays.bounds",
        question: "What goes wrong?",
        options: [
          { text: "Names[31] doesn't exist: the index is out of the array's range", correct: true, feedback: "Yes. The upper bound is 30." },
          { text: "Nothing: arrays grow when needed", feedback: "Arrays have a fixed length." },
          { text: "It skips Names[1]", feedback: "It starts at 1; the problem is the end." },
          { text: "It reads Names[30] twice", feedback: "It tries to read a 31st element." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "arrays.teach",
      prompt: "Teach it: explain why arrays are useful, and how a 2D array could store the scores of 4 players over 10 rounds of a game.",
      modelAnswer:
        "An array stores many values of the same type under one name, and each element is reached by an index, so a loop can process every element with a few lines of code instead of using many separate variables. For 4 players over 10 rounds, declare a 2D array such as Scores : ARRAY[1:4, 1:10] OF INTEGER: the first index is the player and the second the round, so Scores[2, 7] is player 2's score in round 7. Nested loops, one over players and one over rounds, can then total each player's scores.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "arrays.exam-elements",
          question: "How many elements does ARRAY[1:5, 1:4] OF INTEGER have?",
          options: [
            { text: "20", correct: true, feedback: "Yes: 5 rows × 4 columns." },
            { text: "9", feedback: "Multiply the sizes: 5 × 4." },
            { text: "5", feedback: "That's just the first dimension." },
            { text: "14", feedback: "5 × 4 = 20." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "arrays.exam-write",
          question: "An array Temps[1:7] holds a week's temperatures. Write pseudocode to output the average temperature. [4]",
          code: true,
          modelAnswer: "Initialises a total to 0.\nLoops through indexes 1 to 7.\nAdds Temps[Index] to the total inside the loop.\nDivides the total by 7 and outputs the average after the loop.\n```\nTotal ← 0\nFOR Day ← 1 TO 7\n    Total ← Total + Temps[Day]\nNEXT Day\nOUTPUT Total / 7\n```",
        },
        {
          format: "structured",
          kind: "written",
          id: "arrays.exam-why",
          question: "Explain why a programmer would use an array instead of separate variables to store 100 prices. [2]",
          modelAnswer: "All 100 prices can be stored under one identifier, with an index for each.\nA loop can then process every price with a few lines of code (instead of 100 separate statements).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Array", meaning: "A fixed-length structure of elements of the same data type, under one identifier, accessed by index." },
        { term: "Index", meaning: "The position of an element in an array (the first index may be 0 or 1)." },
      ],
      points: [
        "1D: DECLARE Name : ARRAY[1:30] OF STRING; Name[Index].",
        "2D: DECLARE Grid : ARRAY[1:3, 1:3] OF CHAR; Grid[Row, Column]; elements = rows × columns.",
        "Fill or read with a FOR loop; a 2D array with nested FOR loops.",
      ],
      mistakes: ["Don't go past the upper bound of an array."],
      examTips: ["Use the loop variable as the index: Names[Index]."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "arrays.p-index",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Names is declared as ARRAY[1:5] OF STRING. Which statement stores \\\"Ravi\\\" in the third element?",
      "options": [
        {
          "text": "3[Names] ← \"Ravi\"",
          "feedback": "The identifier comes first."
        },
        {
          "text": "Names ← \"Ravi\"",
          "feedback": "That doesn't say which element."
        },
        {
          "text": "Names[3] ← \"Ravi\"",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Names(3) = \"Ravi\"",
          "feedback": "Arrays use square brackets and ←."
        }
      ]
    },
    {
      "id": "arrays.p-desc-array",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe what an array is and how its elements are accessed.",
      "modelAnswer": "An array is a data structure that holds several values of the same data type under one identifier.\nIt has a fixed number of elements.\nEach element is accessed by its index (position) in square brackets, e.g. Names[3].",
      "form": "descriptive"
    },
    {
      "id": "arrays.p-c-fill",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write pseudocode to input 10 names into the array Names[1:10].",
      "modelAnswer": "Uses a FOR loop from 1 to 10.\nInputs a value inside the loop.\nStores it using the loop variable as the index: Names[Index].\n```\nFOR Index ← 1 TO 10\n    OUTPUT \"Enter name \", Index\n    INPUT Names[Index]\nNEXT Index\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "arrays.p-elements",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many elements does DECLARE Seats : ARRAY[1:10, 1:6] OF BOOLEAN have?",
      "options": [
        {
          "text": "6",
          "feedback": "That's the other dimension."
        },
        {
          "text": "10",
          "feedback": "That's one dimension."
        },
        {
          "text": "60",
          "correct": true,
          "feedback": "Yes: 10 × 6."
        },
        {
          "text": "16",
          "feedback": "Multiply the dimensions."
        }
      ]
    },
    {
      "id": "arrays.p-short-2d",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 2D array Marks[1:30, 1:4] stores marks. Explain what Marks[12, 3] holds.",
      "modelAnswer": "The first index (12) is the student (row) and the second (3) is the test (column).\nSo it holds student 12's mark for test 3.",
      "form": "short"
    },
    {
      "id": "arrays.p-t-2d",
      "kind": "trace",
      "level": "average",
      "question": "Complete the trace table. Score[1:3, 1:3] holds rows (4, 7, 2), (5, 5, 9) and (1, 0, 6).\n```\nFOR Row ← 1 TO 3\n    RowTotal ← 0\n    FOR Col ← 1 TO 3\n        RowTotal ← RowTotal + Score[Row, Col]\n    NEXT Col\n    OUTPUT RowTotal\nNEXT Row\n```",
      "columns": [
        "Row",
        "RowTotal",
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
          "0",
          ""
        ],
        [
          "",
          "4",
          ""
        ],
        [
          "",
          "11",
          ""
        ],
        [
          "2",
          "13",
          "13"
        ],
        [
          "",
          "0",
          ""
        ],
        [
          "",
          "5",
          ""
        ],
        [
          "",
          "10",
          ""
        ],
        [
          "3",
          "19",
          "19"
        ],
        [
          "",
          "0",
          ""
        ],
        [
          "",
          "1",
          ""
        ],
        [
          "",
          "1",
          ""
        ],
        [
          "",
          "7",
          "7"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "Each row starts at 0 and adds its three values: 13, 19 and 7.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "arrays.p-c-max-array",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "An array Rain[1:31] holds the rainfall for each day of a month. Write pseudocode to output the highest rainfall and the day it fell on.",
      "modelAnswer": "Sets the highest to Rain[1] and the day to 1 before the loop.\nLoops through days 2 to 31.\nCompares Rain[Day] with the highest so far.\nUpdates both the highest and the day when it is bigger.\nOutputs the highest rainfall and the day after the loop.\n```\nHighest ← Rain[1]\nBestDay ← 1\nFOR Day ← 2 TO 31\n    IF Rain[Day] > Highest\n      THEN\n        Highest ← Rain[Day]\n        BestDay ← Day\n    ENDIF\nNEXT Day\nOUTPUT \"Highest: \", Highest, \" on day \", BestDay\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "arrays.p-st-temps",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A weather station records the temperature at noon for 7 days in the array Temp[1:7].",
      "parts": [
        {
          "kind": "written",
          "id": "arrays.p-st-temps-1",
          "question": "Write a declaration for the array.",
          "modelAnswer": "DECLARE Temp : ARRAY[1:7] OF REAL.",
          "marks": 1,
          "code": true
        },
        {
          "kind": "written",
          "id": "arrays.p-st-temps-2",
          "question": "Write pseudocode to input the 7 temperatures into the array.",
          "modelAnswer": "A FOR loop from 1 to 7.\nAn INPUT inside the loop (with a prompt).\nStores each value in Temp[Day], using the loop variable as the index.\n```\nFOR Day ← 1 TO 7\n    OUTPUT \"Temperature for day \", Day\n    INPUT Temp[Day]\nNEXT Day\n```",
          "marks": 3,
          "code": true
        },
        {
          "kind": "written",
          "id": "arrays.p-st-temps-3",
          "question": "Write pseudocode to output how many days were above 30 degrees.",
          "modelAnswer": "Initialises a counter to 0.\nLoops through the array, adding 1 when Temp[Day] > 30.\nOutputs the counter after the loop.\n```\nHot ← 0\nFOR Day ← 1 TO 7\n    IF Temp[Day] > 30\n      THEN\n        Hot ← Hot + 1\n    ENDIF\nNEXT Day\nOUTPUT Hot\n```",
          "marks": 3,
          "code": true
        }
      ],
      "form": "structured"
    },
    {
      "id": "arrays.p-short-index-var",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why the index of an array can be a variable, and why this is useful.",
      "modelAnswer": "The index is any expression that gives an integer, so a variable such as a loop counter can be used.\nA loop can then visit every element in turn with only a few statements.",
      "form": "short"
    },
    {
      "id": "arrays.p-t-fill",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the trace table.\n```\nDECLARE Values : ARRAY[1:5] OF INTEGER\nFOR Index ← 1 TO 5\n    Values[Index] ← Index * Index - 1\nNEXT Index\nTotal ← 0\nFOR Index ← 2 TO 5 STEP 2\n    Total ← Total + Values[Index]\nNEXT Index\nOUTPUT Total\n```",
      "columns": [
        "Index",
        "Values[Index]",
        "Total",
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
          "1",
          "0",
          "",
          ""
        ],
        [
          "2",
          "3",
          "",
          ""
        ],
        [
          "3",
          "8",
          "",
          ""
        ],
        [
          "4",
          "15",
          "",
          ""
        ],
        [
          "5",
          "24",
          "0",
          ""
        ],
        [
          "2",
          "",
          "3",
          ""
        ],
        [
          "4",
          "",
          "18",
          "18"
        ],
        [
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "The first loop stores 0, 3, 8, 15, 24. Then Total starts at 0 and the second loop (Index 2, 4) adds Values[2] and Values[4]: 3, then 18, which is output.",
      "form": "trace",
      "marks": 4
    },
    {
      "id": "arrays.p-c-2d-avg",
      "kind": "written",
      "marks": 6,
      "level": "difficult",
      "question": "Marks[1:25, 1:3] holds three test marks for each of 25 students. Write pseudocode to output each student's average mark, and then the number of students whose average is 50 or more.",
      "modelAnswer": "Initialises a counter for averages of 50 or more.\nAn outer loop over the 25 students.\nSets a student total to 0 inside the outer loop.\nAn inner loop over the 3 tests, adding Marks[Student, Test].\nCalculates and outputs the average (total / 3) for each student.\nCounts averages >= 50 and outputs the count after the loops.\n```\nPassCount ← 0\nFOR Student ← 1 TO 25\n    Total ← 0\n    FOR Test ← 1 TO 3\n        Total ← Total + Marks[Student, Test]\n    NEXT Test\n    Average ← Total / 3\n    OUTPUT \"Student \", Student, \": \", Average\n    IF Average >= 50\n      THEN\n        PassCount ← PassCount + 1\n    ENDIF\nNEXT Student\nOUTPUT PassCount\n```",
      "form": "code",
      "code": true
    },
  ],
  // practice-bank:end
};
