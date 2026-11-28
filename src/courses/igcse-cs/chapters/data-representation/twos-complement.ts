import type { Topic } from "../../schema";

export const twosComplement: Topic = {
  id: "twos-complement",
  title: "Two's complement",
  summary: "A thermometer app must store −12 °C, but binary has no minus sign. Two's complement makes the leftmost bit worth −128.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A weather station stores the temperature in an 8-bit register. Tonight it is −12 °C."],
      question: {
        kind: "mcq",
        id: "twos-complement.minus",
        question: "Binary only has 0 and 1. How could the register show that the number is negative?",
        options: [
          { text: "Give one bit a negative place value", correct: true, feedback: "Yes. In two's complement, the leftmost bit is worth −128 instead of +128." },
          { text: "Store a minus sign in memory", feedback: "Memory can only hold 0s and 1s; there's no separate symbol for minus." },
          { text: "It can't: computers can't store negative numbers", feedback: "They can: two's complement uses one bit's place value to do it." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Two's complement (8-bit)",
      statement: "In 8-bit two's complement the place values are −128, 64, 32, 16, 8, 4, 2, 1. A number starting with 1 is negative; a number starting with 0 is positive. The range is −128 to +127.",
    },
    {
      type: "visual",
      visual: "twos-complement",
      caption: "Tap bits to change the number. The leftmost bit is worth −128: switch it on and the number goes negative.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "twos-complement.read",
        question: "What denary number is the two's complement byte 11110100?",
        options: [
          { text: "−12", correct: true, feedback: "Yes. −128 + 64 + 32 + 16 + 4 = −12." },
          { text: "244", feedback: "That reads it as an unsigned number. In two's complement the first bit is −128." },
          { text: "−116", feedback: "That's −128 + 12: it leaves out the 64, 32 and 16. Add all the 1s' place values." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Converting a negative denary number, say −45, to two's complement. Method 1: find what to add to −128. −128 + 83 = −45, and 83 = 64 + 16 + 2 + 1, so −45 = 11010011.",
        "Method 2: write +45 in binary (00101101), flip (invert) every bit (11010010), then add 1: 11010011. Both give the same answer.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"to make −5, just change the first bit of 00000101 to 1, giving 10000101.\""],
      question: {
        kind: "mcq",
        id: "twos-complement.sign-bit",
        question: "What does 10000101 actually represent in two's complement?",
        options: [
          { text: "−123", correct: true, feedback: "Yes. −128 + 4 + 1 = −123. To get −5 you must flip all the bits of +5 and add 1: 11111011." },
          { text: "−5", feedback: "Changing only the first bit doesn't work in two's complement. −128 + 5 = −123." },
          { text: "133", feedback: "133 is its unsigned value. In two's complement the first bit is −128." },
          { text: "5", feedback: "The first bit is 1, so the number is negative." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Convert −100 to 8-bit two's complement, then check it.",
      steps: [
        "+100 in binary: 64 + 32 + 4 = 01100100.",
        "Flip every bit: 10011011. Add 1: 10011100.",
        "Check: −128 + 16 + 8 + 4 = −100.",
      ],
      answer: "−100 = 10011100 in two's complement.",
    },
    {
      type: "explain-it",
      id: "twos-complement.teach",
      prompt: "Teach it: explain how 8-bit two's complement represents negative numbers, and show how to write −20.",
      modelAnswer:
        "In 8-bit two's complement the most significant bit has a place value of −128, and the other bits are 64, 32, 16, 8, 4, 2, 1 as usual, so a number whose first bit is 1 is negative. The range is −128 to 127. To write −20, write +20 as 00010100, invert every bit to get 11101011, then add 1 to get 11101100. Check: −128 + 64 + 32 + 8 + 4 = −20.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "twos-complement.exam-range",
          question: "What is the range of numbers that can be stored in 8-bit two's complement?",
          options: [
            { text: "−128 to +127", correct: true, feedback: "Yes. 10000000 is −128 and 01111111 is +127." },
            { text: "0 to 255", feedback: "That's unsigned 8-bit binary." },
            { text: "−127 to +127", feedback: "10000000 gives −128, so the range goes one further on the negative side." },
            { text: "−255 to +255", feedback: "8 bits give only 256 different values." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "twos-complement.exam-convert",
          question: "Convert the denary number −73 to 8-bit two's complement. Show your working. [2]",
          modelAnswer: "+73 = 01001001; inverting gives 10110110 (or −128 + 55, with 55 = 00110111).\nAdding 1 gives 10110111.",
        },
        {
          format: "structured",
          kind: "written",
          id: "twos-complement.exam-read",
          question: "Convert the 8-bit two's complement integer 10001010 to denary. [1]",
          modelAnswer: "−128 + 8 + 2 = −118.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Two's complement", meaning: "A way of representing positive and negative binary integers in which the most significant bit has a negative place value (−128 for 8 bits)." },
      ],
      points: [
        "8-bit place values: −128, 64, 32, 16, 8, 4, 2, 1. Range −128 to +127.",
        "First bit 1 → negative; first bit 0 → positive (same as ordinary binary).",
        "Negative denary → two's complement: write the positive number in binary, invert every bit, add 1.",
        "Or: −128 plus what? Write that part in the other 7 bits.",
        "Two's complement → denary: add the place values, using −128 for the first bit.",
      ],
      mistakes: [
        "Don't just set the first bit to make a number negative: invert and add 1.",
        "Don't forget to add 1 after inverting.",
      ],
      examTips: [
        "Always check by converting back with −128 as the first place value.",
        "Write all 8 bits.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "twos-complement.p-range",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What range of integers can be represented in 8-bit two's complement?",
      "options": [
        {
          "text": "−127 to 128",
          "feedback": "The negative side goes to −128 and the positive side to 127."
        },
        {
          "text": "−128 to 127",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "0 to 255",
          "feedback": "That's unsigned binary."
        },
        {
          "text": "−256 to 255",
          "feedback": "8 bits give only 256 different values."
        }
      ]
    },
    {
      "id": "twos-complement.p-short-negative",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain how you can tell whether an 8-bit two's complement integer is positive or negative.",
      "modelAnswer": "Look at the most significant (leftmost) bit, which has a place value of −128.\nIf it is 1 the number is negative; if it is 0 the number is positive.",
      "form": "short"
    },
    {
      "id": "twos-complement.p-c-neg37",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Convert the denary number −37 to 8-bit two's complement.",
      "fields": [
        {
          "answers": [
            "11011011"
          ],
          "format": "binary",
          "label": "Two's complement",
          "bits": 8
        }
      ],
      "explanation": "+37 = 00100101. Invert every bit: 11011010. Add 1: 11011011. Check: −128 + 64 + 16 + 8 + 2 + 1 = −37.",
      "form": "calculation"
    },
    {
      "id": "twos-complement.p-st-thermo",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A weather station stores temperatures as 8-bit two's complement integers.",
      "parts": [
        {
          "kind": "typed",
          "id": "twos-complement.p-st-thermo-1",
          "question": "Write −12 as an 8-bit two's complement integer.",
          "fields": [
            {
              "answers": [
                "11110100"
              ],
              "format": "binary",
              "label": "Two's complement",
              "bits": 8
            }
          ],
          "explanation": "+12 = 00001100; invert: 11110011; add 1: 11110100.",
          "marks": 1
        },
        {
          "kind": "typed",
          "id": "twos-complement.p-st-thermo-2",
          "question": "The register holds 01011011. Convert this to denary.",
          "fields": [
            {
              "answers": [
                "91"
              ],
              "format": "denary",
              "label": "Denary"
            }
          ],
          "explanation": "The first bit is 0, so it is positive: 64 + 16 + 8 + 2 + 1 = 91.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "twos-complement.p-st-thermo-3",
          "question": "Explain why two's complement is used to store the temperatures.",
          "modelAnswer": "The temperatures can be negative (below zero).\nTwo's complement can represent both positive and negative integers in binary.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "twos-complement.p-st-thermo-4",
          "question": "What is the lowest temperature the register can store?",
          "options": [
            {
              "text": "−255",
              "feedback": "8 bits give −128 to 127."
            },
            {
              "text": "0",
              "feedback": "Two's complement goes below zero."
            },
            {
              "text": "−128",
              "correct": true,
              "feedback": "Yes. 10000000 = −128."
            },
            {
              "text": "−127",
              "feedback": "10000000 is −128."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "twos-complement.p-minus128",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is the denary value of the 8-bit two's complement integer 10000000?",
      "options": [
        {
          "text": "−128",
          "correct": true,
          "feedback": "Yes. Only the −128 bit is set."
        },
        {
          "text": "128",
          "feedback": "In two's complement the first bit is worth −128."
        },
        {
          "text": "0",
          "feedback": "Zero is 00000000."
        },
        {
          "text": "−0",
          "feedback": "Two's complement has only one zero, 00000000."
        }
      ]
    },
    {
      "id": "twos-complement.p-def-tc",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by two's complement.",
      "modelAnswer": "A way of representing positive and negative binary integers, in which the most significant bit has a negative place value (−128 for 8 bits).",
      "form": "definition"
    },
    {
      "id": "twos-complement.p-c-b5",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Convert the 8-bit two's complement integer 10110101 to denary.",
      "fields": [
        {
          "answers": [
            "-75"
          ],
          "format": "denary",
          "label": "Denary"
        }
      ],
      "explanation": "−128 + 32 + 16 + 4 + 1 = −75.",
      "form": "calculation"
    },
    {
      "id": "twos-complement.p-g-tc",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) to show whether each statement about 8-bit two's complement is true or false.",
      "columns": [
        "True",
        "False"
      ],
      "rows": [
        {
          "label": "The most significant bit has a place value of −128",
          "answer": [
            0
          ]
        },
        {
          "label": "11111111 represents −1",
          "answer": [
            0
          ]
        },
        {
          "label": "The largest positive value is 128",
          "answer": [
            1
          ]
        },
        {
          "label": "00000000 represents 0",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "The MSB is −128; 11111111 = −128 + 127 = −1; the largest positive value is 01111111 = 127; and 00000000 is 0.",
      "form": "table"
    },
  ],
  // practice-bank:end
};
