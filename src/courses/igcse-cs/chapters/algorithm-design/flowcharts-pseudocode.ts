import type { Topic } from "../../schema";
import { code } from "../code";

export const flowchartsPseudocode: Topic = {
  id: "flowcharts-pseudocode",
  title: "Flowcharts and pseudocode",
  summary: "A recipe written so precisely that a machine could follow it. Writing algorithms as flowcharts and in Cambridge pseudocode, and saying what an algorithm does.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Two friends are given the same instruction: \"Keep asking for a password until it's right.\" One writes a flowchart, the other writes it in short, capitalised statements."],
      question: {
        kind: "mcq",
        id: "flowcharts-pseudocode.same",
        question: "Can both describe exactly the same algorithm?",
        options: [
          { text: "Yes: an algorithm can be shown as a flowchart or as pseudocode", correct: true, feedback: "Yes. They are two ways of writing the same steps." },
          { text: "No: flowcharts can't show loops", feedback: "Flowcharts show loops with a decision and an arrow going back." },
          { text: "No: only program code can describe an algorithm", feedback: "Algorithms are designed in flowcharts and pseudocode before any code." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An **algorithm** is a precise set of steps to solve a problem. You must be able to write and read algorithms as **flowcharts** and in **pseudocode**.",
        "Flowchart symbols: a **terminator** (rounded ends) for Start and Stop; a **process** rectangle for a calculation or assignment; an **input/output** parallelogram; a **decision** diamond with two exits (Yes/No or True/False); a **subroutine** rectangle with double sides for calling a separate procedure. **Flow lines** with arrows connect them.",
      ],
    },
    {
      type: "visual",
      visual: "flowchart",
      caption: "Step through the flowchart and its pseudocode side by side. The decision diamond and the arrow back make the loop.",
    },
    {
      type: "chat",
      messages: [
        "**Pseudocode** looks like a program but isn't for any particular language. Cambridge pseudocode has strict rules: keywords in CAPITALS, ← for assignment, OUTPUT and INPUT for output and input, and indented blocks.",
        "The password loop in pseudocode:\n" + code("REPEAT", "    OUTPUT \"Enter the password\"", "    INPUT Password", "UNTIL Password = \"Secret\"", "OUTPUT \"Access granted\""),
        "If your keyboard has no ← arrow, type <- instead; the meaning is the same.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "flowcharts-pseudocode.symbol",
        question: "Which flowchart symbol is used for INPUT Password?",
        options: [
          { text: "A parallelogram (input/output)", correct: true, feedback: "Yes. Inputs and outputs use the parallelogram." },
          { text: "A diamond", feedback: "A diamond is a decision with two exits." },
          { text: "A rectangle", feedback: "A rectangle is a process (calculation or assignment)." },
          { text: "A rounded terminator", feedback: "Terminators are only for Start and Stop." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Algorithm",
      statement: "An algorithm is a step-by-step set of instructions to solve a problem. It can be written as a flowchart, in pseudocode or as program code.",
    },
    {
      type: "chat",
      messages: [
        "Exams often show an algorithm and ask you to **state its purpose** (what it does overall) or **describe its processes** (what each part does). Read it line by line, imagine some values, and then sum it up in one sentence.",
        code("Count ← 0", "FOR Student ← 1 TO 30", "    INPUT Mark", "    IF Mark >= 50", "      THEN", "        Count ← Count + 1", "    ENDIF", "NEXT Student", "OUTPUT Count"),
        "Purpose: it inputs 30 marks and outputs how many of them are 50 or more (how many students passed).",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes a decision in pseudocode as: `IF Mark is bigger than 50`"],
      question: {
        kind: "mcq",
        id: "flowcharts-pseudocode.precise",
        question: "Why would this lose marks?",
        options: [
          { text: "Pseudocode must be precise: write IF Mark > 50", correct: true, feedback: "Yes. The syllabus is clear: x > y is acceptable; \"x is greater than y\" is not." },
          { text: "IF statements are not allowed in pseudocode", feedback: "IF is a standard pseudocode keyword." },
          { text: "It should be IF Mark = 50", feedback: "That tests for equality, a different condition." },
          { text: "Nothing is wrong", feedback: "Words like \"is bigger than\" aren't precise pseudocode." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Describe the purpose of this algorithm:\n" + code("Total ← 0", "REPEAT", "    INPUT Number", "    Total ← Total + Number", "UNTIL Total > 100", "OUTPUT Total"),
      steps: [
        "Total starts at 0. Each time round the loop a number is input and added to Total.",
        "The loop stops as soon as Total is more than 100; then Total is output.",
        "So it keeps adding numbers until their total exceeds 100, and outputs that total.",
      ],
      answer: "It inputs numbers and adds them up until the total is greater than 100, then outputs the total.",
    },
    {
      type: "explain-it",
      id: "flowcharts-pseudocode.teach",
      prompt: "Teach it: explain how a loop is shown in a flowchart, and name the symbols you would use for the password algorithm.",
      modelAnswer:
        "A loop in a flowchart is shown by a decision diamond with a flow line that goes back to an earlier step: while the condition isn't met, the arrow returns to repeat the steps. For the password algorithm: a terminator for Start, a parallelogram to output the prompt and another to input the password, a decision diamond asking whether the password equals \"Secret\" (No goes back to the prompt, Yes continues), a parallelogram to output \"Access granted\", and a terminator for Stop.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "flowcharts-pseudocode.exam-decision",
          question: "How many flow lines leave a decision symbol in a flowchart?",
          options: [
            { text: "Two", correct: true, feedback: "Yes: one for each outcome (Yes/No or True/False)." },
            { text: "One", feedback: "A decision has two outcomes." },
            { text: "Three", feedback: "Only two: Yes and No." },
            { text: "None", feedback: "Decisions always lead somewhere." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "flowcharts-pseudocode.exam-purpose",
          question: "State the purpose of this algorithm. [2]\n" + code("Biggest ← 0", "FOR Index ← 1 TO 20", "    INPUT Height", "    IF Height > Biggest", "      THEN", "        Biggest ← Height", "    ENDIF", "NEXT Index", "OUTPUT Biggest"),
          modelAnswer: "It inputs 20 heights.\nIt finds and outputs the largest (maximum) height.",
        },
        {
          format: "structured",
          kind: "written",
          id: "flowcharts-pseudocode.exam-symbols",
          question: "Name the flowchart symbol used for each of: the start of an algorithm; Total ← Total + Price; OUTPUT Total. [3]",
          modelAnswer: "The start of an algorithm uses a terminator.\nTotal ← Total + Price uses a process (rectangle).\nOUTPUT Total uses an input/output symbol (parallelogram).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Algorithm", meaning: "A step-by-step set of instructions to solve a problem." },
        { term: "Pseudocode", meaning: "A way of writing an algorithm using keywords and structure like a program, but not in any one programming language." },
      ],
      points: [
        "Flowchart symbols: terminator (Start/Stop), process (rectangle), input/output (parallelogram), decision (diamond, two exits), subroutine (rectangle with double sides), flow lines.",
        "Cambridge pseudocode: keywords in capitals; ← for assignment; INPUT, OUTPUT; indented blocks.",
        "Purpose = what the algorithm does overall, in one sentence.",
      ],
      mistakes: ["Don't write conditions in words (\"is bigger than\"): use >, <, >=, <=, =, <>."],
      examTips: ["To find a purpose, trace the algorithm with a few values, then summarise the result."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "flowcharts-pseudocode.p-terminator",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which flowchart symbol is used for Start and Stop?",
      "options": [
        {
          "text": "Terminator (rounded ends)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Process (rectangle)",
          "feedback": "A rectangle is a process."
        },
        {
          "text": "Decision (diamond)",
          "feedback": "A diamond is a decision."
        },
        {
          "text": "Input/output (parallelogram)",
          "feedback": "That's for INPUT and OUTPUT."
        }
      ]
    },
    {
      "id": "flowcharts-pseudocode.p-desc-decision",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a decision and a loop are shown in a flowchart.",
      "modelAnswer": "A decision is shown by a diamond containing a question or condition.\nTwo flow lines leave it, labelled Yes and No (or True and False).\nA loop is shown by a flow line that goes back from a decision to an earlier step.",
      "form": "descriptive"
    },
    {
      "id": "flowcharts-pseudocode.p-g-symbols",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Tick (✓) the flowchart symbol used for each step.",
      "columns": [
        "Terminator",
        "Process",
        "Input/output",
        "Decision"
      ],
      "rows": [
        {
          "label": "Start",
          "answer": [
            0
          ]
        },
        {
          "label": "Total ← Total + Mark",
          "answer": [
            1
          ]
        },
        {
          "label": "INPUT Mark",
          "answer": [
            2
          ]
        },
        {
          "label": "Is Mark > 50?",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Start: terminator. Assignment: process. INPUT: input/output. A question with two outcomes: decision.",
      "form": "table"
    },
  ],
  // practice-bank:end
};
