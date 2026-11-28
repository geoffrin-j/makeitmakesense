import type { Topic } from "../../schema";

export const binaryAddition: Topic = {
  id: "binary-addition",
  title: "Binary addition and overflow",
  summary: "Add two 8-bit binary numbers column by column with carries, and find out what happens when the answer is too big for the register.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["In an old arcade game, the score is stored in 8 bits. A player on 250 points scores 10 more."],
      question: {
        kind: "mcq",
        id: "binary-addition.arcade",
        question: "What might the score show?",
        options: [
          { text: "Something wrong, such as 4, because 260 doesn't fit in 8 bits", correct: true, feedback: "Yes. 8 bits can only hold up to 255. The extra bit is lost: that's an overflow error." },
          { text: "260", feedback: "260 needs 9 bits. An 8-bit register can't hold it." },
          { text: "255, the nearest value", feedback: "The register doesn't round to its maximum: the 9th bit is simply lost, leaving 4." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Binary addition works like denary addition, column by column from the right, carrying when a column is full.",
        "The rules: 0 + 0 = 0. 0 + 1 = 1. 1 + 1 = 10 (write 0, carry 1). 1 + 1 + 1 = 11 (write 1, carry 1).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "binary-addition.small",
        question: "What is 0110 + 0011?",
        options: [
          { text: "1001", correct: true, feedback: "Yes. 6 + 3 = 9 = 1001. Right column 0 + 1 = 1; then 1 + 1 = 10 (write 0, carry 1); then 1 + 0 + carry 1 = 10 (write 0, carry 1); then 0 + 0 + 1 = 1." },
          { text: "0111", feedback: "That forgets the carries. 6 + 3 = 9, which is 1001." },
          { text: "1121", feedback: "Binary has no digit 2: 1 + 1 is written 0, carry 1." },
        ],
      },
    },
    {
      type: "visual",
      visual: "binary-adder",
      caption: "Change the two numbers. Watch the carries move left, and what happens when the answer passes 255.",
    },
    {
      type: "name-it",
      term: "Overflow",
      statement: "An overflow error occurs when the result of a calculation is too large to be stored in the register (for 8 bits, greater than 255). The extra (9th) bit is lost, so the stored result is wrong.",
    },
    {
      type: "chat",
      messages: [
        "Every register has a predefined limit: an 8-bit register can store 0 to 255, a 16-bit register 0 to 65 535. An overflow occurs whenever a result outside that limit should be returned.",
        "You can spot overflow in an 8-bit addition: there is a carry out of the leftmost (128) column.",
      ],
    },
    {
      type: "trap",
      messages: ["A student adds 10010110 and 01101011 in an 8-bit register and writes the answer 100000001."],
      question: {
        kind: "mcq",
        id: "binary-addition.ninth",
        question: "What is wrong?",
        options: [
          { text: "The answer has 9 bits, so it can't fit: an overflow error has occurred", correct: true, feedback: "Yes. 150 + 107 = 257, which is more than 255. The register keeps only 00000001." },
          { text: "Nothing: binary answers can have any number of bits", feedback: "The register has only 8 bits. A 9th bit can't be stored: that's overflow." },
          { text: "The student should have rounded to 11111111", feedback: "Registers don't round. The 9th bit is lost and an overflow error occurs." },
          { text: "Binary numbers can't be added", feedback: "They can. Here the answer is just too big for 8 bits." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Add 00111011 and 01001110. Give the answer as an 8-bit binary number, and say whether there is an overflow.",
      steps: [
        "Write one number above the other and add from the right, column by column, writing the carries above the next column.",
        "Columns from the right: 1+0 = 1; 1+1 = 10 (0 carry 1); 0+1+1 = 10 (0 carry 1); 1+1+1 = 11 (1 carry 1); 1+0+1 = 10 (0 carry 1); 1+0+1 = 10 (0 carry 1); 0+1+1 = 10 (0 carry 1); 0+0+1 = 1.",
        "Result: 10001001. No carry out of the 128 column, so no overflow. Check: 59 + 78 = 137 = 10001001.",
      ],
      answer: "10001001 (137), with no overflow.",
    },
    {
      type: "explain-it",
      id: "binary-addition.teach",
      prompt: "Teach it: explain what an overflow error is and why it happens when two 8-bit numbers are added.",
      modelAnswer:
        "An 8-bit register can only store values from 0 to 255. If two 8-bit numbers add up to more than 255, the result needs a 9th bit, but there is no space for it in the register. The 9th bit is lost, so the stored value is wrong: this is an overflow error.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "binary-addition.exam-which",
          question: "Which 8-bit addition causes an overflow?",
          options: [
            { text: "11000000 + 01000001", correct: true, feedback: "Yes. 192 + 65 = 257, more than 255." },
            { text: "01111111 + 01111111", feedback: "127 + 127 = 254, which fits in 8 bits." },
            { text: "10000000 + 01111111", feedback: "128 + 127 = 255: the largest 8-bit value, so it fits." },
            { text: "00001111 + 11110000", feedback: "15 + 240 = 255, which fits." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "binary-addition.exam-add",
          question: "Add the binary numbers 01010101 and 00110011. Give your answer in 8-bit binary. [2]",
          modelAnswer: "Adding column by column with carries gives 10001000.\nCheck: 85 + 51 = 136 = 10001000.",
        },
        {
          format: "structured",
          kind: "written",
          id: "binary-addition.exam-overflow",
          question: "Explain why an overflow error can occur when two 8-bit binary integers are added. [2]",
          modelAnswer: "The result may be greater than 255 (the largest value that can be stored in 8 bits).\nThe result would need a 9th bit, which cannot be stored in the 8-bit register, so it is lost.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Overflow error", meaning: "When the result of a calculation is too large to be stored in the register (more than 255 for 8 bits)." },
      ],
      points: [
        "0 + 0 = 0; 0 + 1 = 1; 1 + 1 = 0 carry 1; 1 + 1 + 1 = 1 carry 1.",
        "Add from the right, writing each carry above the next column.",
        "Overflow in 8-bit addition: a carry out of the leftmost (128) column, a result above 255.",
        "The extra bit is lost, so the stored result is wrong.",
      ],
      mistakes: [
        "Don't write a 9-bit answer for an 8-bit register without saying it's an overflow.",
        "Don't forget the carries: they are the most common lost mark.",
      ],
      examTips: [
        "Show the carry row: it can earn a working mark.",
        "Check by converting both numbers and the answer to denary.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "binary-addition.p-st-add",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A games console stores scores in 8-bit registers. Two scores are added: 00101100 and 01010001.",
      "parts": [
        {
          "kind": "typed",
          "id": "binary-addition.p-st-add-1",
          "question": "Add the two binary numbers. Give your answer in 8-bit binary.",
          "fields": [
            {
              "answers": [
                "01111101"
              ],
              "format": "binary",
              "label": "Sum",
              "bits": 8
            }
          ],
          "explanation": "44 + 81 = 125 = 01111101. Add from the right, carrying 1 whenever a column adds to 2 or 3.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "binary-addition.p-st-add-2",
          "question": "Does this addition cause an overflow?",
          "options": [
            {
              "text": "Yes, because the result has more 1s",
              "feedback": "The number of 1s doesn't matter; the value fits."
            },
            {
              "text": "No, because the result is less than 256",
              "correct": true,
              "feedback": "Yes. 125 fits in 8 bits."
            },
            {
              "text": "It depends on the console",
              "feedback": "125 fits in any 8-bit register."
            },
            {
              "text": "Yes, because there are carries",
              "feedback": "Carries inside the number are normal; overflow is a carry out of the 128 column."
            }
          ]
        },
        {
          "kind": "written",
          "id": "binary-addition.p-st-add-3",
          "question": "Explain what is meant by an overflow error.",
          "modelAnswer": "An overflow error occurs when a value is too large to be stored in the register.\nFor 8 bits this is a value greater than 255; the extra bit is lost, so the result is wrong.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "binary-addition.p-which-overflow",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which addition of two 8-bit binary numbers causes an overflow?",
      "options": [
        {
          "text": "10000001 + 10000000",
          "correct": true,
          "feedback": "Yes. 129 + 128 = 257, which needs 9 bits."
        },
        {
          "text": "11110000 + 00001111",
          "feedback": "240 + 15 = 255, the largest 8-bit value."
        },
        {
          "text": "01010101 + 00101010",
          "feedback": "85 + 42 = 127, which fits."
        },
        {
          "text": "01111111 + 00000001",
          "feedback": "127 + 1 = 128, which fits in 8 bits."
        }
      ]
    },
    {
      "id": "binary-addition.p-def-overflow",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by an overflow error.",
      "modelAnswer": "An overflow error occurs when a value is too large to be stored in the register (more than 255 in 8 bits).",
      "form": "definition"
    },
    {
      "id": "binary-addition.p-c-add",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add the binary numbers 01101101 and 00110110. Give your answer in 8-bit binary.",
      "fields": [
        {
          "answers": [
            "10100011"
          ],
          "format": "binary",
          "label": "Sum",
          "bits": 8
        }
      ],
      "explanation": "109 + 54 = 163 = 10100011. There is no carry out of the 128 column, so no overflow.",
      "form": "calculation"
    },
    {
      "id": "binary-addition.p-c-overflow",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Add 11001010 and 01100111 in an 8-bit register. Give the 8 bits the register holds, and state whether an overflow has occurred (yes or no).",
      "fields": [
        {
          "answers": [
            "00110001"
          ],
          "format": "binary",
          "label": "Register",
          "bits": 8
        },
        {
          "answers": [
            "yes",
            "y"
          ],
          "format": "text",
          "label": "Overflow?"
        }
      ],
      "explanation": "202 + 103 = 305, which is more than 255. The 9th bit is lost, so the register holds 00110001 (= 49) and an overflow has occurred.",
      "form": "calculation"
    },
    {
      "id": "binary-addition.p-desc-overflow",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how adding two 8-bit binary integers can produce an incorrect result.",
      "modelAnswer": "An 8-bit register can only store values from 0 to 255.\nIf the sum is greater than 255, a carry is produced out of the most significant bit, needing a 9th bit.\nThe 9th bit cannot be stored and is lost (an overflow error), so the value left in the register is wrong.",
      "form": "descriptive"
    },
  ],
  // practice-bank:end
};
