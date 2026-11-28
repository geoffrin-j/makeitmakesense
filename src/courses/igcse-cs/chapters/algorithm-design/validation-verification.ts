import type { Topic } from "../../schema";
import { code } from "../code";

export const validationVerification: Topic = {
  id: "validation-verification",
  title: "Validation and verification",
  summary: "A sign-up form that accepts an age of 250, or an email typed wrongly twice. Validation checks stop impossible data; verification checks that data was copied correctly.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A student registers for an exam online and types her date of birth as 31/02/2011. The form rejects it at once."],
      question: {
        kind: "mcq",
        id: "validation-verification.date",
        question: "Why was it rejected?",
        options: [
          { text: "The program checked the date is a possible one, and 31 February doesn't exist", correct: true, feedback: "Yes. That's validation: checking data is sensible before accepting it." },
          { text: "The program knew her real birthday", feedback: "It can't know that; it can only check the date is possible." },
          { text: "Dates can't be typed into forms", feedback: "They can; this one failed a check." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Validation",
      statement: "Validation is an automatic check made by a program that input data is reasonable and sensible (meets set rules) before it is accepted. It cannot check that the data is correct.",
    },
    {
      type: "chat",
      messages: [
        "Validation checks in the syllabus: **range** (between a lower and upper limit, e.g. 0 to 100), **length** (an exact number of characters, or within a limit, e.g. a password at least 8 characters), **type** (the right data type, e.g. a whole number), **presence** (something has been entered, not left blank), **format** (a set pattern, e.g. two letters then four digits), and **check digit** (a digit calculated from the others, e.g. on a bar code).",
        "A range check in pseudocode keeps asking until the value is acceptable:\n" + code("REPEAT", "    OUTPUT \"Enter a mark from 0 to 100\"", "    INPUT Mark", "UNTIL Mark >= 0 AND Mark <= 100"),
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "validation-verification.which",
        question: "A school ID must be two capital letters followed by four digits, e.g. AB1234. Which check is this?",
        options: [
          { text: "Format check", correct: true, feedback: "Yes. It checks the pattern of characters." },
          { text: "Range check", feedback: "A range check tests limits on a value." },
          { text: "Presence check", feedback: "A presence check only checks something was entered." },
          { text: "Type check", feedback: "A type check tests the data type, not the pattern." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student types her age as 16 when she is actually 15. The range check (11 to 18) accepts it."],
      question: {
        kind: "mcq",
        id: "validation-verification.correct",
        question: "What does this show?",
        options: [
          { text: "Validation checks data is sensible, not that it is correct", correct: true, feedback: "Yes. 16 is a sensible age, so it passes, even though it's wrong." },
          { text: "The range check is broken", feedback: "It did its job: 16 is in range." },
          { text: "Validation always catches mistakes", feedback: "Only mistakes that break a rule." },
          { text: "She should have used a type check", feedback: "16 is the right type too." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Verification",
      statement: "Verification checks that data has been entered or copied accurately, matching the original. Methods: a visual check (the user reads it back and confirms) and a double entry check (the data is entered twice and the two entries are compared).",
    },
    {
      type: "chat",
      messages: [
        "A double entry check is common for new passwords and email addresses:\n" + code("REPEAT", "    OUTPUT \"Enter your new password\"", "    INPUT Password1", "    OUTPUT \"Enter it again\"", "    INPUT Password2", "UNTIL Password1 = Password2"),
        "Use both: validation rejects impossible data; verification catches copying mistakes.",
      ],
    },
    {
      type: "explain-it",
      id: "validation-verification.teach",
      prompt: "Teach it: explain the difference between validation and verification, with an example of each for a sign-up form.",
      modelAnswer:
        "Validation is an automatic check that data is sensible and follows rules, for example a presence check that the email box isn't empty, or a length check that the password has at least 8 characters. It can't tell whether the data is correct. Verification checks that data has been entered accurately, matching what was intended, for example a double entry check where the password is typed twice and the two are compared, or a visual check where the user reads the details back before submitting.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "validation-verification.exam-presence",
          question: "Which check makes sure a box on a form has not been left empty?",
          options: [
            { text: "Presence check", correct: true, feedback: "Yes." },
            { text: "Length check", feedback: "A length check counts characters." },
            { text: "Double entry check", feedback: "That's verification." },
            { text: "Check digit", feedback: "A check digit detects mistyped numbers." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "validation-verification.exam-range",
          code: true,
          question: "Write pseudocode to input a temperature and make sure it is between −20 and 50 inclusive, asking again until it is. [3]",
          modelAnswer: "A loop that repeats the input (e.g. REPEAT … UNTIL).\nAn INPUT of the temperature inside the loop (with a prompt).\nThe condition Temperature >= -20 AND Temperature <= 50 to end the loop.\n```\nREPEAT\n    OUTPUT \"Enter temperature from -20 to 50\"\n    INPUT Temperature\nUNTIL Temperature >= -20 AND Temperature <= 50\n```",
        },
        {
          format: "structured",
          kind: "written",
          id: "validation-verification.exam-verify",
          question: "Describe two verification methods. [2]",
          modelAnswer: "Visual check: the user looks at the data on screen and compares it with the original before confirming.\nDouble entry check: the data is entered twice and the computer compares the two entries; if they differ, it must be re-entered.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Validation", meaning: "An automatic check that input data is sensible and follows set rules before it is accepted." },
        { term: "Verification", meaning: "A check that data has been entered or copied accurately (matches the original)." },
      ],
      points: [
        "Validation checks: range, length, type, presence, format, check digit.",
        "Verification checks: visual check, double entry check.",
        "Validation can't show data is correct, only that it is reasonable.",
        "Validation in pseudocode: REPEAT … INPUT … UNTIL <condition for valid data>.",
      ],
      mistakes: ["Don't call a double entry check validation: it's verification."],
      examTips: ["When naming a check, give the rule it tests, e.g. \"range check: mark between 0 and 100\"."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "validation-verification.p-presence",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which validation check makes sure a user has not left the Surname box empty?",
      "options": [
        {
          "text": "Visual check",
          "feedback": "That's verification."
        },
        {
          "text": "Range check",
          "feedback": "A range check tests limits on a value."
        },
        {
          "text": "Presence check",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Length check",
          "feedback": "A length check counts characters."
        }
      ]
    },
    {
      "id": "validation-verification.p-def-validation",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by validation.",
      "modelAnswer": "An automatic check that input data is sensible and follows set rules before it is accepted.",
      "form": "definition"
    },
    {
      "id": "validation-verification.p-desc-checks",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe a range check, a length check and a type check, giving an example of each.",
      "modelAnswer": "A range check makes sure a value is between a lower and an upper limit, e.g. a mark from 0 to 100.\nA length check makes sure the data has a set number of characters, or is within a limit, e.g. a password of at least 8 characters.\nA type check makes sure the data is the right data type, e.g. an age is a whole number.",
      "form": "descriptive"
    },
    {
      "id": "validation-verification.p-g-checks",
      "kind": "grid",
      "marks": 5,
      "level": "easy",
      "question": "Tick (✓) one box to show whether each is a validation check or a verification check.",
      "columns": [
        "Validation",
        "Verification"
      ],
      "rows": [
        {
          "label": "Range check",
          "answer": [
            0
          ]
        },
        {
          "label": "Double entry check",
          "answer": [
            1
          ]
        },
        {
          "label": "Format check",
          "answer": [
            0
          ]
        },
        {
          "label": "Visual check",
          "answer": [
            1
          ]
        },
        {
          "label": "Presence check",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Range, format and presence checks are validation (data is sensible); double entry and visual checks are verification (data copied accurately).",
      "form": "table"
    },
    {
      "id": "validation-verification.p-c-range",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write pseudocode to input a number from 1 to 10, asking again until a valid number is entered.",
      "modelAnswer": "Uses a loop that repeats the input (e.g. REPEAT … UNTIL).\nInputs the number inside the loop (with a prompt).\nEnds the loop only when Number >= 1 AND Number <= 10.\n```\nREPEAT\n    OUTPUT \"Enter a number from 1 to 10\"\n    INPUT Number\nUNTIL Number >= 1 AND Number <= 10\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "validation-verification.p-def-verification",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by verification.",
      "modelAnswer": "A check that data has been entered or copied accurately, so it matches the original.",
      "form": "definition"
    },
    {
      "id": "validation-verification.p-short-double",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe how a double entry check works.",
      "modelAnswer": "The data is entered twice.\nThe two entries are compared, and if they don't match the data must be entered again.",
      "form": "short"
    },
    {
      "id": "validation-verification.p-g-names",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) the validation check described in each row.",
      "columns": [
        "Range",
        "Length",
        "Format",
        "Presence"
      ],
      "rows": [
        {
          "label": "A postcode must be two letters followed by three digits",
          "answer": [
            2
          ]
        },
        {
          "label": "A quantity must be from 1 to 99",
          "answer": [
            0
          ]
        },
        {
          "label": "A password must have at least 8 characters",
          "answer": [
            1
          ]
        },
        {
          "label": "An email address must be entered",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Pattern: format. Limits on a value: range. Number of characters: length. Not left blank: presence.",
      "form": "table"
    },
    {
      "id": "validation-verification.p-c-double",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write pseudocode for a double entry check: input a new PIN twice, and repeat until both entries match. Then output \\\"PIN set\\\".",
      "modelAnswer": "Uses a loop (e.g. REPEAT … UNTIL).\nInputs the PIN twice inside the loop, with prompts.\nEnds the loop when the two entries are equal.\nOutputs \"PIN set\" after the loop.\n```\nREPEAT\n    OUTPUT \"Enter new PIN\"\n    INPUT Pin1\n    OUTPUT \"Enter PIN again\"\n    INPUT Pin2\nUNTIL Pin1 = Pin2\nOUTPUT \"PIN set\"\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "validation-verification.p-st-signup",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A website sign-up form asks for a username (5 to 15 characters), a date of birth and an email address, which is entered twice.",
      "parts": [
        {
          "kind": "grid",
          "id": "validation-verification.p-st-signup-1",
          "question": "Tick (✓) the check being used in each case.",
          "columns": [
            "Length check",
            "Presence check",
            "Double entry check",
            "Format check"
          ],
          "rows": [
            {
              "label": "The username must have 5 to 15 characters",
              "answer": [
                0
              ]
            },
            {
              "label": "The email is typed twice and compared",
              "answer": [
                2
              ]
            },
            {
              "label": "The date must be in the form DD/MM/YYYY",
              "answer": [
                3
              ]
            },
            {
              "label": "The username box can't be left blank",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Number of characters: length. Typed twice: double entry (verification). Pattern: format. Not blank: presence.",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "validation-verification.p-st-signup-2",
          "question": "Explain why entering the email twice is verification, not validation.",
          "modelAnswer": "It checks that the email has been typed accurately, matching what the user intended.\nIt doesn't check the email follows rules or is sensible (that would be validation).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "validation-verification.p-st-signup-3",
          "question": "State why validation can't make sure the date of birth is correct.",
          "modelAnswer": "A wrong date can still be sensible and pass the checks (validation only checks data is reasonable).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "validation-verification.p-format-vs-type",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A car registration must be 2 letters, 2 digits, a space, then 3 letters (e.g. AB12 CDE). Which single check tests this best?",
      "options": [
        {
          "text": "A length check",
          "feedback": "Length alone allows ABCDEFGH."
        },
        {
          "text": "A range check",
          "feedback": "It isn't a number with limits."
        },
        {
          "text": "A type check",
          "feedback": "Every character is text; the pattern matters."
        },
        {
          "text": "A format check",
          "correct": true,
          "feedback": "Yes. It checks the pattern of character types."
        }
      ]
    },
    {
      "id": "validation-verification.p-g-catch",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "A user means to type the age 15. Tick (✓) whether a range check (11 to 18) would catch each mistake.",
      "columns": [
        "Caught",
        "Not caught"
      ],
      "rows": [
        {
          "label": "Types 51",
          "answer": [
            0
          ]
        },
        {
          "label": "Types 16",
          "answer": [
            1
          ]
        },
        {
          "label": "Types 1",
          "answer": [
            0
          ]
        },
        {
          "label": "Leaves it blank",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "51 and 1 are out of range. 16 is wrong but in range, so validation accepts it. A blank needs a presence check.",
      "form": "table"
    },
    {
      "id": "validation-verification.p-c-length",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write pseudocode to input a password and keep asking until it is at least 8 characters long and is not the same as the username, which is already stored in Username. Then output \\\"Accepted\\\".",
      "modelAnswer": "Uses a loop that repeats the input (e.g. REPEAT … UNTIL).\nInputs the password inside the loop with a prompt.\nUses LENGTH(Password) >= 8 as part of the condition.\nUses Password <> Username as part of the condition, joined with AND.\nOutputs \"Accepted\" after the loop.\n```\nREPEAT\n    OUTPUT \"Enter a password of at least 8 characters\"\n    INPUT Password\nUNTIL LENGTH(Password) >= 8 AND Password <> Username\nOUTPUT \"Accepted\"\n```",
      "form": "code",
      "code": true
    },
  ],
  // practice-bank:end
};
