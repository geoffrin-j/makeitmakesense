import type { Topic } from "../../schema";
import { code } from "../code";

export const selection: Topic = {
  id: "selection",
  title: "Selection: IF and CASE",
  summary: "A cinema ticket costs less for children and seniors. Making decisions with IF and CASE, relational and logical operators, and nested IFs.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A cinema charges 150 rupees for children under 12, 120 for people aged 60 or over, and 250 for everyone else."],
      question: {
        kind: "mcq",
        id: "selection.idea",
        question: "What does a program need to work out the price?",
        options: [
          { text: "Decisions that test the age and choose a price", correct: true, feedback: "Yes. That's selection." },
          { text: "A loop that runs three times", feedback: "Nothing repeats here; it chooses one of three prices." },
          { text: "Only arithmetic", feedback: "Arithmetic can't choose between prices; a decision can." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Selection",
      statement: "Selection chooses which statements run, depending on whether a condition is true or false. In pseudocode: IF … THEN … ELSE … ENDIF, and CASE OF … ENDCASE.",
    },
    {
      type: "chat",
      messages: [
        "Relational operators compare values and give TRUE or FALSE: `=` `<` `<=` `>` `>=` and `<>` (not equal to). Logical operators combine conditions: AND, OR, NOT.",
        "THEN and ELSE are indented two spaces; the statements inside them four:\n" + code("IF Age < 12", "  THEN", "    Price ← 150", "  ELSE", "    IF Age >= 60", "      THEN", "        Price ← 120", "      ELSE", "        Price ← 250", "    ENDIF", "ENDIF"),
        "An IF inside another IF is a **nested** statement. Every IF needs its own ENDIF.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "selection.and-or",
        question: "A ride is allowed if Height >= 120 AND Age >= 8. Who can ride?",
        options: [
          { text: "Height 125, age 9", correct: true, feedback: "Yes. Both conditions are true." },
          { text: "Height 130, age 7", feedback: "Age >= 8 is false, so AND gives FALSE." },
          { text: "Height 115, age 10", feedback: "Height >= 120 is false." },
          { text: "Anyone with one condition true", feedback: "That would be OR. AND needs both." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**CASE** chooses one branch by the value of a single variable. Cases are checked in order; OTHERWISE runs if none match.",
        code("INPUT Choice", "CASE OF Choice", "  1 : OUTPUT \"New game\"", "  2 : OUTPUT \"Load game\"", "  3 : OUTPUT \"Quit\"", "  OTHERWISE OUTPUT \"Invalid choice\"", "ENDCASE"),
        "Use CASE when one variable is compared with several single values (like a menu); use IF for ranges and complex conditions.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes `IF Mark >= 40 OR Mark <= 100` to check a mark is between 40 and 100."],
      question: {
        kind: "mcq",
        id: "selection.or-trap",
        question: "What's the problem?",
        options: [
          { text: "With OR, every number passes; it needs AND", correct: true, feedback: "Yes. Any number is either ≥ 40 or ≤ 100. Both must be true: AND." },
          { text: "It should use > and <", feedback: "The comparisons are fine; the logical operator is wrong." },
          { text: "OR can't be used in IF", feedback: "It can; it's just the wrong one here." },
          { text: "Nothing", feedback: "Try Mark = 500: Mark >= 40 is TRUE, so OR gives TRUE." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write pseudocode that inputs a temperature and outputs \"Cold\" below 10, \"Warm\" from 10 to 25, and \"Hot\" above 25.",
      steps: [
        "Input first: INPUT Temperature.",
        "Test the lowest range first: IF Temperature < 10 THEN OUTPUT \"Cold\".",
        "Otherwise, nest a second test: IF Temperature <= 25 THEN OUTPUT \"Warm\" ELSE OUTPUT \"Hot\", closing both IFs.",
      ],
      answer: code("INPUT Temperature", "IF Temperature < 10", "  THEN", "    OUTPUT \"Cold\"", "  ELSE", "    IF Temperature <= 25", "      THEN", "        OUTPUT \"Warm\"", "      ELSE", "        OUTPUT \"Hot\"", "    ENDIF", "ENDIF"),
    },
    {
      type: "explain-it",
      id: "selection.teach",
      prompt: "Teach it: explain when you would use a CASE statement instead of IF statements, with an example.",
      modelAnswer:
        "A CASE statement is used when one variable is compared against several single values, each with its own action, such as a menu choice of 1, 2 or 3. It is shorter and clearer than a chain of nested IFs, and OTHERWISE handles any other value. IF statements are better for ranges (Mark >= 50) and for conditions combining several variables with AND or OR.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "selection.exam-not-equal",
          question: "Which relational operator means \"not equal to\" in Cambridge pseudocode?",
          options: [
            { text: "<>", correct: true, feedback: "Yes." },
            { text: "!=", feedback: "That's used in some languages, but pseudocode uses <>." },
            { text: "=<", feedback: "That isn't an operator." },
            { text: "NOT", feedback: "NOT is a logical operator that reverses a Boolean." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "selection.exam-write",
          question: "Write pseudocode to input two numbers and output the larger one, or \"Equal\" if they are the same. [4]",
          code: true,
          modelAnswer: "Inputs both numbers.\nCompares them with IF (e.g. IF Number1 > Number2).\nOutputs the larger number in the right branch.\nOutputs \"Equal\" when they are the same (nested IF or ELSE branch), with matching ENDIFs.\n```\nINPUT Number1\nINPUT Number2\nIF Number1 > Number2\n  THEN\n    OUTPUT Number1\n  ELSE\n    IF Number2 > Number1\n      THEN\n        OUTPUT Number2\n      ELSE\n        OUTPUT \"Equal\"\n    ENDIF\nENDIF\n```",
        },
        {
          format: "structured",
          kind: "written",
          id: "selection.exam-nested",
          question: "Explain what is meant by a nested statement. [2]",
          modelAnswer: "A statement placed inside another statement of the same or a different kind.\nFor example, an IF statement inside another IF, or an IF inside a loop.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Selection", meaning: "Choosing which statements run depending on a condition (IF, CASE)." },
        { term: "Nested statement", meaning: "A statement inside another, e.g. an IF inside an IF or inside a loop." },
      ],
      points: [
        "Relational: = < <= > >= <>. Logical: AND, OR, NOT. Results are BOOLEAN.",
        "IF <condition> / THEN / ELSE / ENDIF (THEN and ELSE indented two spaces).",
        "CASE OF Variable / value : statement / OTHERWISE statement / ENDCASE.",
        "AND: both must be true. OR: at least one true. NOT: reverses.",
      ],
      mistakes: ["Don't use OR to check a value is inside a range: use AND.", "Don't forget an ENDIF for every IF."],
      examTips: ["Test ranges in order (lowest first) so each ELSE only handles what's left."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "selection.p-case",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which statement is best for choosing between menu options 1, 2, 3 and 4?",
      "options": [
        {
          "text": "FOR Choice ← 1 TO 4",
          "feedback": "That repeats; it doesn't choose."
        },
        {
          "text": "REPEAT … UNTIL Choice = 4",
          "feedback": "That's a loop."
        },
        {
          "text": "DECLARE Choice : CASE",
          "feedback": "CASE isn't a data type."
        },
        {
          "text": "CASE OF Choice … ENDCASE",
          "correct": true,
          "feedback": "Yes. One variable, several single values."
        }
      ]
    },
    {
      "id": "selection.p-desc-if",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how an IF … THEN … ELSE statement works.",
      "modelAnswer": "A condition is tested, giving TRUE or FALSE.\nIf it is TRUE, the statements after THEN are run.\nIf it is FALSE, the statements after ELSE are run instead.",
      "form": "descriptive"
    },
    {
      "id": "selection.p-t-grades",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the trace table. The marks input are 82, 45, 50.\n```\nFOR Student ← 1 TO 3\n    INPUT Mark\n    IF Mark >= 70\n      THEN\n        Grade ← 'A'\n      ELSE\n        IF Mark >= 50\n          THEN\n            Grade ← 'B'\n          ELSE\n            Grade ← 'C'\n        ENDIF\n    ENDIF\n    OUTPUT Grade\nNEXT Student\n```",
      "columns": [
        "Mark",
        "Grade",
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
          "82",
          "A",
          "A"
        ],
        [
          "45",
          "C",
          "C"
        ],
        [
          "50",
          "B",
          "B"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "82 ≥ 70: A. 45 is under 50: C. 50 ≥ 50: B.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "selection.p-c-even",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write pseudocode to input a whole number and output \\\"Even\\\" or \\\"Odd\\\".",
      "modelAnswer": "Inputs the number.\nUses MOD(Number, 2) = 0 in an IF condition.\nOutputs \"Even\" in the THEN branch and \"Odd\" in the ELSE branch.\n```\nINPUT Number\nIF MOD(Number, 2) = 0\n  THEN\n    OUTPUT \"Even\"\n  ELSE\n    OUTPUT \"Odd\"\nENDIF\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "selection.p-and-or",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which condition is TRUE only when Age is from 13 to 19 inclusive?",
      "options": [
        {
          "text": "Age >= 13 AND Age <= 19",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Age >= 13 OR Age <= 19",
          "feedback": "OR makes every age TRUE."
        },
        {
          "text": "NOT (Age >= 13)",
          "feedback": "That's under 13."
        },
        {
          "text": "Age > 13 AND Age < 19",
          "feedback": "That leaves out 13 and 19."
        }
      ]
    },
    {
      "id": "selection.p-g-operators",
      "kind": "grid",
      "marks": 5,
      "level": "average",
      "question": "X is 8 and Y is 3. Tick (✓) whether each condition is TRUE or FALSE.",
      "columns": [
        "TRUE",
        "FALSE"
      ],
      "rows": [
        {
          "label": "X > Y AND Y > 5",
          "answer": [
            1
          ]
        },
        {
          "label": "X <> Y",
          "answer": [
            0
          ]
        },
        {
          "label": "NOT (X >= 8)",
          "answer": [
            1
          ]
        },
        {
          "label": "X < 5 OR Y < 5",
          "answer": [
            0
          ]
        },
        {
          "label": "MOD(X, Y) = 2",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "8 > 3 but 3 > 5 is false: FALSE. 8 <> 3: TRUE. X >= 8 is TRUE, NOT gives FALSE. Y < 5 is TRUE, so OR gives TRUE. MOD(8, 3) = 2: TRUE.",
      "form": "table"
    },
    {
      "id": "selection.p-t-case",
      "kind": "trace",
      "level": "average",
      "question": "Complete the trace table. Position starts at 50; the moves input are 'E', 'A', 'X', 'W'.\n```\nFOR Turn ← 1 TO 4\n    INPUT Move\n    CASE OF Move\n      'W' : Position ← Position - 10\n      'E' : Position ← Position + 10\n      'A' : Position ← Position - 1\n      'D' : Position ← Position + 1\n      OTHERWISE OUTPUT \"Beep\"\n    ENDCASE\nNEXT Turn\nOUTPUT Position\n```",
      "columns": [
        "Move",
        "Position",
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
          "E",
          "50",
          ""
        ],
        [
          "A",
          "60",
          ""
        ],
        [
          "X",
          "59",
          "Beep"
        ],
        [
          "W",
          "49",
          "49"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "E: 60. A: 59. X matches no case: Beep. W: 49. Output 49.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "selection.p-c-ticket",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "A ticket costs 300 for adults, 150 for children under 12 and 200 for people aged 65 or over. Write pseudocode to input an age (which must be from 0 to 120, asking again if not) and output the price.",
      "modelAnswer": "Validates the age with a loop until it is from 0 to 120.\nUses IF Age < 12 for the child price.\nUses a nested IF (or ELSE IF) for Age >= 65.\nSets or outputs the right price in each branch (300 otherwise).\nOutputs the price.\n```\nREPEAT\n    OUTPUT \"Enter age\"\n    INPUT Age\nUNTIL Age >= 0 AND Age <= 120\nIF Age < 12\n  THEN\n    Price ← 150\n  ELSE\n    IF Age >= 65\n      THEN\n        Price ← 200\n      ELSE\n        Price ← 300\n    ENDIF\nENDIF\nOUTPUT \"Price: \", Price\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "selection.p-nested-out",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is output when X is 7 and Y is 7?\n```\nIF X > Y\n  THEN\n    OUTPUT \"A\"\n  ELSE\n    IF X = Y\n      THEN\n        OUTPUT \"B\"\n      ELSE\n        OUTPUT \"C\"\n    ENDIF\nENDIF\n```",
      "options": [
        {
          "text": "C",
          "feedback": "X = Y is TRUE, so C isn't reached."
        },
        {
          "text": "Nothing",
          "feedback": "One branch always runs."
        },
        {
          "text": "A",
          "feedback": "7 > 7 is FALSE."
        },
        {
          "text": "B",
          "correct": true,
          "feedback": "Yes. X > Y is FALSE, then X = Y is TRUE."
        }
      ]
    },
    {
      "id": "selection.p-short-case-if",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A program gives a grade from a mark: A for 80 or more, B for 60 to 79, C below 60. Explain why IF statements suit this better than CASE.",
      "modelAnswer": "CASE compares a variable with single values, but grades depend on ranges of marks.\nIF statements can test ranges with relational operators (e.g. Mark >= 80).",
      "form": "short"
    },
    {
      "id": "selection.p-t-case-b",
      "kind": "trace",
      "level": "difficult",
      "question": "Complete the trace table. Position starts at 50; the moves input are 'D', 'D', 'Q', 'W', 'E', 'W'.\n```\nFOR Turn ← 1 TO 6\n    INPUT Move\n    CASE OF Move\n      'W' : Position ← Position - 10\n      'E' : Position ← Position + 10\n      'A' : Position ← Position - 1\n      'D' : Position ← Position + 1\n      OTHERWISE OUTPUT \"Beep\"\n    ENDCASE\nNEXT Turn\nOUTPUT Position\n```",
      "columns": [
        "Move",
        "Position",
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
          "D",
          "50",
          ""
        ],
        [
          "D",
          "51",
          ""
        ],
        [
          "Q",
          "52",
          "Beep"
        ],
        [
          "W",
          "42",
          ""
        ],
        [
          "E",
          "52",
          ""
        ],
        [
          "W",
          "42",
          "42"
        ],
        [
          "",
          "",
          ""
        ]
      ],
      "explanation": "D: 51, D: 52, Q: Beep, W: 42, E: 52, W: 42. Output 42.",
      "form": "trace",
      "marks": 3
    },
    {
      "id": "selection.p-c-missing",
      "kind": "typed",
      "marks": 4,
      "level": "difficult",
      "question": "Complete the missing parts so the algorithm outputs \\\"Teen\\\" for ages 13 to 19 and \\\"Not teen\\\" otherwise.\n```\nINPUT Age\nIF Age (i) 13 (ii) Age (iii) 19\n  THEN\n    OUTPUT \"Teen\"\n  (iv)\n    OUTPUT \"Not teen\"\nENDIF\n```",
      "fields": [
        {
          "answers": [
            ">="
          ],
          "format": "text",
          "label": "(i)"
        },
        {
          "answers": [
            "AND"
          ],
          "format": "text",
          "label": "(ii)"
        },
        {
          "answers": [
            "<="
          ],
          "format": "text",
          "label": "(iii)"
        },
        {
          "answers": [
            "ELSE"
          ],
          "format": "text",
          "label": "(iv)"
        }
      ],
      "explanation": "IF Age >= 13 AND Age <= 19 … ELSE …",
      "form": "code"
    },
  ],
  // practice-bank:end
};
