import type { Topic } from "../../schema";
import { code } from "../code";

export const stringHandling: Topic = {
  id: "string-handling",
  title: "Strings, operators and library routines",
  summary: "Make a username from someone's name, check if a number is even, roll a dice. String handling, arithmetic including MOD and DIV, and ROUND and RANDOM.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A school makes each student's username from the first three letters of their first name in capitals plus their year: \"Priya\", 2026 → \"PRI2026\"."],
      question: {
        kind: "mcq",
        id: "string-handling.username",
        question: "Which operations does the program need?",
        options: [
          { text: "Take part of a string, change it to upper case, and join it to the year", correct: true, feedback: "Yes: substring, upper case and joining. These are string handling." },
          { text: "Only addition", feedback: "You can't add letters; you take part of a string and join strings." },
          { text: "A loop over every student in the world", feedback: "It's done for one name at a time." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "String handling in Cambridge pseudocode: `LENGTH(\"Happy Days\")` returns 10; `UCASE(\"Happy\")` returns \"HAPPY\"; `LCASE('W')` returns 'w'; `SUBSTRING(\"Happy Days\", 1, 5)` returns \"Happy\" (start position, then number of characters).",
        "Here the first character is position 1 (the syllabus allows 0 or 1; a question will say which).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "string-handling.substring",
        question: "What does SUBSTRING(\"Computer\", 4, 3) return?",
        options: [
          { text: "\"put\"", correct: true, feedback: "Yes: start at position 4 (p), take 3 characters." },
          { text: "\"mpu\"", feedback: "Position 4 is p (C=1, o=2, m=3, p=4)." },
          { text: "\"pute\"", feedback: "The third value is the number of characters: 3." },
          { text: "\"ter\"", feedback: "That starts at position 6." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Arithmetic operators: `+` `-` `*` `/` and `^` (raised to the power of). Two integer operators: `DIV(10, 3)` returns 3 (the whole-number quotient) and `MOD(10, 3)` returns 1 (the remainder).",
        "MOD is handy for testing: a number is even if MOD(Number, 2) = 0. DIV and MOD split numbers: 137 minutes is DIV(137, 60) = 2 hours and MOD(137, 60) = 17 minutes.",
      ],
    },
    {
      type: "name-it",
      term: "Library routines",
      statement: "Library routines are ready-made, tested subroutines provided with a programming language. In the syllabus: MOD, DIV, ROUND(value, places), which rounds to a number of decimal places, and RANDOM(), which returns a random number from 0 to 1 inclusive.",
    },
    // REVIEW: the 0478 pseudocode guide has no concatenation operator; mark schemes accept & or + when clear.
    {
      type: "chat",
      messages: [
        "ROUND(3.14159, 2) returns 3.14. RANDOM() gives a number from 0 to 1, so scale it: a whole number from 0 to 6 is `ROUND(RANDOM() * 6, 0)`.",
        "Putting it together, the username:\n" + code("INPUT FirstName", "INPUT Year", "Username ← UCASE(SUBSTRING(FirstName, 1, 3)) & Year"),
        "In exam answers, joining strings is often written with & (or +); either is accepted if it's clear.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says DIV(17, 5) is 3.4."],
      question: {
        kind: "mcq",
        id: "string-handling.div",
        question: "Correct it.",
        options: [
          { text: "DIV gives the whole-number part only: 3 (and MOD(17, 5) = 2)", correct: true, feedback: "Yes. 17 = 3 × 5 + 2." },
          { text: "DIV(17, 5) is 2", feedback: "2 is the remainder: that's MOD." },
          { text: "DIV(17, 5) is 85", feedback: "That's multiplication." },
          { text: "3.4 is right", feedback: "That's ordinary division, 17 / 5." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "string-handling.teach",
      prompt: "Teach it: explain what MOD and DIV do, and show how to use them to split 250 seconds into minutes and seconds.",
      modelAnswer:
        "DIV gives the whole-number result of dividing one integer by another, ignoring the remainder; MOD gives the remainder. For 250 seconds: Minutes ← DIV(250, 60) gives 4 and Seconds ← MOD(250, 60) gives 10, because 250 = 4 × 60 + 10. So 250 seconds is 4 minutes 10 seconds.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "string-handling.exam-length",
          question: "What does LENGTH(\"IGCSE 2026\") return?",
          options: [
            { text: "10", correct: true, feedback: "Yes. The space counts as a character." },
            { text: "9", feedback: "The space is a character too." },
            { text: "5", feedback: "That's only \"IGCSE\"." },
            { text: "2026", feedback: "LENGTH counts characters." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "string-handling.exam-even",
          question: "Write a pseudocode statement that outputs \"Even\" if Number is even and \"Odd\" otherwise. [2]",
          code: true,
          modelAnswer: "Uses MOD(Number, 2) = 0 as the condition.\nOutputs \"Even\" when true and \"Odd\" otherwise.\n```\nIF MOD(Number, 2) = 0\n  THEN\n    OUTPUT \"Even\"\n  ELSE\n    OUTPUT \"Odd\"\nENDIF\n```",
        },
        {
          format: "structured",
          kind: "written",
          id: "string-handling.exam-lib",
          question: "Explain what is meant by a library routine and give one benefit of using library routines. [2]",
          modelAnswer: "A library routine is a pre-written, tested subroutine that comes with the language, such as ROUND or RANDOM.\nIt saves time, as the programmer doesn't need to write and test it (and it is already reliable).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Library routine", meaning: "A pre-written, tested subroutine provided with a language, e.g. MOD, DIV, ROUND, RANDOM." },
        { term: "MOD", meaning: "The remainder after integer division: MOD(10, 3) = 1." },
        { term: "DIV", meaning: "The whole-number quotient: DIV(10, 3) = 3." },
      ],
      points: [
        "LENGTH(s), UCASE(s), LCASE(s), SUBSTRING(s, start, length).",
        "Arithmetic: + - * / ^ MOD DIV; relational = < <= > >= <>; logical AND OR NOT.",
        "ROUND(value, places); RANDOM() gives 0 to 1 inclusive.",
        "Even test: MOD(Number, 2) = 0.",
      ],
      mistakes: ["Don't mix up the SUBSTRING arguments: start position, then number of characters."],
      examTips: ["Check whether the question numbers string positions from 0 or from 1."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "string-handling.p-t-vowels",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the trace table when Word is \\\"PIANO\\\".\n```\nCount ← 0\nFOR Index ← 1 TO LENGTH(Word)\n    Letter ← SUBSTRING(Word, Index, 1)\n    IF Letter = 'A' OR Letter = 'E' OR Letter = 'I' OR Letter = 'O' OR Letter = 'U'\n      THEN\n        Count ← Count + 1\n    ENDIF\nNEXT Index\nOUTPUT Count\n```",
      "columns": [
        "Index",
        "Letter",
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
          "1",
          "P",
          "0",
          ""
        ],
        [
          "2",
          "I",
          "1",
          ""
        ],
        [
          "3",
          "A",
          "2",
          ""
        ],
        [
          "4",
          "N",
          "",
          ""
        ],
        [
          "5",
          "O",
          "3",
          "3"
        ],
        [
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "Letters P, I, A, N, O; the vowels I, A, O make Count 1, 2, 3. Output 3.",
      "form": "trace",
      "marks": 4
    },
    {
      "id": "string-handling.p-c-strings",
      "kind": "typed",
      "marks": 3,
      "level": "easy",
      "question": "Give the value returned by each function call.\n```\nLENGTH(\"Mumbai\")\nUCASE(\"chai\")\nSUBSTRING(\"Keyboard\", 4, 5)\n```",
      "fields": [
        {
          "answers": [
            "6"
          ],
          "format": "denary",
          "label": "LENGTH(\"Mumbai\")"
        },
        {
          "answers": [
            "CHAI",
            "\"CHAI\""
          ],
          "format": "text",
          "label": "UCASE(\"chai\")"
        },
        {
          "answers": [
            "board",
            "\"board\""
          ],
          "format": "text",
          "label": "SUBSTRING(\"Keyboard\", 4, 5)"
        }
      ],
      "explanation": "\"Mumbai\" has 6 characters. UCASE gives \"CHAI\". From position 4 (b), 5 characters: \"board\".",
      "form": "code"
    },
    {
      "id": "string-handling.p-mod",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What value does MOD(29, 6) return?",
      "options": [
        {
          "text": "4.83",
          "feedback": "That's 29 / 6."
        },
        {
          "text": "5",
          "correct": true,
          "feedback": "Yes. 29 = 4 × 6 + 5."
        },
        {
          "text": "174",
          "feedback": "That's 29 × 6."
        },
        {
          "text": "4",
          "feedback": "4 is DIV(29, 6)."
        }
      ]
    },
    {
      "id": "string-handling.p-short-library",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain what ROUND(RANDOM() * 10, 0) produces.",
      "modelAnswer": "RANDOM() gives a number from 0 to 1, so RANDOM() * 10 is from 0 to 10.\nROUND(…, 0) rounds it to a whole number: a random whole number from 0 to 10.",
      "form": "short"
    },
    {
      "id": "string-handling.p-t-binary",
      "kind": "trace",
      "level": "average",
      "question": "Complete the trace table when Number is 11.\n```\nWHILE Number > 0 DO\n    Q ← DIV(Number, 2)\n    R ← MOD(Number, 2)\n    OUTPUT R\n    Number ← Q\nENDWHILE\n```",
      "columns": [
        "Number",
        "Q",
        "R",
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
          "11",
          "5",
          "1",
          "1"
        ],
        [
          "5",
          "2",
          "1",
          "1"
        ],
        [
          "2",
          "1",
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
          "0",
          "",
          "",
          ""
        ],
        [
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "11 → Q 5, R 1; 5 → Q 2, R 1; 2 → Q 1, R 0; 1 → Q 0, R 1. Outputs 1, 1, 0, 1 (11 in binary, read backwards).",
      "form": "trace",
      "marks": 4
    },
    {
      "id": "string-handling.p-c-initials",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write pseudocode to input a first name and a surname and output the initials in upper case, e.g. \\\"aarav\\\", \\\"shah\\\" gives \\\"AS\\\".",
      "modelAnswer": "Inputs the first name and surname.\nUses SUBSTRING(…, 1, 1) to get the first letter of each.\nUses UCASE to make them upper case.\nJoins the two letters and outputs them.\n```\nINPUT FirstName\nINPUT Surname\nInitials ← UCASE(SUBSTRING(FirstName, 1, 1)) & UCASE(SUBSTRING(Surname, 1, 1))\nOUTPUT Initials\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "string-handling.p-st-password",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A password must have at least 8 characters, and its first character must be an upper-case letter.",
      "parts": [
        {
          "kind": "typed",
          "id": "string-handling.p-st-password-1",
          "question": "What does LENGTH(\\\"Cricket7\\\") return?",
          "fields": [
            {
              "answers": [
                "8"
              ],
              "format": "denary",
              "label": "Value"
            }
          ],
          "explanation": "8 characters.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "string-handling.p-st-password-2",
          "question": "Write a condition that is TRUE when Password has at least 8 characters.",
          "modelAnswer": "LENGTH(Password) >= 8",
          "marks": 1,
          "code": true
        },
        {
          "kind": "written",
          "id": "string-handling.p-st-password-3",
          "question": "Explain how UCASE could be used to check the first character is an upper-case letter.",
          "modelAnswer": "Take the first character with SUBSTRING(Password, 1, 1).\nIt is upper case if it equals UCASE of itself (and it is a letter).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "string-handling.p-div-mod-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Seconds holds 3725. Which pair of statements converts it to whole minutes and leftover seconds?",
      "options": [
        {
          "text": "Minutes ← Seconds / 60 and Left ← Seconds - 60",
          "feedback": "/ gives a decimal, and the remainder is wrong."
        },
        {
          "text": "Minutes ← DIV(Seconds, 60) and Left ← MOD(Seconds, 60)",
          "correct": true,
          "feedback": "Yes: 62 minutes and 5 seconds."
        },
        {
          "text": "Minutes ← ROUND(Seconds / 60, 0) and Left ← 0",
          "feedback": "That rounds and loses the seconds."
        },
        {
          "text": "Minutes ← MOD(Seconds, 60) and Left ← DIV(Seconds, 60)",
          "feedback": "These are swapped."
        }
      ]
    },
    {
      "id": "string-handling.p-g-results",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "Tick (✓) the value returned by each expression.",
      "columns": [
        "2",
        "3",
        "4",
        "5"
      ],
      "rows": [
        {
          "label": "DIV(17, 4)",
          "answer": [
            2
          ]
        },
        {
          "label": "MOD(23, 6)",
          "answer": [
            3
          ]
        },
        {
          "label": "LENGTH(\"Eye\")",
          "answer": [
            1
          ]
        },
        {
          "label": "ROUND(4.6, 0)",
          "answer": [
            3
          ]
        },
        {
          "label": "2 ^ 2",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "DIV(17, 4) = 4 (17 = 4 × 4 + 1). MOD(23, 6) = 5 (23 = 3 × 6 + 5). LENGTH(\"Eye\") = 3. ROUND(4.6, 0) = 5. 2 ^ 2 = 4.",
      "form": "table"
    },
    {
      "id": "string-handling.p-t-code",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the trace table when Name is \\\"Lakshmi\\\".\n```\nCode ← \"\"\nFOR Index ← 1 TO LENGTH(Name) STEP 2\n    Code ← Code & UCASE(SUBSTRING(Name, Index, 1))\nNEXT Index\nOUTPUT Code\n```",
      "columns": [
        "Index",
        "Code",
        "OUTPUT"
      ],
      "rows": [
        [
          null,
          "\"\"",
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
          "\"\"",
          ""
        ],
        [
          "3",
          "L",
          ""
        ],
        [
          "5",
          "LK",
          ""
        ],
        [
          "7",
          "LKH",
          ""
        ],
        [
          "",
          "LKHI",
          "LKHI"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "Index 1, 3, 5, 7 takes L, k, h, i in upper case: \"L\", \"LK\", \"LKH\", \"LKHI\".",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "string-handling.p-st-username",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A username is made from the first 3 letters of the surname in upper case, followed by the last 2 digits of the year of birth, e.g. \\\"Kapoor\\\", 2011 → \\\"KAP11\\\".",
      "parts": [
        {
          "kind": "typed",
          "id": "string-handling.p-st-username-1",
          "question": "Give the username for \\\"Fernandes\\\", 2010.",
          "fields": [
            {
              "answers": [
                "FER10"
              ],
              "format": "text",
              "label": "Username"
            }
          ],
          "explanation": "FER + 10.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "string-handling.p-st-username-2",
          "question": "Write an expression that gives the last 2 digits of the integer BirthYear.",
          "modelAnswer": "MOD(BirthYear, 100)",
          "marks": 1,
          "code": true
        },
        {
          "kind": "written",
          "id": "string-handling.p-st-username-3",
          "question": "Write pseudocode to input a surname and year of birth and output the username.",
          "modelAnswer": "Inputs the surname and the year of birth.\nUses UCASE(SUBSTRING(Surname, 1, 3)).\nUses MOD(BirthYear, 100) for the last two digits.\nJoins the parts and outputs the username.\n```\nINPUT Surname\nINPUT BirthYear\nUsername ← UCASE(SUBSTRING(Surname, 1, 3)) & MOD(BirthYear, 100)\nOUTPUT Username\n```",
          "marks": 4,
          "code": true
        },
        {
          "kind": "written",
          "id": "string-handling.p-st-username-4",
          "question": "Identify one problem with using MOD for a year such as 2005, and suggest a fix.",
          "modelAnswer": "MOD(2005, 100) gives 5, not \"05\", so the username would be one character short.\nAdd a leading \"0\" when the result is less than 10.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
