import type { Topic } from "../../schema";

export const developmentLifeCycle: Topic = {
  id: "development-life-cycle",
  title: "The program development life cycle",
  summary: "Nobody writes a school's timetable app in one go. Analysis, design, coding and testing, and breaking a big problem into small ones.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Your school wants an app that lets students book a slot in the library. A programmer opens a blank file and starts typing code straight away."],
      question: {
        kind: "mcq",
        id: "development-life-cycle.start",
        question: "What is most likely to go wrong?",
        options: [
          { text: "The program won't do what the school actually needs, because nobody worked out the requirements first", correct: true, feedback: "Yes. Before any code, you need to know exactly what the system must do." },
          { text: "Nothing: the fastest way to write a program is to start coding", feedback: "Coding without a plan usually means rewriting it later." },
          { text: "The computer will refuse to run code that wasn't planned", feedback: "The computer runs whatever you write, planned or not." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Programs are built in stages called the **program development life cycle**. In this syllabus it has four stages: **analysis**, **design**, **coding** and **testing**.",
        "**Analysis:** identify the problem and its **requirements** (what the system must do). Two tools help: **abstraction** (keep only the details that matter, ignore the rest) and **decomposition** (break the problem into smaller parts).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "development-life-cycle.abstraction",
        question: "A map app shows roads and stations but leaves out the colour of each building. What is this an example of?",
        options: [
          { text: "Abstraction", correct: true, feedback: "Yes. Unnecessary detail is removed so the important parts stand out." },
          { text: "Decomposition", feedback: "Decomposition splits a problem into parts; this is removing detail." },
          { text: "Testing", feedback: "Testing checks that a program works." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Design:** plan how the program will work, using **decomposition**, **structure diagrams**, **flowcharts** and **pseudocode**.",
        "**Coding:** write the program code, testing each part as you go (**iterative testing**: code a module, test it, fix it, test again).",
        "**Testing:** test the finished program with **test data**, to check it works as the requirements say.",
      ],
    },
    {
      type: "name-it",
      term: "Decomposition",
      statement: "Decomposition is breaking a problem down into smaller parts (sub-problems) that are easier to solve. Every computer system is made up of sub-systems, which are made up of further sub-systems.",
    },
    {
      type: "chat",
      messages: [
        "When you decompose a problem, identify its four component parts: **inputs** (data going in), **processes** (what is done to the data), **outputs** (results produced) and **storage** (data kept for later).",
        "A **structure diagram** shows decomposition as a tree: the whole system at the top, sub-systems below, and smaller sub-systems below those. For the library app: Book a slot → (Log in, Choose a slot, Confirm booking); Choose a slot → (Show free slots, Select a slot).",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Testing only happens at the end, once all the code is written.\""],
      question: {
        kind: "mcq",
        id: "development-life-cycle.iterative",
        question: "What's wrong with this?",
        options: [
          { text: "Code is also tested during the coding stage, a part at a time (iterative testing)", correct: true, feedback: "Yes. Each module is tested as it is written, then the whole program is tested at the end." },
          { text: "Nothing: programs are only tested once", feedback: "Iterative testing happens during coding too." },
          { text: "Testing happens during analysis", feedback: "Analysis works out requirements; testing comes in coding and testing." },
          { text: "Programs never need testing if they are designed well", feedback: "Every program needs testing." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "development-life-cycle.teach",
      prompt: "Teach it: describe what happens in each stage of the program development life cycle for the library booking app.",
      modelAnswer:
        "In analysis, the problem and its requirements are identified, for example that students must log in and book a free slot; abstraction removes unneeded detail and decomposition breaks the problem into parts. In design, the solution is planned using structure diagrams, flowcharts and pseudocode. In coding, the program is written and each part is tested as it is written (iterative testing). In testing, the whole program is tested with test data to check it meets the requirements.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "development-life-cycle.exam-stage",
          question: "In which stage of the program development life cycle are structure diagrams and flowcharts produced?",
          options: [
            { text: "Design", correct: true, feedback: "Yes." },
            { text: "Analysis", feedback: "Analysis identifies the problem and requirements." },
            { text: "Coding", feedback: "Coding writes the program." },
            { text: "Testing", feedback: "Testing uses test data." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "development-life-cycle.exam-decomp",
          question: "Explain what is meant by decomposition, and give one benefit. [2]",
          modelAnswer: "Decomposition is breaking a problem down into smaller sub-problems.\nEach smaller part is easier to understand, solve and test (and parts can be shared between programmers).",
        },
        {
          format: "structured",
          kind: "written",
          id: "development-life-cycle.exam-parts",
          question: "A program reads temperatures from a sensor, works out the average each hour, shows it on a screen and saves it in a file. Identify the input, the process, the output and the storage. [4]",
          modelAnswer: "Input: the temperatures read from the sensor.\nProcess: working out the average temperature each hour.\nOutput: the average shown on the screen.\nStorage: the averages saved in the file.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Program development life cycle", meaning: "The stages of developing a program: analysis, design, coding and testing." },
        { term: "Abstraction", meaning: "Removing unnecessary detail so only the important parts of a problem are kept." },
        { term: "Decomposition", meaning: "Breaking a problem into smaller sub-problems that are easier to solve." },
        { term: "Structure diagram", meaning: "A diagram showing a system broken down into sub-systems, level by level." },
      ],
      points: [
        "Analysis: identify the problem and requirements, using abstraction and decomposition.",
        "Design: decomposition, structure diagrams, flowcharts, pseudocode.",
        "Coding: write the code with iterative testing. Testing: test the program with test data.",
        "Component parts of a problem: inputs, processes, outputs, storage.",
      ],
      mistakes: ["Don't mix up abstraction (removing detail) with decomposition (splitting into parts)."],
      examTips: ["When asked for stages, name all four in order: analysis, design, coding, testing."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "development-life-cycle.p-stages",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is the correct order of the program development life cycle?",
      "options": [
        {
          "text": "Analysis, design, coding, testing",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Coding, testing, analysis, design",
          "feedback": "Code is written after the design."
        },
        {
          "text": "Design, analysis, testing, coding",
          "feedback": "Analysis comes first; testing last."
        },
        {
          "text": "Analysis, coding, design, testing",
          "feedback": "Design comes before coding."
        }
      ]
    },
    {
      "id": "development-life-cycle.p-def-abstraction",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by abstraction.",
      "modelAnswer": "Removing unnecessary details from a problem so only the important parts are kept.",
      "form": "definition"
    },
    {
      "id": "development-life-cycle.p-short-stages",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name the four stages of the program development life cycle, in order.",
      "modelAnswer": "Analysis and then design.\nCoding and then testing.",
      "form": "short"
    },
    {
      "id": "development-life-cycle.p-st-quiz",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A teacher wants a program that asks 10 quiz questions, inputs each answer, and outputs the student's score at the end. The scores are saved in a file.",
      "parts": [
        {
          "kind": "mcq",
          "id": "development-life-cycle.p-st-quiz-1",
          "question": "In which stage of the program development life cycle are the requirements of the program identified?",
          "options": [
            {
              "text": "Analysis",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Coding",
              "feedback": "Coding writes the program."
            },
            {
              "text": "Design",
              "feedback": "Design plans how the requirements will be met."
            },
            {
              "text": "Testing",
              "feedback": "Testing checks it."
            }
          ]
        },
        {
          "kind": "written",
          "id": "development-life-cycle.p-st-quiz-2",
          "question": "Identify the input, process, output and storage in this program.",
          "modelAnswer": "Input: the student's answers.\nProcess: checking each answer and adding to the score.\nOutput: the score shown at the end.\nStorage: the scores saved in the file.",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "development-life-cycle.p-st-quiz-3",
          "question": "Explain one benefit of decomposing this problem.",
          "modelAnswer": "Each smaller part (asking questions, marking, saving) is easier to design, code and test separately.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "development-life-cycle.p-short-structure",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain what a structure diagram shows.",
      "modelAnswer": "It shows how a system is broken down (decomposed) into sub-systems.\nEach level shows smaller parts of the level above, like a tree.",
      "form": "short"
    },
    {
      "id": "development-life-cycle.p-g-stages",
      "kind": "grid",
      "marks": 5,
      "level": "average",
      "question": "Tick (✓) the stage of the program development life cycle in which each task is done.",
      "columns": [
        "Analysis",
        "Design",
        "Coding",
        "Testing"
      ],
      "rows": [
        {
          "label": "Drawing a flowchart",
          "answer": [
            1
          ]
        },
        {
          "label": "Identifying the requirements",
          "answer": [
            0
          ]
        },
        {
          "label": "Writing program code and testing each module",
          "answer": [
            2
          ]
        },
        {
          "label": "Running the program with test data",
          "answer": [
            3
          ]
        },
        {
          "label": "Abstraction",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Requirements and abstraction: analysis. Flowcharts: design. Writing code with iterative testing: coding. Test data on the finished program: testing.",
      "form": "table"
    },
    {
      "id": "development-life-cycle.p-def-decomposition",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "Define decomposition.",
      "modelAnswer": "Breaking a problem down into smaller sub-problems that are easier to solve.",
      "form": "definition"
    },
    {
      "id": "development-life-cycle.p-short-subsys",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain, with an example, what is meant by a sub-system.",
      "modelAnswer": "A sub-system is a smaller part of a larger system, which may itself be made of further sub-systems.\nFor example, an online shop has a payment sub-system, which includes a card-checking sub-system.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
