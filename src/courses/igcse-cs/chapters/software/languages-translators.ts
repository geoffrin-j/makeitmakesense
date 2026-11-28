import type { Topic } from "../../schema";

export const languagesTranslators: Topic = {
  id: "languages-translators",
  title: "Programming languages, translators and IDEs",
  summary: "Python reads almost like English; machine code is pure binary. High-level and low-level languages, assemblers, compilers and interpreters, and what an IDE gives a programmer.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A programmer writes total = price * quantity in Python. The CPU only understands machine code: binary instructions from its instruction set."],
      question: {
        kind: "mcq",
        id: "languages-translators.translate",
        question: "What has to happen before the CPU can run that line?",
        options: [
          { text: "It must be translated into machine code", correct: true, feedback: "Yes. A translator (compiler or interpreter) does that." },
          { text: "Nothing: CPUs understand Python", feedback: "CPUs only run machine code." },
          { text: "It must be compressed", feedback: "Compression doesn't help; translation is needed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **high-level language** (Python, Java, Visual Basic) uses English-like words and mathematical notation. It is easy to read, write and debug, and it is **machine independent**: the same code can run on different types of computer once translated. But it must be translated, and the programmer can't control the hardware directly.",
        "A **low-level language** is close to what the CPU runs: **machine code** (binary) or **assembly language**. It is hard to read, write and debug, and it is written for one type of CPU (machine dependent). But it allows **direct manipulation of the hardware** and can be very fast and use little memory, which suits embedded systems and device drivers.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "languages-translators.which",
        question: "A programmer must write code that directly controls the registers of a small microcontroller. Which kind of language suits this best?",
        options: [
          { text: "A low-level language", correct: true, feedback: "Yes. Low-level languages allow direct manipulation of the hardware." },
          { text: "A high-level language, because it is easier", feedback: "Easier to write, but it doesn't give direct control of the hardware." },
          { text: "Either: they are the same", feedback: "Only low-level languages give direct access to hardware." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Assembly language** is a low-level language that uses **mnemonics**: short codes such as LDA (load), ADD, STO (store). Each mnemonic stands for one machine code instruction. An **assembler** translates assembly language into machine code.",
      ],
    },
    {
      type: "name-it",
      term: "Compiler and interpreter",
      statement: "A compiler translates the whole high-level program at once, before it is executed, producing an executable file; it gives an error report for the whole code. An interpreter translates and executes the code one line at a time; it stops when it finds an error.",
    },
    {
      type: "visual",
      visual: "compiler-interpreter",
      caption: "Run the same program, which has an error on line 3, through a compiler and an interpreter. Compare when and how the errors are reported.",
    },
    {
      type: "trap",
      messages: ["A games company sells its finished game to customers."],
      question: {
        kind: "mcq",
        id: "languages-translators.sell",
        question: "Why would it distribute a compiled executable, not the source code?",
        options: [
          { text: "Customers don't need a translator, it runs faster, and the source code stays secret", correct: true, feedback: "Yes. A compiled executable runs on its own and doesn't reveal the code." },
          { text: "Compiled programs have no bugs", feedback: "Compiling doesn't remove logic errors; but the executable is fast and hides the source code." },
          { text: "Interpreters can't run games", feedback: "They can, but each customer would need the interpreter and the source code." },
          { text: "Compiled files are always smaller than source code", feedback: "That's not the main reason." },
        ],
      },
      after: ["The usual pattern: an interpreter is used while developing a program (errors are found line by line and you can test parts as you go), and a compiler is used to translate the final program."],
    },
    {
      type: "chat",
      messages: [
        "Programmers write code in an **IDE** (integrated development environment). Its common functions: a **code editor**; a **run-time environment** to run and test the code; **translators** (compiler or interpreter); **error diagnostics** (highlighting errors and explaining them); **auto-completion** (suggesting names as you type); **auto-correction** (fixing simple mistakes); **prettyprint** (colouring keywords and indenting code to make it readable).",
      ],
    },
    {
      type: "explain-it",
      id: "languages-translators.teach",
      prompt: "Teach it: explain the differences between a compiler and an interpreter, and say when each is most useful.",
      modelAnswer:
        "A compiler translates the whole high-level program into machine code before it is executed, producing an executable file that can be run again without translating; it reports all the errors in the code together after translation. An interpreter translates and executes the program one line at a time; it stops at the first error it finds, reporting it, and the program must be translated every time it runs. An interpreter is useful while developing a program, because errors can be found and fixed line by line; a compiler is useful for the final program, because the executable runs faster and can be distributed without the source code.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "languages-translators.exam-assembler",
          question: "What translates assembly language into machine code?",
          options: [
            { text: "An assembler", correct: true, feedback: "Yes." },
            { text: "A compiler", feedback: "Compilers translate high-level languages." },
            { text: "An interpreter", feedback: "Interpreters translate high-level languages." },
            { text: "An IDE", feedback: "An IDE contains translators but isn't the assembler itself." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "languages-translators.exam-high",
          question: "Give two advantages of writing a program in a high-level language rather than a low-level language. [2]",
          modelAnswer: "It is easier to read, write and understand (uses English-like statements).\nIt is easier to debug, and it is machine independent (can run on different computers).",
        },
        {
          format: "structured",
          kind: "written",
          id: "languages-translators.exam-ide",
          question: "Describe two functions of an IDE that help a programmer. [2]",
          modelAnswer: "Error diagnostics: errors are highlighted and explained, so they are easier to find and fix.\nAuto-completion: suggests keywords and variable names as the programmer types (or prettyprint, code editor, run-time environment, translator, auto-correction).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "High-level language", meaning: "An English-like programming language that is machine independent and must be translated." },
        { term: "Low-level language", meaning: "Machine code or assembly language; close to the hardware and machine dependent." },
        { term: "Assembler", meaning: "Translates assembly language (mnemonics) into machine code." },
        { term: "Compiler", meaning: "Translates the whole program at once, before execution, producing an executable file." },
        { term: "Interpreter", meaning: "Translates and executes the program line by line, stopping at an error." },
      ],
      points: [
        "High-level: easy to read, write, debug; machine independent; no direct hardware control.",
        "Low-level: direct manipulation of hardware; hard to read and debug; machine dependent.",
        "Compiler: error report for the whole code; executable runs without the translator; faster to run.",
        "Interpreter: stops at the first error; must translate each time; good while developing.",
        "IDE: code editor, run-time environment, translators, error diagnostics, auto-completion, auto-correction, prettyprint.",
      ],
      mistakes: [
        "Don't say an assembler translates high-level code.",
        "Don't say a compiler runs the code line by line.",
      ],
      examTips: [
        "Compare compilers and interpreters on: how they translate, when errors are reported, and whether an executable is produced.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "languages-translators.p-def-hll",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a high-level language.",
      "modelAnswer": "A programming language that uses English-like statements, is machine independent and must be translated into machine code.",
      "form": "definition"
    },
    {
      "id": "languages-translators.p-desc-interpreter",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how an interpreter translates a high-level language program.",
      "modelAnswer": "The interpreter translates one line (statement) of the program at a time.\nEach line is executed straight after it is translated.\nIf an error is found, the interpreter stops and reports it.",
      "form": "descriptive"
    },
    {
      "id": "languages-translators.p-g-translator",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Tick (✓) one box in each row to show which translator is described.",
      "columns": [
        "Compiler",
        "Interpreter",
        "Assembler"
      ],
      "rows": [
        {
          "label": "Translates assembly language into machine code",
          "answer": [
            2
          ]
        },
        {
          "label": "Translates and executes one line at a time",
          "answer": [
            1
          ]
        },
        {
          "label": "Translates the whole program, producing an executable file",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Assembler: assembly language. Interpreter: line by line. Compiler: the whole program, producing an executable.",
      "form": "table"
    },
    {
      "id": "languages-translators.p-st-learn",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "A student is learning to program in Python, a high-level language.",
      "parts": [
        {
          "kind": "written",
          "id": "languages-translators.p-st-learn-1",
          "question": "Give one advantage of using a high-level language.",
          "modelAnswer": "It is easy to read and write, because it uses English-like statements (or easier to debug, machine independent).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "languages-translators.p-st-learn-2",
          "question": "The student's IDE colours keywords and indents code automatically. What is this function called?",
          "options": [
            {
              "text": "Run-time environment",
              "feedback": "That runs the code."
            },
            {
              "text": "Error diagnostics",
              "feedback": "That highlights errors."
            },
            {
              "text": "Auto-correction",
              "feedback": "That fixes mistakes."
            },
            {
              "text": "Prettyprint",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "languages-translators.p-st-learn-3",
          "question": "State the name of the type of translator that runs Python code one line at a time.",
          "modelAnswer": "An interpreter.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "languages-translators.p-mnemonic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which language uses mnemonics such as LDA and ADD?",
      "options": [
        {
          "text": "Assembly language",
          "correct": true,
          "feedback": "Yes. It's a low-level language."
        },
        {
          "text": "Python",
          "feedback": "Python is high-level."
        },
        {
          "text": "HTML",
          "feedback": "HTML is a markup language for web pages."
        },
        {
          "text": "Machine code",
          "feedback": "Machine code is binary, not mnemonics."
        }
      ]
    },
    {
      "id": "languages-translators.p-short-low",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two advantages of writing a program in a low-level language.",
      "modelAnswer": "It allows direct manipulation of the hardware.\nThe program can run faster and use less memory (useful for embedded systems).",
      "form": "short"
    },
    {
      "id": "languages-translators.p-desc-compiler",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how a compiler translates a high-level language program and how it reports errors.",
      "modelAnswer": "The compiler translates the whole program (source code) at once, before it is executed.\nIt produces an executable file of machine code that can be run without the compiler.\nIf errors are found, it produces an error report for the whole code (and no executable).",
      "form": "descriptive"
    },
    {
      "id": "languages-translators.p-st-ide",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A team of programmers is writing a game using an IDE.",
      "parts": [
        {
          "kind": "written",
          "id": "languages-translators.p-st-ide-1",
          "question": "Describe two functions of an IDE that would help the team find and fix mistakes.",
          "modelAnswer": "Error diagnostics highlight and explain errors in the code.\nAuto-correction fixes simple mistakes as they type (or a run-time environment lets them test the code).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "languages-translators.p-st-ide-2",
          "question": "While developing the game, they use an interpreter. Explain why.",
          "modelAnswer": "The interpreter stops at the first error and shows where it is, so it can be fixed straight away.\nParts of the program can be tested without translating the whole program.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "languages-translators.p-st-ide-3",
          "question": "The finished game is compiled. Give one reason why.",
          "modelAnswer": "The executable file runs without a translator and faster (and the source code is not shared with customers).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "languages-translators.p-machine-indep",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is meant by saying a high-level language is machine independent?",
      "options": [
        {
          "text": "It doesn't need a CPU",
          "feedback": "Every program runs on a CPU."
        },
        {
          "text": "The same program can run on different types of computer once translated",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It can control the hardware directly",
          "feedback": "That's a feature of low-level languages."
        },
        {
          "text": "It doesn't need translating",
          "feedback": "It must be translated."
        }
      ]
    },
    {
      "id": "languages-translators.p-def-compiler",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by a compiler.",
      "modelAnswer": "A translator that converts the whole high-level program into machine code at once, before it is executed, producing an executable file.",
      "form": "definition"
    },
    {
      "id": "languages-translators.p-short-errors",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain the difference in the way a compiler and an interpreter report errors.",
      "modelAnswer": "A compiler checks the whole program and produces an error report for all the errors it finds, after translation.\nAn interpreter stops as soon as it finds an error, reporting that one error, and won't continue until it is fixed.",
      "form": "short"
    },
    {
      "id": "languages-translators.p-desc-compare",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A programmer is writing software to control a washing machine's motor. Explain whether she should use a high-level or a low-level language.",
      "modelAnswer": "A low-level language allows direct manipulation of the hardware, such as the motor's registers.\nLow-level code can run quickly and use very little memory, which suits a small embedded system.\nHowever it is harder to write and debug, and only works on that type of processor.\nA high-level language would be easier to write and maintain, so the choice depends on how much direct hardware control and efficiency are needed.",
      "form": "descriptive"
    },
    {
      "id": "languages-translators.p-g-features",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) one box in each row to show whether each statement describes a compiler or an interpreter.",
      "columns": [
        "Compiler",
        "Interpreter"
      ],
      "rows": [
        {
          "label": "Produces an executable file",
          "answer": [
            0
          ]
        },
        {
          "label": "Stops at the first error",
          "answer": [
            1
          ]
        },
        {
          "label": "Mostly used while a program is being developed",
          "answer": [
            1
          ]
        },
        {
          "label": "Must be present every time the program is run",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "A compiler produces an executable that runs alone. An interpreter stops at errors, is used during development, and is needed each time the program runs.",
      "form": "table"
    },
    {
      "id": "languages-translators.p-g-levels",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) one box in each row to show whether each statement applies to high-level or low-level languages.",
      "columns": [
        "High-level",
        "Low-level"
      ],
      "rows": [
        {
          "label": "Easy to read and debug",
          "answer": [
            0
          ]
        },
        {
          "label": "Allows direct manipulation of hardware",
          "answer": [
            1
          ]
        },
        {
          "label": "Machine independent",
          "answer": [
            0
          ]
        },
        {
          "label": "Includes assembly language",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "High-level languages are readable and machine independent; low-level languages (machine code, assembly) give direct hardware control.",
      "form": "table"
    },
    {
      "id": "languages-translators.p-st-assembly",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A program for a small microcontroller is written in assembly language.",
      "parts": [
        {
          "kind": "written",
          "id": "languages-translators.p-st-assembly-1",
          "question": "State what is meant by assembly language.",
          "modelAnswer": "A low-level language that uses mnemonics (such as LDA, ADD) to represent machine code instructions.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "languages-translators.p-st-assembly-2",
          "question": "State the translator needed and what it produces.",
          "modelAnswer": "The translator needed is an assembler.\nIt produces machine code that the processor can execute.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "languages-translators.p-st-assembly-3",
          "question": "Give one disadvantage of writing the program in assembly language.",
          "modelAnswer": "It is hard to read, write and debug (and it only works on one type of processor).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "languages-translators.p-st-assembly-4",
          "question": "Why might assembly language be chosen for the microcontroller?",
          "options": [
            {
              "text": "It is machine independent",
              "feedback": "Assembly is machine dependent."
            },
            {
              "text": "It doesn't need translating",
              "feedback": "It needs an assembler."
            },
            {
              "text": "It allows direct manipulation of the hardware and efficient code",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It is easier to read than Python",
              "feedback": "It's harder to read."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
