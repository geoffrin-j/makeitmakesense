import type { Topic } from "../../schema";

export const binaryShifts: Topic = {
  id: "binary-shifts",
  title: "Logical binary shifts",
  summary: "Sliding every bit one place left doubles a number; sliding right halves it. Logical shifts, and the bits that fall off the end.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["In denary, moving every digit one place left (adding a 0 on the right) multiplies by 10: 37 becomes 370."],
      question: {
        kind: "mcq",
        id: "binary-shifts.guess",
        question: "In binary, what does moving every bit one place left do?",
        options: [
          { text: "Multiplies the number by 2", correct: true, feedback: "Yes. Binary is base 2, so each place is worth twice the one to its right." },
          { text: "Multiplies the number by 10", feedback: "That's denary (base 10). In base 2, one place left multiplies by 2." },
          { text: "Adds 1 to the number", feedback: "Every bit moves up to a column worth twice as much, so the value doubles." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Logical shift",
      statement: "A logical shift moves every bit in the register left or right. Bits shifted off the end of the register are lost, and zeros are shifted in at the opposite end. A left shift of 1 place multiplies a positive integer by 2; a right shift of 1 place divides it by 2.",
    },
    {
      type: "visual",
      visual: "binary-shift",
      caption: "Set a number, then shift it left or right. Watch the denary value, and the bits that are lost.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "binary-shifts.two-left",
        question: "00001101 is 13. What is it after a logical left shift of 2 places?",
        options: [
          { text: "00110100, which is 52", correct: true, feedback: "Yes. Two places left multiplies by 2 × 2 = 4: 13 × 4 = 52." },
          { text: "00011010, which is 26", feedback: "That's one place. Two places multiplies by 4." },
          { text: "00000011, which is 3", feedback: "That's a right shift. Left shifts multiply." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Shifting n places multiplies or divides by 2ⁿ: 1 place by 2, 2 places by 4, 3 places by 8.",
        "A right shift divides, but a 1 shifted off the right-hand end is lost, so the answer is rounded down. 00000111 (7) shifted right 1 place is 00000011 (3), not 3.5.",
      ],
    },
    {
      type: "trap",
      messages: ["10100000 is 160. It is shifted left 1 place."],
      question: {
        kind: "mcq",
        id: "binary-shifts.lost-msb",
        question: "What is the result, and why?",
        options: [
          { text: "01000000 (64): the most significant bit is lost, so the answer is not 320", correct: true, feedback: "Yes. 320 doesn't fit in 8 bits; the 1 shifted off the left end is lost, so the result is wrong." },
          { text: "101000000 (320)", feedback: "The register has only 8 bits. The leftmost 1 is lost." },
          { text: "11010000", feedback: "A logical shift puts a 0 in at the empty end, not a 1." },
          { text: "01010000 (80)", feedback: "That's a right shift (division). This is a left shift." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Perform a logical right shift of 3 places on 01101000 (104). Give the result and its denary value, and state the effect.",
      steps: [
        "Move every bit 3 places to the right. The three right-hand bits (000) are lost.",
        "Three 0s are shifted in on the left: 00001101.",
        "00001101 = 8 + 4 + 1 = 13. A right shift of 3 places divides by 2³ = 8: 104 ÷ 8 = 13.",
      ],
      answer: "00001101 = 13: the number has been divided by 8.",
    },
    {
      type: "explain-it",
      id: "binary-shifts.teach",
      prompt: "Teach it: explain what a logical left shift and a logical right shift do to a positive 8-bit binary number, and when the answer becomes wrong.",
      modelAnswer:
        "In a logical shift every bit moves left or right; the bits shifted off the end are lost and zeros are shifted in at the other end. Each place left multiplies the number by 2, and each place right divides it by 2. The answer becomes wrong (or inaccurate) when a 1 is shifted off the end: a left shift loses the most significant bit(s), and a right shift loses the least significant bit(s), so a remainder is lost.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "binary-shifts.exam-right",
          question: "What is 01011000 after a logical right shift of 2 places?",
          options: [
            { text: "00010110", correct: true, feedback: "Yes. 88 ÷ 4 = 22 = 00010110." },
            { text: "01100000", feedback: "That's a left shift of 2 places." },
            { text: "00101100", feedback: "That's only 1 place to the right." },
            { text: "11010110", feedback: "A logical shift puts 0s in at the left." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "binary-shifts.exam-effect",
          question: "The binary number 00010111 is shifted left 3 places. State the result and the effect of the shift on the number. [2]",
          modelAnswer: "The result is 10111000.\nThe number is multiplied by 8 (2³): 23 becomes 184.",
        },
        {
          format: "structured",
          kind: "written",
          id: "binary-shifts.exam-problem",
          question: "Explain the problem that can occur when a logical left shift is performed on an 8-bit register. [2]",
          modelAnswer: "The most significant bit(s) are shifted out of the register and lost.\nIf any of them is a 1, the result is too large to store, so it is incorrect (an overflow).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Logical shift", meaning: "Moving all the bits in a register left or right; bits shifted off the end are lost and zeros are shifted in at the other end." },
      ],
      points: [
        "Left shift of n places multiplies by 2ⁿ (1 place × 2, 2 places × 4, 3 places × 8).",
        "Right shift of n places divides by 2ⁿ, rounding down (remainders are lost).",
        "Left shift loses the most significant bits; right shift loses the least significant bits.",
        "If a 1 is lost, the result is wrong.",
      ],
      mistakes: [
        "Don't fill the empty end with 1s: a logical shift always shifts in 0s.",
        "Don't let the answer grow to 9 bits: the register stays 8 bits.",
      ],
      examTips: [
        "Write the result as 8 bits, then state the effect (\"multiplied by 4\").",
        "Check with denary: original × or ÷ 2ⁿ.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "binary-shifts.p-c-left1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Perform a logical left shift of 1 place on the binary number 00010110. Give the result.",
      "fields": [
        {
          "answers": [
            "00101100"
          ],
          "format": "binary",
          "label": "Result",
          "bits": 8
        }
      ],
      "explanation": "Every bit moves one place left and a 0 is shifted in on the right: 00101100. The value doubles: 22 × 2 = 44.",
      "form": "calculation"
    },
    {
      "id": "binary-shifts.p-short-right2",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The binary number 01100100 is shifted 2 places to the right. State the result and the effect on the denary value.",
      "modelAnswer": "The result is 00011001.\nThe value is divided by 4: 100 becomes 25.",
      "form": "short"
    },
    {
      "id": "binary-shifts.p-c-right3",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Perform a logical right shift of 3 places on 11001000. Give the result as 8-bit binary and in denary.",
      "fields": [
        {
          "answers": [
            "00011001"
          ],
          "format": "binary",
          "label": "Binary",
          "bits": 8
        },
        {
          "answers": [
            "25"
          ],
          "format": "denary",
          "label": "Denary"
        }
      ],
      "explanation": "Three 0s come in on the left and the three right-hand bits are lost: 00011001. 200 ÷ 8 = 25.",
      "form": "calculation"
    },
    {
      "id": "binary-shifts.p-desc-left",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe what happens when a logical left shift of 2 places is performed on a positive 8-bit binary integer.",
      "modelAnswer": "Each bit moves two places to the left.\nThe two most significant bits are lost and two 0s are shifted in on the right.\nThe value is multiplied by 4, unless a 1 is lost, in which case the result is wrong.",
      "form": "descriptive"
    },
    {
      "id": "binary-shifts.p-short-odd",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The binary number 00010111 (23) is shifted 1 place to the right. Explain why the result is not exactly half of 23.",
      "modelAnswer": "The least significant bit (a 1) is shifted out of the register and lost.\nSo the result is 00001011 = 11, not 11.5: the remainder is lost and the answer is rounded down.",
      "form": "short"
    },
    {
      "id": "binary-shifts.p-st-shift",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "A program uses logical shifts to multiply and divide. A register holds 00110101.",
      "parts": [
        {
          "kind": "typed",
          "id": "binary-shifts.p-st-shift-1",
          "question": "Give the denary value of the register.",
          "fields": [
            {
              "answers": [
                "53"
              ],
              "format": "denary",
              "label": "Denary"
            }
          ],
          "explanation": "32 + 16 + 4 + 1 = 53.",
          "marks": 1
        },
        {
          "kind": "typed",
          "id": "binary-shifts.p-st-shift-2",
          "question": "The register is shifted left 2 places. Give the result.",
          "fields": [
            {
              "answers": [
                "11010100"
              ],
              "format": "binary",
              "label": "Result",
              "bits": 8
            }
          ],
          "explanation": "11010100 = 212, which is 53 × 4.",
          "marks": 1
        },
        {
          "kind": "typed",
          "id": "binary-shifts.p-st-shift-3",
          "question": "The original value is instead shifted left 3 places. Give the 8 bits the register holds.",
          "fields": [
            {
              "answers": [
                "10101000"
              ],
              "format": "binary",
              "label": "Result",
              "bits": 8
            }
          ],
          "explanation": "53 × 8 = 424 needs 9 bits; the leftmost 1 is lost, leaving 10101000 = 168.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "binary-shifts.p-st-shift-4",
          "question": "Explain why the result of the 3-place shift is not 8 times the original value.",
          "modelAnswer": "A 1 was shifted out of the most significant end of the register and lost.\nSo the result (168) is not 424: the value is too large to store in 8 bits (overflow).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
