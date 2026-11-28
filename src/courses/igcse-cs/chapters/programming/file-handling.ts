import type { Topic } from "../../schema";
import { code } from "../code";

export const fileHandling: Topic = {
  id: "file-handling",
  title: "File handling",
  summary: "Close a game and your high score is gone, unless it was saved. Why programs store data in files, and how to open, read, write and close them.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A quiz program keeps the high score in a variable. The next day, the high score is back to 0."],
      question: {
        kind: "mcq",
        id: "file-handling.why",
        question: "Why?",
        options: [
          { text: "Variables are in RAM and are lost when the program closes; the score must be saved in a file", correct: true, feedback: "Yes. Files keep data between runs of a program." },
          { text: "The computer reset the score on purpose", feedback: "Variables simply don't survive the program ending." },
          { text: "High scores can't be stored", feedback: "They can: in a file." },
        ],
      },
    },
    {
      type: "name-it",
      term: "File",
      statement: "Storing data in a file means it is kept permanently (on secondary storage) after the program closes, so it can be used the next time the program runs, or by another program.",
    },
    {
      type: "chat",
      messages: [
        "Open a file before using it, stating the mode: READ to read data from it, WRITE to write data to it. WRITE creates a new file, so any data already in it is lost. Close the file when you've finished.",
        code("OPENFILE \"Scores.txt\" FOR WRITE", "WRITEFILE \"Scores.txt\", HighScore", "CLOSEFILE \"Scores.txt\""),
        code("OPENFILE \"Scores.txt\" FOR READ", "READFILE \"Scores.txt\", HighScore", "CLOSEFILE \"Scores.txt\"", "OUTPUT \"High score: \", HighScore"),
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "file-handling.mode",
        question: "A file holds yesterday's scores. A program opens it FOR WRITE and writes today's score. What is in the file afterwards?",
        options: [
          { text: "Only today's score: opening for WRITE replaces the old contents", correct: true, feedback: "Yes. In this syllabus, WRITE mode creates a new file." },
          { text: "Yesterday's scores followed by today's", feedback: "WRITE doesn't add to the end; it starts again." },
          { text: "Nothing", feedback: "Today's score was written." },
          { text: "An error: files can't be overwritten", feedback: "They can, which is why care is needed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "READFILE and WRITEFILE work with single items of data or a whole line of text. To copy a line from one file to another:\n" + code("DECLARE LineOfText : STRING", "OPENFILE \"FileA.txt\" FOR READ", "OPENFILE \"FileB.txt\" FOR WRITE", "READFILE \"FileA.txt\", LineOfText", "WRITEFILE \"FileB.txt\", LineOfText", "CLOSEFILE \"FileA.txt\"", "CLOSEFILE \"FileB.txt\""),
      ],
    },
    {
      type: "trap",
      messages: ["A student opens a file FOR READ and then uses WRITEFILE on it."],
      question: {
        kind: "mcq",
        id: "file-handling.wrong-mode",
        question: "What's wrong?",
        options: [
          { text: "A file opened for READ can only be read; it must be opened FOR WRITE to write to it", correct: true, feedback: "Yes. A file is open in one mode at a time." },
          { text: "Nothing: READ allows writing too", feedback: "Each mode allows only its own operation." },
          { text: "WRITEFILE needs no file name", feedback: "It needs the file name and the data." },
          { text: "Files must be closed before writing", feedback: "They must be open (in WRITE mode) to write." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "file-handling.teach",
      prompt: "Teach it: explain why a program would store data in a file, and describe the steps to save a player's name to a file.",
      modelAnswer:
        "Data in variables is held in memory and is lost when the program ends, so data that must be kept, such as a player's name or high score, is stored in a file on secondary storage. It can then be read back the next time the program runs or used by another program. To save the name: open the file for WRITE (OPENFILE \"Players.txt\" FOR WRITE), write the name with WRITEFILE \"Players.txt\", PlayerName, then close the file with CLOSEFILE \"Players.txt\".",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "file-handling.exam-close",
          question: "Which statement should be used when a program has finished using a file?",
          options: [
            { text: "CLOSEFILE", correct: true, feedback: "Yes." },
            { text: "ENDFILE", feedback: "That isn't a pseudocode keyword." },
            { text: "OPENFILE … FOR READ", feedback: "That opens a file." },
            { text: "READFILE", feedback: "That reads data." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "file-handling.exam-write",
          question: "Write pseudocode to read a single line of text from the file \"Message.txt\" and output it. [3]",
          code: true,
          modelAnswer: "Opens \"Message.txt\" FOR READ.\nReads the line into a variable with READFILE and outputs it.\nCloses the file with CLOSEFILE.\n```\nOPENFILE \"Message.txt\" FOR READ\nREADFILE \"Message.txt\", LineOfText\nOUTPUT LineOfText\nCLOSEFILE \"Message.txt\"\n```",
        },
        {
          format: "structured",
          kind: "written",
          id: "file-handling.exam-purpose",
          question: "Explain the purpose of storing data in a file. [2]",
          modelAnswer: "Data in a file is stored permanently and is not lost when the program closes.\nIt can be used again the next time the program runs (or by another program).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "File (data storage)", meaning: "Data stored permanently on secondary storage, so it is kept after the program closes." }],
      points: [
        "OPENFILE \"name\" FOR READ / FOR WRITE (WRITE replaces any existing data).",
        "READFILE \"name\", Variable; WRITEFILE \"name\", Variable; CLOSEFILE \"name\".",
        "Read and write single items of data or a line of text.",
      ],
      mistakes: ["Don't write to a file opened for READ, or read from one opened for WRITE."],
      examTips: ["Always open the file first and close it at the end: both earn marks."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "file-handling.p-short-file",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why a program stores data in a file.",
      "modelAnswer": "Data in a file is kept permanently after the program closes (variables are lost).\nThe data can be used the next time the program runs or by another program.",
      "form": "short"
    },
    {
      "id": "file-handling.p-st-score",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A game saves the player's high score in the file \\\"High.txt\\\".",
      "parts": [
        {
          "kind": "mcq",
          "id": "file-handling.p-st-score-1",
          "question": "Which statement opens the file so the high score can be read?",
          "options": [
            {
              "text": "OPENFILE \"High.txt\" FOR WRITE",
              "feedback": "WRITE is for saving (and empties the file)."
            },
            {
              "text": "OPENFILE \"High.txt\" FOR READ",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "CLOSEFILE \"High.txt\"",
              "feedback": "That closes it."
            },
            {
              "text": "READFILE \"High.txt\"",
              "feedback": "The file must be opened first."
            }
          ]
        },
        {
          "kind": "written",
          "id": "file-handling.p-st-score-2",
          "question": "Write pseudocode to save the value of the variable HighScore to the file.",
          "modelAnswer": "OPENFILE \"High.txt\" FOR WRITE.\nWRITEFILE \"High.txt\", HighScore.\nCLOSEFILE \"High.txt\".",
          "marks": 3,
          "code": true
        },
        {
          "kind": "written",
          "id": "file-handling.p-st-score-3",
          "question": "State why the file is closed after use.",
          "modelAnswer": "To make sure the data is saved and the file is released for other uses.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "file-handling.p-c-copy",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write pseudocode to input a message from the user, write it to the file \\\"Note.txt\\\", then read it back from the file and output it.",
      "modelAnswer": "Inputs the message.\nOpens \"Note.txt\" FOR WRITE, writes the message and closes the file.\nOpens \"Note.txt\" FOR READ and reads the message into a variable.\nOutputs it and closes the file.\n```\nINPUT Message\nOPENFILE \"Note.txt\" FOR WRITE\nWRITEFILE \"Note.txt\", Message\nCLOSEFILE \"Note.txt\"\nOPENFILE \"Note.txt\" FOR READ\nREADFILE \"Note.txt\", Message\nCLOSEFILE \"Note.txt\"\nOUTPUT Message\n```",
      "form": "code",
      "code": true
    },
    {
      "id": "file-handling.p-write-mode",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A file holds 100 lines. A program opens it FOR WRITE, writes one line and closes it. How many lines does it now hold?",
      "options": [
        {
          "text": "101",
          "feedback": "WRITE doesn't add to the end."
        },
        {
          "text": "100",
          "feedback": "The old data is replaced."
        },
        {
          "text": "1",
          "correct": true,
          "feedback": "Yes. WRITE mode creates a new file, so the old data is lost."
        },
        {
          "text": "0",
          "feedback": "One line was written."
        }
      ]
    },
    {
      "id": "file-handling.p-desc-file",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe the steps a program must take to read a line of text from a file and then save a changed version to a different file.",
      "modelAnswer": "Open the first file FOR READ and read the line into a variable with READFILE, then close it.\nChange the text in the variable as needed.\nOpen the second file FOR WRITE, write the variable with WRITEFILE, then close it.",
      "form": "descriptive"
    },
    {
      "id": "file-handling.p-c-names-file",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write pseudocode to input 5 names into an array, then write each name to the file \\\"Class.txt\\\", one item at a time.",
      "modelAnswer": "Declares or uses an array of 5 strings.\nInputs 5 names into the array with a loop.\nOpens \"Class.txt\" FOR WRITE before writing.\nUses a loop with WRITEFILE \"Class.txt\", Names[Index].\nCloses the file after the loop.\n```\nDECLARE Names : ARRAY[1:5] OF STRING\nFOR Index ← 1 TO 5\n    INPUT Names[Index]\nNEXT Index\nOPENFILE \"Class.txt\" FOR WRITE\nFOR Index ← 1 TO 5\n    WRITEFILE \"Class.txt\", Names[Index]\nNEXT Index\nCLOSEFILE \"Class.txt\"\n```",
      "form": "code",
      "code": true
    },
  ],
  // practice-bank:end
};
