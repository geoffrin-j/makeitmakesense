import type { Topic } from "../../schema";
import { code } from "../code";

export const iteration: Topic = {
  id: "iteration",
  title: "Iteration: FOR, REPEAT and WHILE",
  summary: "Print 100 certificates, keep asking until the PIN is right, keep playing while lives remain. Count-controlled, post-condition and pre-condition loops.",
  minutes: 20,
  screens: [
    {
      type: "hook",
      messages: ["A cash machine asks for your PIN. It doesn't know how many tries you'll need, but it must ask at least once."],
      question: {
        kind: "mcq",
        id: "iteration.atleast",
        question: "What kind of loop fits best?",
        options: [
          { text: "One that checks its condition at the end, so the body always runs at least once", correct: true, feedback: "Yes. That's a post-condition loop: REPEAT … UNTIL." },
          { text: "One that runs exactly 3 times", feedback: "A correct PIN on the first try should stop the loop." },
          { text: "No loop: ask once", feedback: "A wrong PIN must be asked for again." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Iteration",
      statement: "Iteration is repeating a set of statements. Count-controlled loops (FOR) repeat a set number of times; post-condition loops (REPEAT … UNTIL) test at the end and run at least once; pre-condition loops (WHILE … DO … ENDWHILE) test at the start and may not run at all.",
    },
    {
      type: "chat",
      messages: [
        "**Count-controlled:** use when you know how many times.\n" + code("FOR Count ← 1 TO 5", "    OUTPUT Count * Count", "NEXT Count"),
        "STEP changes the increment, and it can be negative: `FOR Count ← 10 TO 0 STEP -2` gives 10, 8, 6, 4, 2, 0.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Post-condition (REPEAT):** the condition is tested after the body, so it runs at least once. It stops when the condition becomes TRUE.\n" + code("REPEAT", "    INPUT Pin", "UNTIL Pin = 4321"),
        "**Pre-condition (WHILE):** the condition is tested first; it runs while the condition is TRUE, and may run zero times.\n" + code("INPUT Number", "WHILE Number <> -1 DO", "    Total ← Total + Number", "    INPUT Number", "ENDWHILE"),
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "iteration.zero",
        question: "Lives starts at 0. Which loop's body runs once, and which doesn't run at all?\nA: `WHILE Lives > 0 DO … ENDWHILE`\nB: `REPEAT … UNTIL Lives = 0`",
        options: [
          { text: "A doesn't run at all; B runs once", correct: true, feedback: "Yes. WHILE tests first (0 > 0 is false); REPEAT runs, then tests." },
          { text: "Both run once", feedback: "WHILE tests before running." },
          { text: "Neither runs", feedback: "REPEAT always runs at least once." },
          { text: "A runs once; B doesn't run", feedback: "It's the other way round." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Loops do the **totalling** and **counting** you met in standard methods. Loops can also be **nested**: an inner loop runs completely for each turn of the outer loop.",
        code("FOR Row ← 1 TO 3", "    FOR Column ← 1 TO 4", "        OUTPUT Row * Column", "    NEXT Column", "NEXT Row"),
        "The inner OUTPUT runs 3 × 4 = 12 times.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes:\n" + code("Count ← 1", "WHILE Count <= 10 DO", "    OUTPUT Count", "ENDWHILE")],
      question: {
        kind: "mcq",
        id: "iteration.infinite",
        question: "What happens?",
        options: [
          { text: "It outputs 1 forever: Count never changes, so the condition is always true", correct: true, feedback: "Yes. It needs Count ← Count + 1 inside the loop." },
          { text: "It outputs 1 to 10", feedback: "Nothing increases Count." },
          { text: "It doesn't run", feedback: "1 <= 10 is true, so it runs." },
          { text: "It outputs 10", feedback: "Count stays at 1." },
        ],
      },
    },
    {
      type: "visual",
      visual: "trace-stepper",
      caption: "Choose the loops examples and step through them. Watch when each condition is tested.",
    },
    {
      type: "explain-it",
      id: "iteration.teach",
      prompt: "Teach it: compare the three types of loop, saying when each is the best choice.",
      modelAnswer:
        "A count-controlled FOR loop repeats a fixed number of times, so it is best when you know how many repeats are needed, such as processing 30 marks. A post-condition REPEAT … UNTIL loop tests its condition at the end, so it always runs at least once; it is best for validation, such as asking for a PIN until it is correct. A pre-condition WHILE loop tests its condition at the start, so it may not run at all; it is best when the loop might not be needed, such as reading numbers until a rogue value like −1 is entered.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "iteration.exam-step",
          question: "How many values are output by: FOR X ← 2 TO 20 STEP 6 / OUTPUT X / NEXT X?",
          options: [
            { text: "4 (2, 8, 14, 20)", correct: true, feedback: "Yes." },
            { text: "3", feedback: "20 is included: 2, 8, 14, 20." },
            { text: "19", feedback: "STEP 6 skips values." },
            { text: "6", feedback: "Count the values: 2, 8, 14, 20." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "iteration.exam-write",
          question: "Write pseudocode using a pre-condition loop to input numbers until −1 is entered, then output how many numbers (not counting −1) were entered. [4]",
          code: true,
          modelAnswer: "Initialises a counter to 0 before the loop.\nInputs the first number before the loop and the next number at the end of the loop body.\nUses WHILE Number <> -1 DO … ENDWHILE.\nIncrements the counter inside the loop and outputs it after the loop.\n```\nCount ← 0\nINPUT Number\nWHILE Number <> -1 DO\n    Count ← Count + 1\n    INPUT Number\nENDWHILE\nOUTPUT Count\n```",
        },
        {
          format: "structured",
          kind: "written",
          id: "iteration.exam-diff",
          question: "Explain one difference between a pre-condition loop and a post-condition loop. [2]",
          modelAnswer: "A pre-condition loop tests its condition before the body, so the body may never run.\nA post-condition loop tests at the end, so the body always runs at least once.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Count-controlled loop", meaning: "Repeats a set number of times: FOR … TO … (STEP …) … NEXT." },
        { term: "Post-condition loop", meaning: "Tests its condition after the body (runs at least once): REPEAT … UNTIL." },
        { term: "Pre-condition loop", meaning: "Tests its condition before the body (may run zero times): WHILE … DO … ENDWHILE." },
      ],
      points: [
        "REPEAT stops when the condition becomes TRUE; WHILE continues while it is TRUE.",
        "Nested loops: the inner loop runs fully for each outer turn (3 × 4 = 12 runs).",
        "STEP can be negative to count down.",
      ],
      mistakes: ["Don't forget to change the loop variable in a WHILE loop: it would never end."],
      examTips: ["With a rogue value (e.g. −1), input before the WHILE and again at the end of the loop body."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "iteration.p-for",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which loop should you use to output the 12 times table from 1 × 12 to 12 × 12?",
      "options": [
        {
          "text": "A CASE statement",
          "feedback": "CASE chooses; it doesn't repeat."
        },
        {
          "text": "An IF statement",
          "feedback": "IF doesn't repeat."
        },
        {
          "text": "A count-controlled FOR loop",
          "correct": true,
          "feedback": "Yes: it runs a known number of times."
        },
        {
          "text": "A REPEAT loop with no counter",
          "feedback": "The number of repeats is known: use FOR."
        }
      ]
    },
    {
      "id": "iteration.p-short-repeat",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State the type of loop REPEAT … UNTIL is, and how many times its body runs at least.",
      "modelAnswer": "It is a post-condition loop (the condition is tested at the end).\nThe body always runs at least once.",
      "form": "short"
    },
    {
      "id": "iteration.p-g-loops",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Tick (✓) the type of each loop.",
      "columns": [
        "Count-controlled",
        "Pre-condition",
        "Post-condition"
      ],
      "rows": [
        {
          "label": "FOR … TO … NEXT",
          "answer": [
            0
          ]
        },
        {
          "label": "WHILE … DO … ENDWHILE",
          "answer": [
            1
          ]
        },
        {
          "label": "REPEAT … UNTIL",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "FOR: count-controlled. WHILE tests first: pre-condition. REPEAT tests at the end: post-condition.",
      "form": "table"
    },
    {
      "id": "iteration.p-t-nested",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the trace table.\n```\nFOR Row ← 1 TO 3\n    FOR Col ← 1 TO Row\n        OUTPUT Row * Col\n    NEXT Col\nNEXT Row\n```",
      "columns": [
        "Row",
        "Col",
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
          "1",
          "2"
        ],
        [
          "3",
          "2",
          "4"
        ],
        [
          "",
          "1",
          "3"
        ],
        [
          "",
          "2",
          "6"
        ],
        [
          "",
          "3",
          "9"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "The inner loop runs Row times: Row 1: 1. Row 2: 2, 4. Row 3: 3, 6, 9.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "iteration.p-c-countdown",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write pseudocode using a FOR loop to output the numbers 10, 8, 6, 4, 2, 0.",
      "modelAnswer": "Uses FOR … ← 10 TO 0.\nUses STEP -2 and outputs the loop variable.\n```\nFOR Count ← 10 TO 0 STEP -2\n    OUTPUT Count\nNEXT Count\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "iteration.p-st-rogue",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "This algorithm adds up numbers until 0 is entered.\n```\nTotal ← 0\nINPUT Number\nWHILE Number <> 0 DO\n    Total ← Total + Number\n    INPUT Number\nENDWHILE\nOUTPUT Total\n```",
      "parts": [
        {
          "kind": "mcq",
          "id": "iteration.p-st-rogue-1",
          "question": "What type of loop is used?",
          "options": [
            {
              "text": "Count-controlled",
              "feedback": "That's FOR."
            },
            {
              "text": "Post-condition",
              "feedback": "That's REPEAT … UNTIL."
            },
            {
              "text": "Pre-condition",
              "correct": true,
              "feedback": "Yes: WHILE tests before the body."
            },
            {
              "text": "Nested",
              "feedback": "There's only one loop."
            }
          ]
        },
        {
          "kind": "typed",
          "id": "iteration.p-st-rogue-2",
          "question": "What is output if the inputs are 5, 9, 2, 0?",
          "fields": [
            {
              "answers": [
                "16"
              ],
              "format": "denary",
              "label": "Output"
            }
          ],
          "explanation": "5 + 9 + 2 = 16; 0 stops the loop.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "iteration.p-st-rogue-3",
          "question": "Explain what happens if the first number entered is 0.",
          "modelAnswer": "The condition Number <> 0 is false at the first test, so the loop body never runs.\nTotal stays 0 and 0 is output.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "iteration.p-desc-loops",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Compare REPEAT … UNTIL and WHILE … DO loops.",
      "modelAnswer": "Both repeat a block of statements while depending on a condition (not a set number of times).\nA WHILE loop tests its condition before the body, so it may run zero times.\nA REPEAT loop tests its condition after the body, so it always runs at least once.\nWHILE continues while the condition is TRUE; REPEAT stops when the condition becomes TRUE.",
      "form": "descriptive"
    },
    {
      "id": "iteration.p-t-repeat",
      "kind": "trace",
      "level": "average",
      "question": "Complete the trace table when Value starts at 25.\n```\nSteps ← 0\nREPEAT\n    IF Value > 10\n      THEN\n        Value ← Value - 7\n      ELSE\n        Value ← Value + 2\n    ENDIF\n    Steps ← Steps + 1\nUNTIL Value >= 8 AND Value <= 10\nOUTPUT Steps\n```",
      "columns": [
        "Value",
        "Steps",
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
        ]
      ],
      "answer": [
        [
          "25",
          "0",
          ""
        ],
        [
          "18",
          "1",
          ""
        ],
        [
          "11",
          "2",
          ""
        ],
        [
          "4",
          "3",
          ""
        ],
        [
          "6",
          "4",
          ""
        ],
        [
          "8",
          "5",
          "5"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "25 → 18 → 11 → 4 → 6 → 8: five steps, then 8 is between 8 and 10, so 5 is output.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "iteration.p-loop-zero",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which loop's body never runs when X starts at 10?",
      "options": [
        {
          "text": "FOR i ← X TO 10 … NEXT i",
          "feedback": "10 TO 10 runs once."
        },
        {
          "text": "WHILE X < 10 DO … ENDWHILE",
          "correct": true,
          "feedback": "Yes. It tests first: 10 < 10 is FALSE."
        },
        {
          "text": "REPEAT … UNTIL X >= 10",
          "feedback": "REPEAT runs at least once."
        },
        {
          "text": "FOR i ← 1 TO X … NEXT i",
          "feedback": "That runs 10 times."
        }
      ]
    },
    {
      "id": "iteration.p-g-runs",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) how many times OUTPUT runs in each loop.",
      "columns": [
        "0",
        "1",
        "3",
        "4"
      ],
      "rows": [
        {
          "label": "FOR i ← 1 TO 7 STEP 2: OUTPUT i",
          "answer": [
            3
          ]
        },
        {
          "label": "i ← 5, WHILE i < 5 DO: OUTPUT i … ENDWHILE",
          "answer": [
            0
          ]
        },
        {
          "label": "i ← 5, REPEAT: OUTPUT i … UNTIL i >= 5",
          "answer": [
            1
          ]
        },
        {
          "label": "FOR i ← 9 TO 1 STEP -3: OUTPUT i",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "1, 3, 5, 7: 4 times. WHILE 5 < 5 is FALSE: 0. REPEAT runs once. 9, 6, 3: 3 times.",
      "form": "table"
    },
    {
      "id": "iteration.p-t-repeat-b",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the trace table when Value starts at 30.\n```\nSteps ← 0\nREPEAT\n    IF Value > 10\n      THEN\n        Value ← Value - 7\n      ELSE\n        Value ← Value + 2\n    ENDIF\n    Steps ← Steps + 1\nUNTIL Value >= 8 AND Value <= 10\nOUTPUT Steps\n```",
      "columns": [
        "Value",
        "Steps",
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
          "30",
          "0",
          ""
        ],
        [
          "23",
          "1",
          ""
        ],
        [
          "16",
          "2",
          ""
        ],
        [
          "9",
          "3",
          "3"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "30 → 23 → 16 → 9: 9 is from 8 to 10, so the loop ends after 3 steps.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "iteration.p-c-guess",
      "kind": "written",
      "marks": 6,
      "level": "difficult",
      "question": "Write pseudocode for a guessing game: the computer picks a random whole number from 1 to 100; the player keeps guessing; after each guess output \\\"Higher\\\" or \\\"Lower\\\"; when correct, output the number of guesses.",
      "modelAnswer": "Generates the number with ROUND(RANDOM() * 99, 0) + 1 (or equivalent).\nInitialises a guess counter to 0.\nUses a loop that ends when the guess is correct (e.g. REPEAT … UNTIL Guess = Target).\nInputs a guess and adds 1 to the counter inside the loop.\nOutputs \"Higher\" or \"Lower\" using IF comparisons.\nOutputs the number of guesses after the loop.\n```\nTarget ← ROUND(RANDOM() * 99, 0) + 1\nGuesses ← 0\nREPEAT\n    INPUT Guess\n    Guesses ← Guesses + 1\n    IF Guess < Target\n      THEN\n        OUTPUT \"Higher\"\n    ENDIF\n    IF Guess > Target\n      THEN\n        OUTPUT \"Lower\"\n    ENDIF\nUNTIL Guess = Target\nOUTPUT \"Correct in \", Guesses, \" guesses\"\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "iteration.p-st-pin",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A cash machine allows three attempts to enter the correct PIN, stored in CorrectPin.",
      "parts": [
        {
          "kind": "written",
          "id": "iteration.p-st-pin-1",
          "question": "Write pseudocode that allows up to three attempts and outputs \\\"Accepted\\\" or \\\"Card retained\\\".",
          "modelAnswer": "Initialises an attempts counter to 0 (and a flag).\nUses a loop that stops when the PIN is right or after 3 attempts.\nInputs the PIN and adds 1 to the counter inside the loop.\nCompares the PIN with CorrectPin.\nOutputs \"Accepted\" or \"Card retained\" after the loop.\n```\nAttempts ← 0\nREPEAT\n    INPUT Pin\n    Attempts ← Attempts + 1\nUNTIL Pin = CorrectPin OR Attempts = 3\nIF Pin = CorrectPin\n  THEN\n    OUTPUT \"Accepted\"\n  ELSE\n    OUTPUT \"Card retained\"\nENDIF\n```",
          "marks": 5,
          "code": true
        },
        {
          "kind": "mcq",
          "id": "iteration.p-st-pin-2",
          "question": "Why is a post-condition loop suitable here?",
          "options": [
            {
              "text": "It never ends",
              "feedback": "It ends after 3 attempts at most."
            },
            {
              "text": "At least one PIN must always be entered",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It doesn't need a condition",
              "feedback": "It needs UNTIL."
            },
            {
              "text": "The number of attempts is always exactly 3",
              "feedback": "It may stop after 1 or 2."
            }
          ]
        },
        {
          "kind": "written",
          "id": "iteration.p-st-pin-3",
          "question": "Suggest suitable test data for this algorithm and the expected results.",
          "modelAnswer": "Correct PIN on the first attempt: Accepted after one attempt.\nThree wrong PINs: Card retained (and wrong, wrong, right: Accepted on the third attempt).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
