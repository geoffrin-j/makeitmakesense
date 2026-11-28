import type { Topic } from "../../schema";
import { code } from "../code";

export const proceduresFunctions: Topic = {
  id: "procedures-functions",
  title: "Procedures, functions and maintainable programs",
  summary: "Write it once, use it everywhere. Procedures and functions, parameters, local and global variables, and how to write programs others can maintain.",
  minutes: 20,
  screens: [
    {
      type: "hook",
      messages: ["A game draws a line of stars between every screen: 40 times in the program, each time with the same five lines of code."],
      question: {
        kind: "mcq",
        id: "procedures-functions.reuse",
        question: "What's a better way?",
        options: [
          { text: "Write the five lines once as a named subroutine, and call it 40 times", correct: true, feedback: "Yes. One definition, many calls; a change is made in one place." },
          { text: "Copy and paste is fine", feedback: "If the line changes, 40 copies must be edited." },
          { text: "Put all 200 lines in a loop", feedback: "The lines are needed at different places, not in a row." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **procedure** is a named set of statements that performs a task. It is defined once, at the start of the code, and run with CALL.",
        code("PROCEDURE Stars(Number : INTEGER)", "    FOR Count ← 1 TO Number", "        OUTPUT \"*\"", "    NEXT Count", "ENDPROCEDURE", "", "CALL Stars(10)"),
        "**Parameters** pass values into a subroutine (here Number). The value in the call (10) is the **argument**. Up to three parameters are used in this syllabus.",
      ],
    },
    {
      type: "name-it",
      term: "Function",
      statement: "A function is a subroutine that returns a single value to where it was called, using RETURN. It is used as part of an expression, not with CALL. Its definition states the data type it returns.",
    },
    {
      type: "chat",
      messages: [
        code("FUNCTION Area(Length : REAL, Width : REAL) RETURNS REAL", "    RETURN Length * Width", "ENDFUNCTION", "", "RoomSize ← Area(4.5, 3.0)", "OUTPUT \"Area is \", Area(2.0, 2.0)"),
        "Procedure: does a task, returns nothing, called with CALL. Function: returns a value, called inside an expression.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "procedures-functions.call",
        question: "Which is a correct use of the function Area?",
        options: [
          { text: "Total ← Area(3.0, 2.0) + 5", correct: true, feedback: "Yes. The returned value is used in an expression." },
          { text: "CALL Area(3.0, 2.0)", feedback: "CALL is for procedures; the returned value would be thrown away." },
          { text: "Area ← 6.0", feedback: "You don't assign to a function's name." },
          { text: "Area(3.0)", feedback: "It needs both parameters." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **local variable** is declared inside a subroutine and can only be used there; it disappears when the subroutine ends. A **global variable** is declared in the main program and can be used anywhere. Prefer local variables: subroutines can't accidentally change each other's data, and they are easier to test and reuse.",
        "A **maintainable program** is easy for others to read, fix and update: use **meaningful identifiers** (for variables, constants, arrays, procedures and functions), **comments** (// in pseudocode) to explain the code, and **procedures and functions** to split it into clear parts.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes a procedure that changes a global variable Score, and another procedure that also uses Score for something else."],
      question: {
        kind: "mcq",
        id: "procedures-functions.global",
        question: "What's the risk?",
        options: [
          { text: "One procedure can change Score unexpectedly for the other: a hard-to-find bug", correct: true, feedback: "Yes. Local variables and parameters avoid this." },
          { text: "Global variables can't be changed", feedback: "They can, from anywhere, which is the risk." },
          { text: "Procedures can't use global variables", feedback: "They can; it just makes bugs more likely." },
          { text: "None", feedback: "Shared global data is a common source of errors." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "procedures-functions.teach",
      prompt: "Teach it: explain the difference between a procedure and a function, and between local and global variables.",
      modelAnswer:
        "Both are named subroutines defined once and used many times, and both can take parameters. A procedure carries out a task and is run with CALL; a function returns a single value with RETURN and is used as part of an expression, such as Total ← Area(3.0, 2.0). A local variable is declared inside a subroutine and can only be used there; a global variable is declared in the main program and can be used anywhere in the program. Local variables are safer because other parts of the program can't change them by mistake.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "procedures-functions.exam-return",
          question: "Which keyword sends a value back from a function?",
          options: [
            { text: "RETURN", correct: true, feedback: "Yes." },
            { text: "CALL", feedback: "CALL runs a procedure." },
            { text: "OUTPUT", feedback: "OUTPUT displays a value; it doesn't return it." },
            { text: "RETURNS", feedback: "RETURNS states the data type in the function's header." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "procedures-functions.exam-write",
          question: "Write a pseudocode function Larger that takes two integers and returns the larger one. [4]",
          code: true,
          modelAnswer: "Function header with two INTEGER parameters and RETURNS INTEGER.\nCompares the two parameters with IF.\nReturns the larger value with RETURN (in both branches).\nCloses with ENDFUNCTION (and ENDIF).\n```\nFUNCTION Larger(Num1 : INTEGER, Num2 : INTEGER) RETURNS INTEGER\n    IF Num1 > Num2\n      THEN\n        RETURN Num1\n      ELSE\n        RETURN Num2\n    ENDIF\nENDFUNCTION\n```",
        },
        {
          format: "structured",
          kind: "written",
          id: "procedures-functions.exam-maintain",
          question: "Give three ways a programmer can make a program easier to maintain. [3]",
          modelAnswer: "Use meaningful identifiers for variables, constants, arrays and subroutines.\nAdd comments to explain what parts of the code do.\nUse procedures and functions to split the program into smaller, clear parts.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Procedure", meaning: "A named subroutine that performs a task; run with CALL; returns no value." },
        { term: "Function", meaning: "A named subroutine that returns a single value (RETURN); used in an expression." },
        { term: "Parameter", meaning: "A variable in a subroutine's definition that receives a value passed in when it is called." },
        { term: "Local variable", meaning: "Declared inside a subroutine; only usable there." },
        { term: "Global variable", meaning: "Declared in the main program; usable anywhere." },
      ],
      points: [
        "PROCEDURE Name(Param : TYPE) … ENDPROCEDURE; CALL Name(Value).",
        "FUNCTION Name(Param : TYPE) RETURNS TYPE … RETURN value … ENDFUNCTION.",
        "Maintainable programs: meaningful identifiers, comments (//), procedures and functions.",
      ],
      mistakes: ["Don't CALL a function or use a procedure in an expression."],
      examTips: ["In a function answer, check the header has RETURNS and the body has RETURN."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "procedures-functions.p-def-procedure",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a procedure.",
      "modelAnswer": "A named set of statements (subroutine) that performs a task and is called by its name.",
      "form": "definition"
    },
    {
      "id": "procedures-functions.p-t-func",
      "kind": "trace",
      "level": "easy",
      "question": "Complete the trace table.\n```\nFUNCTION SumSquare(A : INTEGER, B : INTEGER) RETURNS INTEGER\n    Result ← A * A + B * B\n    RETURN Result\nENDFUNCTION\n\nOUTPUT SumSquare(2, 3)\nOUTPUT SumSquare(4, 1)\n```",
      "columns": [
        "A",
        "B",
        "Result",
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
        ]
      ],
      "answer": [
        [
          "2",
          "3",
          "13",
          "13"
        ],
        [
          "4",
          "1",
          "17",
          "17"
        ],
        [
          "",
          "",
          "",
          ""
        ]
      ],
      "explanation": "First call: 4 + 9 = 13. Second call: 16 + 1 = 17.",
      "form": "trace",
      "marks": 4
    },
    {
      "id": "procedures-functions.p-function-call",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Total ← Total + Cost(3) is a correct statement. What is Cost?",
      "options": [
        {
          "text": "A procedure",
          "feedback": "Procedures are called with CALL and return no value."
        },
        {
          "text": "An array",
          "feedback": "Arrays use square brackets."
        },
        {
          "text": "A function",
          "correct": true,
          "feedback": "Yes. It returns a value used in the expression."
        },
        {
          "text": "A constant",
          "feedback": "A constant takes no parameter."
        }
      ]
    },
    {
      "id": "procedures-functions.p-local",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A variable is declared inside a procedure. Where can it be used?",
      "options": [
        {
          "text": "Anywhere in the program",
          "feedback": "That's a global variable."
        },
        {
          "text": "Only inside that procedure",
          "correct": true,
          "feedback": "Yes. It's a local variable."
        },
        {
          "text": "Only in other procedures",
          "feedback": "It can only be used in its own procedure."
        },
        {
          "text": "Only in the main program",
          "feedback": "It belongs to the procedure."
        }
      ]
    },
    {
      "id": "procedures-functions.p-def-parameter",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a parameter.",
      "modelAnswer": "A variable in a subroutine's definition that receives a value passed in when the subroutine is called.",
      "form": "definition"
    },
    {
      "id": "procedures-functions.p-def-function",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a function.",
      "modelAnswer": "A subroutine that returns a single value to the place where it was called.",
      "form": "definition"
    },
    {
      "id": "procedures-functions.p-short-global",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why local variables are preferred to global variables in procedures.",
      "modelAnswer": "A local variable can only be changed inside its own procedure, so other parts of the program can't change it by mistake.\nThis makes procedures easier to test, debug and reuse.",
      "form": "short"
    },
    {
      "id": "procedures-functions.p-desc-maintain",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe three ways of making a program easy to maintain.",
      "modelAnswer": "Use meaningful identifiers for variables, constants, arrays and subroutines.\nAdd comments that explain what parts of the code do.\nSplit the program into procedures and functions, each doing one task.",
      "form": "descriptive"
    },
    {
      "id": "procedures-functions.p-g-proc-func",
      "kind": "grid",
      "marks": 5,
      "level": "average",
      "question": "Tick (✓) whether each statement is true of procedures, functions or both.",
      "columns": [
        "Procedure",
        "Function",
        "Both"
      ],
      "rows": [
        {
          "label": "Returns a value using RETURN",
          "answer": [
            1
          ]
        },
        {
          "label": "Called with CALL",
          "answer": [
            0
          ]
        },
        {
          "label": "Can have parameters",
          "answer": [
            2
          ]
        },
        {
          "label": "Is used inside an expression",
          "answer": [
            1
          ]
        },
        {
          "label": "Is defined once and can be used many times",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Only functions return a value and are used in expressions; only procedures use CALL; both can have parameters and be reused.",
      "form": "table"
    },
    {
      "id": "procedures-functions.p-c-procedure",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a procedure Line that takes a character and a number, and outputs the character that many times. Then write the statement to call it to output 20 '#' characters.",
      "modelAnswer": "Procedure header with two parameters, e.g. Symbol : CHAR, Size : INTEGER.\nA FOR loop from 1 to Size.\nOutputs Symbol inside the loop, with ENDPROCEDURE.\nCalls it with CALL Line('#', 20).\n```\nPROCEDURE Line(Symbol : CHAR, Size : INTEGER)\n    FOR Count ← 1 TO Size\n        OUTPUT Symbol\n    NEXT Count\nENDPROCEDURE\n\nCALL Line('#', 20)\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "procedures-functions.p-st-area",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "A program works out the cost of carpet for rectangular rooms.\n```\nCONSTANT PricePerSqM ← 450\n\nFUNCTION Area(Length : REAL, Width : REAL) RETURNS REAL\n    RETURN Length * Width\nENDFUNCTION\n\nINPUT RoomLength\nINPUT RoomWidth\nCost ← Area(RoomLength, RoomWidth) * PricePerSqM\nOUTPUT Cost\n```",
      "parts": [
        {
          "kind": "grid",
          "id": "procedures-functions.p-st-area-1",
          "question": "Tick (✓) what each identifier is.",
          "columns": [
            "Constant",
            "Parameter",
            "Variable in the main program",
            "Function"
          ],
          "rows": [
            {
              "label": "PricePerSqM",
              "answer": [
                0
              ]
            },
            {
              "label": "Width",
              "answer": [
                1
              ]
            },
            {
              "label": "Area",
              "answer": [
                3
              ]
            },
            {
              "label": "Cost",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "PricePerSqM is a constant; Length and Width are parameters; Area is a function; RoomLength, RoomWidth and Cost are variables in the main program.",
          "marks": 4
        },
        {
          "kind": "typed",
          "id": "procedures-functions.p-st-area-2",
          "question": "What is output when the inputs are 4.0 and 3.0?",
          "fields": [
            {
              "answers": [
                "5400",
                "5400.0"
              ],
              "format": "text",
              "label": "Output"
            }
          ],
          "explanation": "Area = 12.0; 12.0 × 450 = 5400.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "procedures-functions.p-st-area-3",
          "question": "Explain why Area is written as a function rather than a procedure.",
          "modelAnswer": "It works out and returns a single value (the area).\nThe returned value is used directly in an expression (multiplied by the price).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "procedures-functions.p-params-count",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "FUNCTION Mean(A : INTEGER, B : INTEGER, C : INTEGER) RETURNS REAL. Which call is correct?",
      "options": [
        {
          "text": "Average ← Mean(4, 7)",
          "feedback": "It needs three parameters."
        },
        {
          "text": "CALL Mean(4, 7, 9)",
          "feedback": "Functions aren't called with CALL."
        },
        {
          "text": "Average ← Mean(4, 7, 9)",
          "correct": true,
          "feedback": "Yes: three integer arguments, and the result is used."
        },
        {
          "text": "Mean(4, 7, 9) ← Average",
          "feedback": "You can't assign to a function call."
        }
      ]
    },
    {
      "id": "procedures-functions.p-def-local",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a global variable.",
      "modelAnswer": "A variable declared in the main program that can be used anywhere in the program, including inside subroutines.",
      "form": "definition"
    },
    {
      "id": "procedures-functions.p-def-library",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a library routine.",
      "modelAnswer": "A pre-written, tested subroutine provided with a programming language, such as MOD, DIV, ROUND or RANDOM.",
      "form": "definition"
    },
    {
      "id": "procedures-functions.p-desc-proc-func",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Explain the differences between procedures and functions, and between parameters and local variables.",
      "modelAnswer": "A procedure performs a task and is called as a statement with CALL.\nA function returns a single value with RETURN and is used as part of an expression.\nParameters receive values passed in from the call.\nLocal variables are declared inside the subroutine and only exist (and can only be used) inside it.",
      "form": "descriptive"
    },
    {
      "id": "procedures-functions.p-c-validate-func",
      "kind": "written",
      "marks": 6,
      "level": "difficult",
      "question": "Write a function Valid that takes a string and returns TRUE if it is exactly 6 characters long and its first character is 'S', and FALSE otherwise. Then write pseudocode that keeps inputting a student code until Valid returns TRUE.",
      "modelAnswer": "Function header with a STRING parameter and RETURNS BOOLEAN.\nUses LENGTH(…) = 6.\nUses SUBSTRING(…, 1, 1) = 'S', combined with AND.\nReturns TRUE or FALSE (RETURN in the function, with ENDFUNCTION).\nA loop that inputs the code (e.g. REPEAT … UNTIL).\nCalls Valid(StudentCode) in the loop condition.\n```\nFUNCTION Valid(Code : STRING) RETURNS BOOLEAN\n    IF LENGTH(Code) = 6 AND SUBSTRING(Code, 1, 1) = 'S'\n      THEN\n        RETURN TRUE\n      ELSE\n        RETURN FALSE\n    ENDIF\nENDFUNCTION\n\nREPEAT\n    OUTPUT \"Enter student code\"\n    INPUT StudentCode\nUNTIL Valid(StudentCode)\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "procedures-functions.p-st-scenario",
      "kind": "case",
      "marks": 8,
      "level": "difficult",
      "passage": "A school club records the number of hours each of its 12 members volunteers each week, in the array Hours[1:12]. Members who volunteer 5 or more hours get a badge.",
      "parts": [
        {
          "kind": "written",
          "id": "procedures-functions.p-st-scenario-1",
          "question": "Write a function Badges that takes no parameters, counts how many members get a badge and returns the count.",
          "modelAnswer": "Function header with RETURNS INTEGER (and ENDFUNCTION).\nA counter set to 0 and a loop from 1 to 12.\nAdds 1 when Hours[Member] >= 5.\nReturns the counter.\n```\nFUNCTION Badges RETURNS INTEGER\n    DECLARE Count : INTEGER\n    Count ← 0\n    FOR Member ← 1 TO 12\n        IF Hours[Member] >= 5\n          THEN\n            Count ← Count + 1\n        ENDIF\n    NEXT Member\n    RETURN Count\nENDFUNCTION\n```",
          "marks": 4,
          "code": true
        },
        {
          "kind": "written",
          "id": "procedures-functions.p-st-scenario-2",
          "question": "Write a statement that outputs the number of badges using your function.",
          "modelAnswer": "OUTPUT \"Badges: \", Badges()  (or OUTPUT Badges)",
          "marks": 1,
          "code": true
        },
        {
          "kind": "written",
          "id": "procedures-functions.p-st-scenario-3",
          "question": "Count in your function is a local variable. Explain one advantage of this.",
          "modelAnswer": "It can't be changed accidentally by other parts of the program (and its name can be reused elsewhere).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "procedures-functions.p-st-scenario-4",
          "question": "Explain how the program could keep the hours for next week's meeting.",
          "modelAnswer": "Write the values in the array to a file (OPENFILE … FOR WRITE, WRITEFILE, CLOSEFILE).\nRead them back from the file next week, because the array is lost when the program closes.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
