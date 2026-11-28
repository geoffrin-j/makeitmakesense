import type { Topic } from "../../schema";

export const binaryDenary: Topic = {
  id: "binary-denary",
  title: "Binary and denary",
  summary: "Every photo, song and message on your phone is stored as 1s and 0s. Why computers use binary, and how to convert between binary and denary.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A light switch has two states: on or off. A computer's processor contains billions of tiny switches called transistors."],
      question: {
        kind: "mcq",
        id: "binary-denary.switch",
        question: "So how many different digits does a computer need to store data?",
        options: [
          { text: "Two: one for off (0) and one for on (1)", correct: true, feedback: "Yes. Each switch is either off or on, so computers store everything using just two digits: 0 and 1." },
          { text: "Ten, like our number system", feedback: "A switch has only two states, so the computer only needs two digits, 0 and 1." },
          { text: "Twenty-six, one for each letter", feedback: "Letters are stored as numbers, and those numbers are stored with just 0 and 1." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A number system that uses two digits is called **binary** (base 2). Each 0 or 1 is a **bit**, short for binary digit.",
        "Computers contain logic gates and registers built from switches, so all data (numbers, text, images, sound, instructions) must be converted to binary before the computer can process it.",
        "We normally count in **denary** (base 10), with ten digits, 0 to 9. In denary each column is worth 10 times the one to its right: 1, 10, 100, 1000.",
      ],
    },
    {
      type: "name-it",
      term: "Binary place values",
      statement: "In binary each column is worth twice the one to its right. For 8 bits, from left to right: 128, 64, 32, 16, 8, 4, 2, 1. The left-hand bit is the most significant bit (MSB); the right-hand bit is the least significant bit (LSB).",
    },
    {
      type: "visual",
      visual: "binary-bits",
      caption: "Tap a bit to switch it between 0 and 1. Watch the denary value: add up the place values that have a 1.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "binary-denary.read",
        question: "What is the binary number 00010101 in denary?",
        options: [
          { text: "21", correct: true, feedback: "Yes. The 1s are in the 16, 4 and 1 columns: 16 + 4 + 1 = 21." },
          { text: "10101", feedback: "That's just reading the digits as if it were denary. Add the place values with a 1: 16 + 4 + 1." },
          { text: "3", feedback: "That counts the 1s. Each 1 is worth its column's place value." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "To convert **denary to binary**, work from the left. Write the place values 128 to 1. For each one, ask: does it fit into what's left? If yes, write 1 and subtract it; if no, write 0.",
        "For example, 77: 128 doesn't fit (0). 64 fits (1), leaving 13. 32 (0), 16 (0), 8 fits (1), leaving 5. 4 fits (1), leaving 1. 2 (0), 1 fits (1). So 77 = 01001101.",
      ],
    },
    {
      type: "trap",
      messages: ["An 8-bit register is all 1s: 11111111."],
      question: {
        kind: "mcq",
        id: "binary-denary.max",
        question: "What is the largest denary number it can hold?",
        options: [
          { text: "255", correct: true, feedback: "Yes. 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255. With 0 as well, 8 bits can hold 256 different values." },
          { text: "256", feedback: "That's how many different values 8 bits can hold (0 to 255). The largest value is 255." },
          { text: "128", feedback: "128 is only the MSB's place value. Add all eight place values." },
          { text: "11 111 111", feedback: "Binary digits are not denary digits. Add the place values: 255." },
        ],
      },
      after: ["The syllabus uses up to 16 bits. The place values carry on doubling: 256, 512, 1024 … up to 32 768 for the 16th bit."],
    },
    {
      type: "worked",
      problem: "Convert the denary number 200 to 8-bit binary, then check your answer by converting it back.",
      steps: [
        "128 fits into 200: write 1, leaving 72. 64 fits into 72: write 1, leaving 8.",
        "32: 0. 16: 0. 8 fits: write 1, leaving 0. 4, 2 and 1: 0, 0, 0.",
        "So 200 = 11001000. Check: 128 + 64 + 8 = 200.",
      ],
      answer: "200 in binary is 11001000.",
    },
    {
      type: "explain-it",
      id: "binary-denary.teach",
      prompt: "Teach it: explain to a friend why computers use binary, and how to convert the binary number 10010110 to denary.",
      modelAnswer:
        "Computers are made of switches (transistors) that have only two states, off and on, so they store and process all data as binary, using 0 and 1. To convert 10010110 to denary, write the place values 128, 64, 32, 16, 8, 4, 2, 1 above the bits and add the place values that have a 1: 128 + 16 + 4 + 2 = 150.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "binary-denary.exam-convert",
          question: "Which binary number is the denary number 99?",
          options: [
            { text: "01100011", correct: true, feedback: "Yes. 64 + 32 + 2 + 1 = 99." },
            { text: "01100110", feedback: "That's 64 + 32 + 4 + 2 = 102." },
            { text: "10011001", feedback: "That's the digits 9 9 written in binary style; it equals 153." },
            { text: "01010011", feedback: "That's 64 + 16 + 2 + 1 = 83." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "binary-denary.exam-why",
          question: "Explain why computers use binary to represent data. [2]",
          modelAnswer: "Computers are made of switches / logic gates (transistors) that have only two states, on and off.\nSo all data must be converted to binary (1 and 0) to be stored and processed.",
        },
        {
          format: "structured",
          kind: "written",
          id: "binary-denary.exam-16bit",
          question: "Convert the 16-bit binary number 0000 0001 0000 0011 to denary. Show your working. [2]",
          modelAnswer: "The 1s are in the 256, 2 and 1 columns.\n256 + 2 + 1 = 259.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Bit", meaning: "A binary digit: 0 or 1." },
        { term: "Binary", meaning: "A base 2 number system, using the digits 0 and 1." },
        { term: "Denary", meaning: "A base 10 number system, using the digits 0 to 9." },
      ],
      points: [
        "All data must be converted to binary to be processed, because computers are made of switches with two states (on/off).",
        "8-bit place values: 128, 64, 32, 16, 8, 4, 2, 1. 16-bit: up to 32 768.",
        "Binary → denary: add the place values that have a 1.",
        "Denary → binary: from the left, write 1 if the place value fits into what's left (and subtract it), else 0.",
        "8 bits hold 0 to 255 (256 values).",
      ],
      mistakes: [
        "Don't drop leading zeros when a question asks for 8 bits: 77 is 01001101.",
        "Don't count the 1s: add their place values.",
      ],
      examTips: [
        "Write the place values above the bits; it earns working marks and stops slips.",
        "Check every conversion by converting back.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "binary-denary.p-why-binary",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why must data be converted to binary before a computer can process it?",
      "options": [
        {
          "text": "Binary is easier for people to read",
          "feedback": "Binary is hard for people to read; that's why we use hex."
        },
        {
          "text": "The computer's circuits are made of switches with only two states, on and off",
          "correct": true,
          "feedback": "Yes. Logic gates and registers work with two states, 1 and 0."
        },
        {
          "text": "Binary numbers are always smaller",
          "feedback": "The reason is the hardware: switches with two states."
        },
        {
          "text": "Binary takes up less storage space than denary",
          "feedback": "That isn't the reason; the hardware can only represent two states."
        }
      ]
    },
    {
      "id": "binary-denary.p-def-bit",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a bit.",
      "modelAnswer": "A bit is a binary digit: a single 0 or 1.",
      "form": "definition"
    },
    {
      "id": "binary-denary.p-c-45",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Convert the denary number 45 to 8-bit binary.",
      "fields": [
        {
          "answers": [
            "00101101"
          ],
          "format": "binary",
          "label": "Binary",
          "bits": 8
        }
      ],
      "explanation": "45 = 32 + 8 + 4 + 1, so the binary is 00101101. Write all 8 bits, including the leading zeros.",
      "form": "calculation"
    },
    {
      "id": "binary-denary.p-c-178",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Convert the binary number 10110010 to denary.",
      "fields": [
        {
          "answers": [
            "178"
          ],
          "format": "denary",
          "label": "Denary"
        }
      ],
      "explanation": "The 1s are in the 128 + 32 + 16 + 2 columns: total 178.",
      "form": "calculation"
    },
    {
      "id": "binary-denary.p-t-table",
      "kind": "typed",
      "marks": 3,
      "level": "easy",
      "question": "Complete the table by writing each denary number as 8-bit binary.",
      "fields": [
        {
          "answers": [
            "00001001"
          ],
          "format": "binary",
          "label": "9",
          "bits": 8
        },
        {
          "answers": [
            "01000000"
          ],
          "format": "binary",
          "label": "64",
          "bits": 8
        },
        {
          "answers": [
            "10000010"
          ],
          "format": "binary",
          "label": "130",
          "bits": 8
        }
      ],
      "explanation": "9 = 8 + 1 = 00001001. 64 = 01000000. 130 = 128 + 2 = 10000010.",
      "form": "table"
    },
    {
      "id": "binary-denary.p-c-1000",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Convert the denary number 1000 to 16-bit binary.",
      "fields": [
        {
          "answers": [
            "0000001111101000"
          ],
          "format": "binary",
          "label": "Binary",
          "bits": 16
        }
      ],
      "explanation": "1000 = 512 + 256 + 128 + 64 + 32 + 8, so the 16-bit binary is 0000001111101000.",
      "form": "calculation"
    },
  ],
  // practice-bank:end
};
