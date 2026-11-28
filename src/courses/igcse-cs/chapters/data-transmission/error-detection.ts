import type { Topic } from "../../schema";

export const errorDetection: Topic = {
  id: "error-detection",
  title: "Error detection: parity, checksum and echo check",
  summary: "Interference can flip a bit while data travels. How the receiver can tell: parity checks (odd, even, parity blocks), checksums and echo checks.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A byte, 01000001 (the letter A), is sent along a cable near a noisy motor. It arrives as 01000011 (the letter C)."],
      question: {
        kind: "mcq",
        id: "error-detection.flip",
        question: "What has happened?",
        options: [
          { text: "Interference changed one bit during transmission", correct: true, feedback: "Yes. Errors can occur as data loss, data gain or data change. The receiver needs a way to detect them." },
          { text: "The sender typed the wrong letter", feedback: "The byte left as A; it changed on the way." },
          { text: "The data was compressed", feedback: "Compression doesn't swap one letter for another; interference flipped a bit." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Errors can happen during transmission because of **interference** (electrical noise). Bits can be lost, gained or changed. So after transmission the data is checked.",
        "**Parity check:** sender and receiver agree on even or odd parity. One bit of each byte is a **parity bit**, set so that the number of 1s in the byte is even (even parity) or odd (odd parity).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "error-detection.parity-bit",
        question: "Using even parity, the 7 data bits are 1011001 (four 1s). What is the parity bit?",
        options: [
          { text: "0", correct: true, feedback: "Yes. There are already four 1s (even), so the parity bit is 0." },
          { text: "1", feedback: "That would make five 1s, which is odd. Even parity needs an even total." },
          { text: "4", feedback: "A parity bit is a single bit, 0 or 1." },
        ],
      },
    },
    {
      type: "visual",
      visual: "parity-check",
      caption: "Choose even or odd parity, then flip a bit to simulate interference. Try flipping two bits.",
    },
    {
      type: "chat",
      messages: [
        "The receiver counts the 1s. If the count doesn't match the agreed parity, there is an error. But if **two** bits change, the count can still look right, so the error is missed.",
        "A **parity block** (parity byte) helps: data is sent as a block of bytes, with a parity bit for each byte (row) and a parity byte for each column. The row and column that both fail show exactly which bit is wrong, so it can be corrected.",
      ],
    },
    {
      type: "name-it",
      term: "Checksum and echo check",
      statement: "Checksum: the sender calculates a value from the data using an agreed algorithm and sends it with the data; the receiver recalculates it, and if the two values differ, there is an error. Echo check: the receiver sends the data back to the sender, who compares it with the original; if they differ, there is an error.",
    },
    {
      type: "trap",
      messages: ["In an echo check, the data sent back to the sender doesn't match the original."],
      question: {
        kind: "mcq",
        id: "error-detection.echo",
        question: "Where did the error happen?",
        options: [
          { text: "We can't tell: it could have happened on the way there or on the way back", correct: true, feedback: "Yes. That's a drawback of an echo check. The data is simply resent." },
          { text: "On the way to the receiver", feedback: "It might have been on the return journey; an echo check can't tell which." },
          { text: "On the way back to the sender", feedback: "It might have been on the first journey; an echo check can't tell which." },
          { text: "There is no error, because the receiver got the data", feedback: "A mismatch means an error happened somewhere." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Odd parity is used. These bytes arrive (first bit is the parity bit): 11010110 and 00110100. Which one has an error?",
      steps: [
        "11010110: count the 1s: 1+1+0+1+0+1+1+0 = 5, which is odd. Correct for odd parity.",
        "00110100: count the 1s: 3, which is odd. Correct for odd parity too.",
        "Neither fails the check. (If two bits had flipped in one byte, parity would not notice.)",
      ],
      answer: "Both pass the odd parity check.",
    },
    {
      type: "explain-it",
      id: "error-detection.teach",
      prompt: "Teach it: explain how a parity check detects an error, and one weakness of a parity check.",
      modelAnswer:
        "The sender and receiver agree to use odd or even parity. The sender sets the parity bit so that the number of 1s in each byte is odd (or even). The receiver counts the 1s in each byte it receives; if the count no longer matches the agreed parity, an error has occurred. A weakness is that if two bits are changed (an even number of bits), the count still matches, so the error is not detected; it also cannot show which bit is wrong.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "error-detection.exam-even",
          question: "Even parity is used. Which byte has been received with an error?",
          options: [
            { text: "01101011", correct: true, feedback: "Yes. It has five 1s, an odd number." },
            { text: "01101010", feedback: "Four 1s: even, so it passes." },
            { text: "11000011", feedback: "Four 1s: even, so it passes." },
            { text: "00000000", feedback: "Zero 1s is an even number, so it passes." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "error-detection.exam-checksum",
          question: "Describe how a checksum is used to detect errors in data after transmission. [3]",
          modelAnswer: "The sender calculates a checksum value from the data using an agreed algorithm, and sends it with the data.\nThe receiver uses the same algorithm to recalculate the checksum from the data received.\nIf the two checksums are different, an error has occurred (and the data is resent).",
        },
        {
          format: "structured",
          kind: "written",
          id: "error-detection.exam-why",
          question: "Give two ways in which data can be affected by errors during transmission. [2]",
          modelAnswer: "Data can be lost or gained (bits missing or extra bits added).\nData can be changed (e.g. a 0 becomes a 1) because of interference.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Parity bit", meaning: "A bit set so that the number of 1s in a byte is even (even parity) or odd (odd parity)." },
        { term: "Checksum", meaning: "A value calculated from the data, sent with it and recalculated by the receiver to check for errors." },
        { term: "Echo check", meaning: "The receiver sends the data back to the sender, who compares it with the original." },
      ],
      points: [
        "Errors occur due to interference: data loss, data gain, data change.",
        "Parity: count the 1s; a mismatch with the agreed parity means an error.",
        "Parity can't detect two (an even number of) flipped bits, and can't locate the bit, unless a parity block is used.",
        "Parity block: parity bit per row and parity byte per column; the failing row and column locate the wrong bit.",
        "Echo check drawback: an error could have occurred on either journey.",
      ],
      mistakes: [
        "Don't say parity corrects errors: a single parity bit only detects them.",
        "Don't forget the parity bit itself when counting the 1s.",
      ],
      examTips: [
        "For a parity block, find the row AND the column that fail; the bit where they cross is wrong.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "error-detection.p-short-cause",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why data should be checked for errors after it has been transmitted.",
      "modelAnswer": "Interference during transmission can cause errors.\nBits may be lost, gained or changed, so the data received may not be the same as the data sent.",
      "form": "short"
    },
    {
      "id": "error-detection.p-c-parity-even",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Even parity is used. The seven data bits are 1101000. What should the parity bit be?",
      "fields": [
        {
          "answers": [
            "1"
          ],
          "format": "binary",
          "label": "Parity bit",
          "bits": 1
        }
      ],
      "explanation": "There are three 1s, an odd number, so the parity bit is 1 to make the total even.",
      "form": "calculation"
    },
    {
      "id": "error-detection.p-c-count",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Odd parity is used. The byte 10110110 is received. How many 1s does it contain, and is it correct (yes or no)?",
      "fields": [
        {
          "answers": [
            "5"
          ],
          "format": "denary",
          "label": "Number of 1s"
        },
        {
          "answers": [
            "yes",
            "y"
          ],
          "format": "text",
          "label": "Correct?"
        }
      ],
      "explanation": "It has 5 ones, an odd number, so it passes the odd parity check.",
      "form": "calculation"
    },
    {
      "id": "error-detection.p-st-parity",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "A computer sends bytes to a printer using even parity. The first bit of each byte is the parity bit.",
      "parts": [
        {
          "kind": "typed",
          "id": "error-detection.p-st-parity-1",
          "question": "The seven data bits are 0110101. Write the full byte, with the parity bit first.",
          "fields": [
            {
              "answers": [
                "00110101"
              ],
              "format": "binary",
              "label": "Byte",
              "bits": 8
            }
          ],
          "explanation": "0110101 has four 1s, which is even, so the parity bit is 0: 00110101.",
          "marks": 1
        },
        {
          "kind": "grid",
          "id": "error-detection.p-st-parity-2",
          "question": "Tick (✓) to show whether each received byte passes the even parity check.",
          "columns": [
            "Passes",
            "Fails"
          ],
          "rows": [
            {
              "label": "11000110",
              "answer": [
                0
              ]
            },
            {
              "label": "01110000",
              "answer": [
                1
              ]
            },
            {
              "label": "10010011",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "11000110 has four 1s (passes). 01110000 has three 1s (fails). 10010011 has four 1s (passes).",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "error-detection.p-st-parity-3",
          "question": "Explain why a parity check might not detect an error.",
          "modelAnswer": "If two bits (an even number of bits) are changed during transmission,\nthe number of 1s is still even, so the check still passes.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "error-detection.p-echo-drawback",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is a drawback of an echo check?",
      "options": [
        {
          "text": "It needs a check digit",
          "feedback": "Echo checks compare the returned data with the original."
        },
        {
          "text": "It can't detect any errors",
          "feedback": "It detects that the data changed somewhere."
        },
        {
          "text": "It encrypts the data",
          "feedback": "Echo checks don't encrypt."
        },
        {
          "text": "If the data doesn't match, you can't tell whether the error happened on the way there or on the way back",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "error-detection.p-def-checksum",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "State what is meant by a checksum.",
      "modelAnswer": "A value calculated from the data (using an agreed algorithm) before it is sent.\nIt is sent with the data and recalculated by the receiver to check for errors.",
      "form": "definition"
    },
    {
      "id": "error-detection.p-c-parity-odd",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Odd parity is used. Give the parity bit for each set of seven data bits.",
      "fields": [
        {
          "answers": [
            "0"
          ],
          "format": "binary",
          "label": "1110011",
          "bits": 1
        },
        {
          "answers": [
            "1"
          ],
          "format": "binary",
          "label": "0000000",
          "bits": 1
        }
      ],
      "explanation": "1110011 has five 1s (odd) so the parity bit is 0. 0000000 has no 1s (even) so the parity bit is 1.",
      "form": "calculation"
    },
    {
      "id": "error-detection.p-desc-echo",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe how an echo check is used to detect errors in data after transmission.",
      "modelAnswer": "The receiving device sends a copy of the data it received back to the sender.\nThe sender compares the returned data with the data it originally sent.\nIf they are different, an error has occurred and the data is sent again.",
      "form": "descriptive"
    },
    {
      "id": "error-detection.p-g-checks",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Tick (✓) one box in each row to show which error detection method is described.",
      "columns": [
        "Parity check",
        "Checksum",
        "Echo check",
        "Check digit"
      ],
      "rows": [
        {
          "label": "The receiver sends the data back to the sender to be compared",
          "answer": [
            2
          ]
        },
        {
          "label": "A value calculated from all the data is sent with it and recalculated",
          "answer": [
            1
          ]
        },
        {
          "label": "The number of 1s in each byte is counted",
          "answer": [
            0
          ]
        },
        {
          "label": "A digit at the end of a bar code is recalculated when it is scanned",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Echo check: data sent back. Checksum: a value calculated from the data. Parity: count the 1s. Check digit: recalculated on entry.",
      "form": "table"
    },
    {
      "id": "error-detection.p-two-flips",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Even parity is used. The byte 01100110 is sent, and two bits are changed during transmission. What does the parity check show?",
      "options": [
        {
          "text": "No error, because the number of 1s is still even",
          "correct": true,
          "feedback": "Yes. Flipping two bits keeps the count even (or changes it by 2), so the error is missed."
        },
        {
          "text": "An error, because two bits changed",
          "feedback": "Parity only checks whether the count is even; two flips leave it even."
        },
        {
          "text": "Which two bits changed",
          "feedback": "A single parity bit can't locate errors."
        },
        {
          "text": "It depends on which two bits changed",
          "feedback": "Whichever two bits flip, the count changes by 0 or 2, so it stays even."
        }
      ]
    },
    {
      "id": "error-detection.p-short-block",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain how a parity block can identify which bit in the block is wrong.",
      "modelAnswer": "A parity bit is used for each byte (row) and a parity byte for each column.\nThe row and the column that both fail the parity check cross at the bit that is wrong, so it can be identified (and corrected).",
      "form": "short"
    },
    {
      "id": "error-detection.p-c-block",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Even parity is used on this block of four bytes. The first column (P) is each byte's parity bit; the last row is the parity byte for each column.\n\n| Row | P | b1 | b2 | b3 | b4 | b5 | b6 | b7 |\n|---|---|---|---|---|---|---|---|---|\n| 1 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |\n| 2 | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 0 |\n| 3 | 1 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |\n| 4 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 |\n| Parity byte | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |\n\nOne bit was changed during transmission. Give the row number and the column name of the bit that is wrong.",
      "fields": [
        {
          "answers": [
            "3"
          ],
          "format": "denary",
          "label": "Row"
        },
        {
          "answers": [
            "b4",
            "b4"
          ],
          "format": "text",
          "label": "Column"
        }
      ],
      "explanation": "Row 3 contains 5 ones, an odd number, so it fails; every other row is even. Column b4 contains 3 ones (including the parity byte), an odd number, so it fails. The wrong bit is where row 3 and column b4 cross, so it can be corrected by flipping it.",
      "form": "calculation"
    },
    {
      "id": "error-detection.p-st-checks",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "A bank sends account data between its branches. It must detect any errors in transmission.",
      "parts": [
        {
          "kind": "written",
          "id": "error-detection.p-st-checks-1",
          "question": "Describe how a checksum detects errors.",
          "modelAnswer": "The sender calculates a checksum from the data using an algorithm and sends it with the data.\nThe receiver recalculates the checksum from the data it received.\nIf the two checksums do not match, an error has occurred.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "error-detection.p-st-checks-2",
          "question": "The bank also uses ARQ. Describe how ARQ uses acknowledgements.",
          "modelAnswer": "The receiver sends a positive acknowledgement if the data has no errors,\nor a negative acknowledgement if it has errors, so the sender resends the data.",
          "marks": 2
        },
        {
          "kind": "typed",
          "id": "error-detection.p-st-checks-3",
          "question": "Using odd parity, give the parity bit for the data bits 1001110.",
          "fields": [
            {
              "answers": [
                "1"
              ],
              "format": "binary",
              "label": "Parity bit",
              "bits": 1
            }
          ],
          "explanation": "1001110 has four 1s (even), so the odd parity bit is 1.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "error-detection.p-st-checks-4",
          "question": "Why is a parity check alone not enough for the bank?",
          "options": [
            {
              "text": "It cannot detect an even number of changed bits, or locate errors",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It only works on text",
              "feedback": "It works on any bytes, but misses even numbers of flipped bits."
            },
            {
              "text": "It encrypts the data",
              "feedback": "Parity doesn't encrypt."
            },
            {
              "text": "It is too slow",
              "feedback": "Speed isn't the issue; it misses some errors."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
