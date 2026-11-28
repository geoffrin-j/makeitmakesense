import type { Topic } from "../../schema";
import { code } from "../code";

export const variablesDataTypes: Topic = {
  id: "variables-data-types",
  title: "Variables, constants, data types, input and output",
  summary: "A game keeps your score, your name and whether it's game over. Variables and constants, the five basic data types, and INPUT and OUTPUT.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A shop's program uses a tax rate of 18% in 40 different places. Next year the rate changes to 12%."],
      question: {
        kind: "mcq",
        id: "variables-data-types.constant",
        question: "How could the program be written so only one line needs changing?",
        options: [
          { text: "Store the rate once as a named constant, and use the name everywhere", correct: true, feedback: "Yes. Change the constant's value and every use updates." },
          { text: "Type 0.18 in all 40 places, carefully", feedback: "Then all 40 must be found and changed: easy to miss one." },
          { text: "Ask the user for the rate every time", feedback: "The rate is fixed while the program runs, so a constant is better." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **variable** is a named memory location whose value can change while the program runs. A **constant** is a named value that does not change while the program runs.",
        "In Cambridge pseudocode, declare a variable with its data type, and a constant with its value:\n" + code("DECLARE Score : INTEGER", "DECLARE PlayerName : STRING", "CONSTANT TaxRate ← 0.18", "Score ← 0"),
        "Identifiers (names) use PascalCase: letters and digits only, starting with a capital letter, no spaces or underscores, and meaningful, e.g. NumberOfPlayers.",
      ],
    },
    {
      type: "name-it",
      term: "Data types",
      statement: "INTEGER: a whole number (e.g. 5, −3). REAL: a number with a fractional part (e.g. 4.7, 0.0). CHAR: a single character (e.g. 'x'). STRING: a sequence of characters (e.g. \"Hello\", or the empty string \"\"). BOOLEAN: TRUE or FALSE.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "variables-data-types.phone",
        question: "Which data type should store a phone number such as 09876543210?",
        options: [
          { text: "STRING", correct: true, feedback: "Yes. It isn't used in arithmetic, and the leading 0 would be lost as a number." },
          { text: "INTEGER", feedback: "You never do arithmetic on a phone number, and the leading 0 would be lost." },
          { text: "REAL", feedback: "It has no fractional part, and it isn't used in calculations." },
          { text: "BOOLEAN", feedback: "BOOLEAN holds only TRUE or FALSE." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Input and output:** INPUT stores what the user types in a variable; OUTPUT displays values. Several items can be output, separated by commas, and a message before an input (a **prompt**) tells the user what to type.",
        code("OUTPUT \"What is your name?\"", "INPUT PlayerName", "OUTPUT \"Hello \", PlayerName, \", you have \", Lives, \" lives\""),
        "**Sequence:** statements run one after another, in order, from top to bottom (unless selection or iteration changes the flow).",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: `CONSTANT MaxScore ← TopScore + 10`"],
      question: {
        kind: "mcq",
        id: "variables-data-types.literal",
        question: "What's wrong?",
        options: [
          { text: "A constant's value must be a literal, such as 100, not an expression or another variable", correct: true, feedback: "Yes. Only literal values can be assigned to a constant." },
          { text: "Constants can't be numbers", feedback: "They can be any literal value." },
          { text: "It should use = instead of ←", feedback: "Constants are declared with ←." },
          { text: "Nothing", feedback: "The value uses another variable, which isn't allowed." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "variables-data-types.teach",
      prompt: "Teach it: a program stores a student's name, age, height in metres, grade letter and whether they have paid. Give a suitable data type for each, and explain the difference between a variable and a constant.",
      modelAnswer:
        "Name: STRING. Age: INTEGER, a whole number. Height in metres: REAL, as it has a fractional part. Grade letter: CHAR, a single character. Paid: BOOLEAN, TRUE or FALSE. A variable is a named memory location whose value can change while the program runs; a constant is a named value that stays the same while the program runs, which makes the program easier to read and to update.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "variables-data-types.exam-real",
          question: "Which value is a REAL literal in Cambridge pseudocode?",
          options: [
            { text: "4.0", correct: true, feedback: "Yes. Real literals have at least one digit on each side of the point." },
            { text: "4", feedback: "That's an integer." },
            { text: "'4'", feedback: "That's a character." },
            { text: "\"4.0\"", feedback: "In quotes, it's a string." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "variables-data-types.exam-constant",
          question: "Explain why a programmer might use a constant instead of writing the same value in several places. [2]",
          modelAnswer: "The value only needs to be changed in one place if it changes.\nThe name makes the program easier to understand (and avoids typing errors).",
        },
        {
          format: "structured",
          kind: "written",
          id: "variables-data-types.exam-io",
          question: "Write pseudocode to declare a variable Age as an integer, ask the user for their age, input it and output \"You are \" followed by the age. [3]",
          code: true,
          modelAnswer: "DECLARE Age : INTEGER.\nA prompt output and INPUT Age.\nOUTPUT \"You are \", Age.\n```\nDECLARE Age : INTEGER\nOUTPUT \"Enter your age\"\nINPUT Age\nOUTPUT \"You are \", Age\n```",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Variable", meaning: "A named memory location whose value can change while the program runs." },
        { term: "Constant", meaning: "A named value that cannot change while the program runs." },
        { term: "Sequence", meaning: "Statements carried out one after another in order." },
      ],
      points: [
        "Data types: INTEGER, REAL, CHAR, STRING, BOOLEAN.",
        "DECLARE Name : TYPE; CONSTANT Name ← literal; assignment uses ←.",
        "Literals: 5; 4.7 (REAL needs digits both sides); 'x'; \"text\"; TRUE/FALSE.",
        "INPUT Variable; OUTPUT \"text\", Variable (a prompt before every input).",
      ],
      mistakes: ["Don't store phone numbers or IDs with leading zeros as INTEGER."],
      examTips: ["Use meaningful identifiers in PascalCase, e.g. TotalPrice, not tp."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "variables-data-types.p-boolean",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which data type should store whether a library book is overdue?",
      "options": [
        {
          "text": "STRING",
          "feedback": "A yes/no value is BOOLEAN."
        },
        {
          "text": "INTEGER",
          "feedback": "There are only two possible values."
        },
        {
          "text": "CHAR",
          "feedback": "BOOLEAN is the right type for TRUE/FALSE."
        },
        {
          "text": "BOOLEAN",
          "correct": true,
          "feedback": "Yes: TRUE or FALSE."
        }
      ]
    },
    {
      "id": "variables-data-types.p-assign",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which symbol is used for assignment in Cambridge pseudocode?",
      "options": [
        {
          "text": "=",
          "feedback": "= compares values in a condition."
        },
        {
          "text": ":",
          "feedback": "A colon is used in declarations."
        },
        {
          "text": "==",
          "feedback": "That's used in some languages, not pseudocode."
        },
        {
          "text": "←",
          "correct": true,
          "feedback": "Yes (type <- if needed)."
        }
      ]
    },
    {
      "id": "variables-data-types.p-def-variable",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a variable.",
      "modelAnswer": "A named memory location that stores a value that can change while the program runs.",
      "form": "definition"
    },
    {
      "id": "variables-data-types.p-short-const",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between a variable and a constant.",
      "modelAnswer": "A variable's value can change while the program runs.\nA constant's value is set once and cannot change while the program runs.",
      "form": "short"
    },
    {
      "id": "variables-data-types.p-g-types",
      "kind": "grid",
      "marks": 5,
      "level": "easy",
      "question": "Tick (✓) the most suitable data type for each item.",
      "columns": [
        "INTEGER",
        "REAL",
        "CHAR",
        "STRING",
        "BOOLEAN"
      ],
      "rows": [
        {
          "label": "Number of pupils in a class",
          "answer": [
            0
          ]
        },
        {
          "label": "Price of a pen, e.g. 12.50",
          "answer": [
            1
          ]
        },
        {
          "label": "A grade such as 'B'",
          "answer": [
            2
          ]
        },
        {
          "label": "A pupil's full name",
          "answer": [
            3
          ]
        },
        {
          "label": "Whether a pupil is present",
          "answer": [
            4
          ]
        }
      ],
      "explanation": "Whole number: INTEGER. Decimal: REAL. One character: CHAR. Text: STRING. TRUE/FALSE: BOOLEAN.",
      "form": "table"
    },
    {
      "id": "variables-data-types.p-c-greet",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write pseudocode to input a user's name and their year of birth, and output a message such as \\\"Hello Mia, you are 15\\\" (the current year is stored in the constant ThisYear).",
      "modelAnswer": "Inputs the name and the year of birth (with prompts).\nCalculates the age as ThisYear − year of birth.\nOutputs the message with the name and age.\n```\nOUTPUT \"Enter your name\"\nINPUT Name\nOUTPUT \"Enter your year of birth\"\nINPUT BirthYear\nAge ← ThisYear - BirthYear\nOUTPUT \"Hello \", Name, \", you are \", Age\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "variables-data-types.p-st-cinema",
      "kind": "case",
      "marks": 8,
      "level": "easy",
      "passage": "A cinema program stores: the film title, the number of seats left, the ticket price (e.g. 180.50), the screen letter (e.g. 'C') and whether the film is 3D.",
      "parts": [
        {
          "kind": "grid",
          "id": "variables-data-types.p-st-cinema-1",
          "question": "Tick (✓) the data type for each item.",
          "columns": [
            "INTEGER",
            "REAL",
            "CHAR",
            "STRING",
            "BOOLEAN"
          ],
          "rows": [
            {
              "label": "Film title",
              "answer": [
                3
              ]
            },
            {
              "label": "Seats left",
              "answer": [
                0
              ]
            },
            {
              "label": "Ticket price",
              "answer": [
                1
              ]
            },
            {
              "label": "Screen letter",
              "answer": [
                2
              ]
            },
            {
              "label": "Is 3D",
              "answer": [
                4
              ]
            }
          ],
          "explanation": "Title: STRING. Seats: INTEGER. Price: REAL. Letter: CHAR. 3D: BOOLEAN.",
          "marks": 5
        },
        {
          "kind": "written",
          "id": "variables-data-types.p-st-cinema-2",
          "question": "Write a declaration for the number of seats left, and a constant for a booking fee of 25.",
          "modelAnswer": "DECLARE SeatsLeft : INTEGER.\nCONSTANT BookingFee ← 25.",
          "marks": 2,
          "code": true
        },
        {
          "kind": "written",
          "id": "variables-data-types.p-st-cinema-3",
          "question": "Give one reason for using a constant for the booking fee.",
          "modelAnswer": "If the fee changes, it only needs changing in one place (and the name makes the code easier to read).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "variables-data-types.p-short-identifier",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Identify two problems with the identifier `2nd score` and suggest a better one.",
      "modelAnswer": "It starts with a digit and contains a space, which aren't allowed.\nA better identifier is SecondScore.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
