import type { Topic } from "../../schema";

export const hexadecimal: Topic = {
  id: "hexadecimal",
  title: "Hexadecimal",
  summary: "Web colours like #FF8800 and error codes like 0x1F are written in hexadecimal. Base 16, converting to and from binary and denary, and why programmers use it.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A web designer sets a button's colour to #FF8800 (orange). Underneath, the computer stores that colour as 24 bits: 111111111000100000000000."],
      question: {
        kind: "mcq",
        id: "hexadecimal.colour",
        question: "Why does the designer write #FF8800 rather than the 24 bits?",
        options: [
          { text: "It's much shorter and easier for a person to read, write and check", correct: true, feedback: "Yes. Each hex digit stands for 4 bits, so 24 bits become just 6 characters." },
          { text: "The computer stores hex instead of binary", feedback: "The computer still stores binary. Hex is only a shorter way for humans to write it." },
          { text: "Hex uses less memory", feedback: "It doesn't change the memory used: the computer stores the same 24 bits either way." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Hexadecimal** (hex) is base 16. It needs 16 digits: 0 to 9, then A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.",
        "Hex place values are powers of 16: from the right, 1, 16, 256, 4096.",
        "The key fact: one hex digit stands for exactly 4 bits (a **nibble**), because 4 bits hold 16 values, 0000 to 1111.",
      ],
    },
    {
      type: "name-it",
      term: "Binary ↔ hexadecimal",
      statement: "Binary to hex: split the binary into groups of 4 bits from the right, and convert each group to one hex digit. Hex to binary: write each hex digit as 4 bits.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "hexadecimal.nibbles",
        question: "Split 1011 0110 into nibbles: 1011 is 11 and 0110 is 6. What is it in hex?",
        options: [
          { text: "B6", correct: true, feedback: "Yes. 11 is B, and 6 is 6." },
          { text: "116", feedback: "11 must be written as one hex digit, B. Each nibble is exactly one digit." },
          { text: "6B", feedback: "Keep the nibbles in order: the left nibble gives the left digit." },
        ],
      },
    },
    {
      type: "visual",
      visual: "binary-bits",
      caption: "The hex value is shown under each nibble. Make A, F and 9 in one nibble to see how the digits match 4 bits.",
    },
    {
      type: "chat",
      messages: [
        "**Hex to denary:** multiply each digit by its place value and add. 3C = (3 × 16) + (12 × 1) = 48 + 12 = 60.",
        "**Denary to hex:** divide by 16. The whole number of times is the 16s digit; the remainder is the 1s digit. 200 ÷ 16 = 12 remainder 8, so 200 = C8. (Or convert to binary first, then group into nibbles.)",
      ],
    },
    {
      type: "trap",
      messages: ["A student converts the hex number 1A to denary."],
      question: {
        kind: "mcq",
        id: "hexadecimal.1a",
        question: "Which answer is correct?",
        options: [
          { text: "26", correct: true, feedback: "Yes. (1 × 16) + (10 × 1) = 26." },
          { text: "110", feedback: "That writes 1 and then A = 10 side by side. Multiply by place values: 1 × 16 + 10." },
          { text: "11", feedback: "That adds 1 and 10. The 1 is in the 16s column, so it's worth 16." },
          { text: "1A is not a number", feedback: "It is: A is the hex digit for 10." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Where is hex used? **HTML colour codes** (#FF8800), **MAC addresses** (00:1A:2B:3C:4D:5E), **error codes**, **memory dumps** and **assembly code**. IPv6 addresses use hex too.",
        "Why? Hex is shorter than binary and easier for humans to read, so there are fewer mistakes when writing or checking it, and it converts easily to binary.",
      ],
    },
    {
      type: "worked",
      problem: "Convert the hex number 7E to binary and to denary.",
      steps: [
        "7 = 0111 and E (14) = 1110, so 7E = 0111 1110.",
        "Denary: (7 × 16) + (14 × 1) = 112 + 14 = 126.",
        "Check with binary: 64 + 32 + 16 + 8 + 4 + 2 = 126.",
      ],
      answer: "7E = 01111110 in binary = 126 in denary.",
    },
    {
      type: "explain-it",
      id: "hexadecimal.teach",
      prompt: "Teach it: explain why programmers use hexadecimal, give two places it is used, and show how to convert 10101111 to hex.",
      modelAnswer:
        "Hexadecimal is a shorter way of writing binary: each hex digit represents 4 bits, so it is easier for humans to read and write and fewer errors are made. It is used for HTML colour codes and MAC addresses (also error codes and memory dumps). To convert 10101111, split it into nibbles 1010 and 1111; 1010 is 10 = A and 1111 is 15 = F, so it is AF.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "hexadecimal.exam-denary",
          question: "What is the hex number 2F in denary?",
          options: [
            { text: "47", correct: true, feedback: "Yes. (2 × 16) + 15 = 47." },
            { text: "215", feedback: "That writes 2 and 15 side by side. Multiply the 2 by 16." },
            { text: "17", feedback: "That adds 2 and 15. The 2 is worth 2 × 16." },
            { text: "32", feedback: "That's only the 2 × 16. Add F = 15." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "hexadecimal.exam-uses",
          question: "Give two uses of hexadecimal in computer science. [2]",
          modelAnswer: "HTML colour codes (e.g. #FF8800).\nMAC addresses (or error codes, memory dumps, assembly code, IPv6 addresses).",
        },
        {
          format: "structured",
          kind: "written",
          id: "hexadecimal.exam-why",
          question: "Explain why a programmer might prefer to read data in hexadecimal rather than binary. [2]",
          modelAnswer: "Hexadecimal is shorter than binary (one digit represents four bits).\nSo it is easier for a human to read and remember, and fewer mistakes are made.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Hexadecimal", meaning: "A base 16 number system, using the digits 0 to 9 and A to F." },
        { term: "Nibble", meaning: "A group of 4 bits; one hex digit represents one nibble." },
      ],
      points: [
        "A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. Place values: 1, 16, 256, 4096.",
        "Binary → hex: groups of 4 bits from the right, one hex digit each. Hex → binary: 4 bits per digit.",
        "Hex → denary: digit × place value, then add. Denary → hex: divide by 16 (quotient, remainder).",
        "Uses: HTML colour codes, MAC addresses, error codes, memory dumps, assembly code, IPv6.",
        "Hex is easier for humans to read than binary; the computer still stores binary.",
      ],
      mistakes: [
        "Don't say hex saves memory or is what the computer stores.",
        "Don't write a group's value as two digits (11 → B, not 11).",
      ],
      examTips: [
        "For \"why hex\", say it is shorter and easier for humans to read, so fewer errors are made.",
        "Show the nibbles in your working when converting.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "hexadecimal.p-digit-d",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which hexadecimal digit represents the denary number 13?",
      "options": [
        {
          "text": "D",
          "correct": true,
          "feedback": "Yes. A = 10, B = 11, C = 12, D = 13."
        },
        {
          "text": "E",
          "feedback": "E is 14."
        },
        {
          "text": "13",
          "feedback": "Each hex digit is a single character; 13 is D."
        },
        {
          "text": "C",
          "feedback": "C is 12."
        }
      ]
    },
    {
      "id": "hexadecimal.p-short-uses",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two uses of hexadecimal.",
      "modelAnswer": "HTML colour codes.\nMAC addresses (or error codes, memory dumps, assembly code, IPv6 addresses).",
      "form": "short"
    },
    {
      "id": "hexadecimal.p-c-3f",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Convert the hexadecimal number 3F to binary and to denary.",
      "fields": [
        {
          "answers": [
            "00111111"
          ],
          "format": "binary",
          "label": "Binary",
          "bits": 8
        },
        {
          "answers": [
            "63"
          ],
          "format": "denary",
          "label": "Denary"
        }
      ],
      "explanation": "3 = 0011 and F = 1111, so 3F = 00111111. In denary: (3 × 16) + 15 = 63.",
      "form": "calculation"
    },
    {
      "id": "hexadecimal.p-c-d7",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Convert the binary number 11010111 to hexadecimal.",
      "fields": [
        {
          "answers": [
            "D7"
          ],
          "format": "hex",
          "label": "Hexadecimal"
        }
      ],
      "explanation": "Split into nibbles: 1101 = 13 = D and 0111 = 7, so the answer is D7.",
      "form": "calculation"
    },
    {
      "id": "hexadecimal.p-st-register",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A register in a computer contains the binary number 01011010.",
      "parts": [
        {
          "kind": "typed",
          "id": "hexadecimal.p-st-register-1",
          "question": "Convert the binary number to denary.",
          "fields": [
            {
              "answers": [
                "90"
              ],
              "format": "denary",
              "label": "Denary"
            }
          ],
          "explanation": "The 1s are in the 64 + 16 + 8 + 2 columns: 90.",
          "marks": 1
        },
        {
          "kind": "typed",
          "id": "hexadecimal.p-st-register-2",
          "question": "Convert the binary number to hexadecimal.",
          "fields": [
            {
              "answers": [
                "5A"
              ],
              "format": "hex",
              "label": "Hexadecimal"
            }
          ],
          "explanation": "0101 = 5 and 1010 = 10 = A, so 5A.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "hexadecimal.p-st-register-3",
          "question": "Explain why a programmer might write the value in hexadecimal rather than binary.",
          "modelAnswer": "Hexadecimal is shorter than binary (one hex digit represents four bits).\nSo it is easier for humans to read and write, and fewer mistakes are made.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "hexadecimal.p-st-register-4",
          "question": "What is the largest denary number this 8-bit register can hold?",
          "options": [
            {
              "text": "128",
              "feedback": "128 is only the MSB's place value."
            },
            {
              "text": "8",
              "feedback": "8 is the number of bits."
            },
            {
              "text": "255",
              "correct": true,
              "feedback": "Yes. 11111111 = 255."
            },
            {
              "text": "256",
              "feedback": "256 is the number of different values (0 to 255)."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "hexadecimal.p-c-172",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Convert the denary number 172 to hexadecimal.",
      "fields": [
        {
          "answers": [
            "AC"
          ],
          "format": "hex",
          "label": "Hexadecimal"
        }
      ],
      "explanation": "172 ÷ 16 = 10 remainder 12, so the digits are 10 = A and 12 = C: AC. (Or 172 = 10101100: 1010 = A, 1100 = C.)",
      "form": "calculation"
    },
    {
      "id": "hexadecimal.p-desc-why",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain why hexadecimal is used as a beneficial method of data representation.",
      "modelAnswer": "Hexadecimal is a shorter representation of binary: one hex digit represents four bits.\nIt is easier for humans to read, write and remember than long binary numbers.\nSo there are fewer errors, and it converts easily back to binary.",
      "form": "descriptive"
    },
    {
      "id": "hexadecimal.p-mac",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A MAC address is shown as 00:1A:2B:3C:4D:5E. Why is it written in hexadecimal?",
      "options": [
        {
          "text": "Hexadecimal uses less memory than binary",
          "feedback": "The memory used is the same 48 bits."
        },
        {
          "text": "The network card stores it in hexadecimal",
          "feedback": "It is stored in binary; hex is for people."
        },
        {
          "text": "MAC addresses contain letters of the alphabet",
          "feedback": "A–F are hex digits for 10–15, not letters of a word."
        },
        {
          "text": "It is a shorter, more readable way of writing the 48-bit binary address",
          "correct": true,
          "feedback": "Yes. 12 hex digits instead of 48 bits."
        }
      ]
    },
    {
      "id": "hexadecimal.p-def-hex",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "State what is meant by hexadecimal, and how many bits one hexadecimal digit represents.",
      "modelAnswer": "Hexadecimal is a base 16 number system, using the digits 0–9 and A–F.\nOne hexadecimal digit represents 4 bits (a nibble).",
      "form": "definition"
    },
    {
      "id": "hexadecimal.p-c-a3f0",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Convert the hexadecimal number A3F0 to 16-bit binary.",
      "fields": [
        {
          "answers": [
            "1010001111110000"
          ],
          "format": "binary",
          "label": "Binary",
          "bits": 16
        }
      ],
      "explanation": "Write each digit as 4 bits: A = 1010, 3 = 0011, F = 1111, 0 = 0000: 1010 0011 1111 0000.",
      "form": "calculation"
    },
    {
      "id": "hexadecimal.p-g-uses",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) one box in each row to show whether each is usually written in hexadecimal.",
      "columns": [
        "Hexadecimal",
        "Not hexadecimal"
      ],
      "rows": [
        {
          "label": "A MAC address",
          "answer": [
            0
          ]
        },
        {
          "label": "An HTML colour code",
          "answer": [
            0
          ]
        },
        {
          "label": "An IPv4 address such as 192.168.0.1",
          "answer": [
            1
          ]
        },
        {
          "label": "An error code in a memory dump",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "MAC addresses, HTML colour codes and error codes / memory dumps use hex. IPv4 addresses are written in denary (IPv6 uses hex).",
      "form": "table"
    },
    {
      "id": "hexadecimal.p-t-convert",
      "kind": "typed",
      "marks": 3,
      "level": "difficult",
      "question": "Complete the table. Each row shows the same number in denary, 8-bit binary and hexadecimal.",
      "fields": [
        {
          "answers": [
            "C8"
          ],
          "format": "hex",
          "label": "Denary 200 → hex"
        },
        {
          "answers": [
            "60"
          ],
          "format": "denary",
          "label": "Binary 00111100 → denary"
        },
        {
          "answers": [
            "10011011"
          ],
          "format": "binary",
          "label": "Hex 9B → binary",
          "bits": 8
        }
      ],
      "explanation": "200 = 11001000 = C8. 00111100 = 32 + 16 + 8 + 4 = 60. 9B = 1001 1011 = 10011011.",
      "form": "table"
    },
    {
      "id": "hexadecimal.p-st-mac",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A network card has the MAC address 3C:5A:B4:01:9F:E2. Each pair of hex digits is one byte.",
      "parts": [
        {
          "kind": "typed",
          "id": "hexadecimal.p-st-mac-1",
          "question": "Convert the byte 9F to 8-bit binary.",
          "fields": [
            {
              "answers": [
                "10011111"
              ],
              "format": "binary",
              "label": "Binary",
              "bits": 8
            }
          ],
          "explanation": "9 = 1001 and F = 1111: 10011111.",
          "marks": 1
        },
        {
          "kind": "typed",
          "id": "hexadecimal.p-st-mac-2",
          "question": "Convert the byte B4 to denary.",
          "fields": [
            {
              "answers": [
                "180"
              ],
              "format": "denary",
              "label": "Denary"
            }
          ],
          "explanation": "(11 × 16) + 4 = 180.",
          "marks": 1
        },
        {
          "kind": "typed",
          "id": "hexadecimal.p-st-mac-3",
          "question": "How many bits are there in the whole MAC address?",
          "fields": [
            {
              "answers": [
                "48"
              ],
              "format": "denary",
              "label": "Bits"
            }
          ],
          "explanation": "6 bytes × 8 bits = 48 bits (12 hex digits × 4 bits).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "hexadecimal.p-st-mac-4",
          "question": "Give one reason why the MAC address is displayed in hexadecimal rather than binary.",
          "modelAnswer": "It is shorter and easier for a human to read and check (fewer errors) than 48 binary digits.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
