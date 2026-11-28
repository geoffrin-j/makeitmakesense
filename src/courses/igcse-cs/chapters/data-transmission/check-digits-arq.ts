import type { Topic } from "../../schema";

export const checkDigitsArq: Topic = {
  id: "check-digits-arq",
  title: "Check digits and automatic repeat query",
  summary: "Mistype one digit of a book's ISBN and the system knows at once. Check digits catch data-entry errors; ARQ makes sure data arrives without errors.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A librarian types a book's 13-digit ISBN but swaps two digits by mistake. The system immediately says \"invalid ISBN\"."],
      question: {
        kind: "mcq",
        id: "check-digits-arq.isbn",
        question: "How could it know?",
        options: [
          { text: "The last digit is a check digit calculated from the others; it no longer matches", correct: true, feedback: "Yes. The system recalculates the check digit from the digits typed and compares." },
          { text: "It looked up every ISBN in the world", feedback: "No lookup is needed: the check digit is worked out from the other digits." },
          { text: "ISBNs can't contain two digits that are the same", feedback: "They can; the check digit detects the mistake." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **check digit** is an extra digit added to the end of a number (such as an ISBN or a bar code), calculated from the other digits using an agreed algorithm.",
        "When the number is entered (typed or scanned), the computer recalculates the check digit from the other digits. If it doesn't match the check digit entered, there is an error. It catches mistakes such as a wrong digit, two digits swapped (transposed), or a digit missed out.",
      ],
    },
    {
      type: "name-it",
      term: "Check digit",
      statement: "A check digit is a digit calculated from the other digits of a number and added to it. It is recalculated when the data is entered, to detect data-entry errors. Examples: ISBNs and bar codes.",
    },
    {
      type: "chat",
      messages: [
        "Here's the ISBN-13 method. Multiply the first 12 digits alternately by 1 and 3, and add the results. Find the remainder when the total is divided by 10. If it is 0, the check digit is 0; otherwise the check digit is 10 minus the remainder.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "check-digits-arq.calc",
        question: "The first 12 digits of an ISBN give a weighted total of 106. What is the check digit?",
        options: [
          { text: "4", correct: true, feedback: "Yes. 106 ÷ 10 leaves remainder 6, and 10 − 6 = 4." },
          { text: "6", feedback: "6 is the remainder. The check digit is 10 − 6." },
          { text: "0", feedback: "It's 0 only when the remainder is 0." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Check digits detect errors when data is **entered**. For errors during **transmission**, an **automatic repeat query (ARQ)** can be used.",
        "With ARQ, the receiver checks each packet for errors (e.g. with a checksum) and sends back an **acknowledgement**: positive (received correctly) or negative (error found, please resend). The sender also starts a **timeout** when it sends a packet: if no acknowledgement arrives in time, it resends the packet automatically.",
      ],
    },
    {
      type: "trap",
      messages: ["Using ARQ, a sender transmits a packet. No acknowledgement comes back."],
      question: {
        kind: "mcq",
        id: "check-digits-arq.timeout",
        question: "What happens?",
        options: [
          { text: "When the timeout ends, the sender resends the packet", correct: true, feedback: "Yes. No reply in time is treated as a failure, so the packet is sent again." },
          { text: "The sender assumes it arrived safely", feedback: "Without a positive acknowledgement, the sender doesn't assume success." },
          { text: "The receiver phones the sender", feedback: "It's automatic: the timeout triggers a resend." },
          { text: "The whole file is deleted", feedback: "Only that packet is resent." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the ISBN-13 check digit for 978-0-14-103614-? using the 1, 3 weighting.",
      steps: [
        "Digits: 9 7 8 0 1 4 1 0 3 6 1 4. Weights: 1 3 1 3 1 3 1 3 1 3 1 3.",
        "Products: 9, 21, 8, 0, 1, 12, 1, 0, 3, 18, 1, 12. Total = 86.",
        "86 ÷ 10 leaves remainder 6. Check digit = 10 − 6 = 4.",
      ],
      answer: "The check digit is 4.",
    },
    {
      type: "explain-it",
      id: "check-digits-arq.teach",
      prompt: "Teach it: describe how ARQ makes sure data is received without errors.",
      modelAnswer:
        "The receiver checks the data it receives for errors (for example using a checksum). If there is no error it sends a positive acknowledgement back to the sender; if there is an error it sends a negative acknowledgement and the sender resends the data. The sender also uses a timeout: when it sends data it starts a timer, and if no acknowledgement is received before the timeout, it automatically resends the data. This repeats until the data is received correctly.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "check-digits-arq.exam-when",
          question: "When is a check digit used?",
          options: [
            { text: "To detect errors when data such as a bar code is entered", correct: true, feedback: "Yes. Check digits catch data-entry errors." },
            { text: "To encrypt data before it is sent", feedback: "Encryption is different; check digits detect errors." },
            { text: "To compress a bar code", feedback: "A check digit adds a digit; it doesn't compress." },
            { text: "To correct errors automatically", feedback: "It detects an error; the data must then be re-entered." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "check-digits-arq.exam-check",
          question: "Describe how a check digit is used to detect an error in a bar code number. [3]",
          modelAnswer: "The check digit is calculated from the other digits using an algorithm, and added to the end of the number.\nWhen the bar code is scanned or entered, the check digit is recalculated from the other digits.\nIf the recalculated digit does not match the check digit, an error has occurred.",
        },
        {
          format: "structured",
          kind: "written",
          id: "check-digits-arq.exam-ack",
          question: "State what is meant by a positive acknowledgement and a negative acknowledgement in ARQ. [2]",
          modelAnswer: "A positive acknowledgement is a message from the receiver saying the data arrived without errors.\nA negative acknowledgement is a message saying an error was found, so the data must be resent.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Check digit", meaning: "A digit calculated from the other digits of a number and added to it, used to detect data-entry errors." },
        { term: "ARQ (automatic repeat query)", meaning: "An error-control method using acknowledgements and timeouts to make sure data is received without error." },
      ],
      points: [
        "Check digits are used in ISBNs and bar codes; recalculated on entry and compared.",
        "They detect wrong digits, transposed digits and missing digits.",
        "ISBN-13: weights 1, 3, 1, 3 …; check digit = 10 − (total mod 10), or 0 if the remainder is 0.",
        "ARQ: positive/negative acknowledgements; timeout → automatic resend.",
      ],
      mistakes: [
        "Don't confuse check digits (data entry) with parity/checksums (transmission).",
        "Don't say a check digit corrects the error.",
      ],
      examTips: [
        "In ARQ answers, mention acknowledgement (positive and negative), timeout and resending.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "check-digits-arq.p-def-check-digit",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by a check digit.",
      "modelAnswer": "An extra digit, calculated from the other digits of a number, added to it to detect data-entry errors.",
      "form": "definition"
    },
    {
      "id": "check-digits-arq.p-short-arq-timeout",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the purpose of a timeout in an automatic repeat query (ARQ).",
      "modelAnswer": "The sender starts a timer when it sends data and waits for an acknowledgement.\nIf no acknowledgement arrives before the timeout, the data is sent again automatically.",
      "form": "short"
    },
    {
      "id": "check-digits-arq.p-c-isbn",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "An ISBN-13 starts 978-0-306-40615-?. Multiply the 12 digits alternately by 1 and 3 and add them. The check digit is 10 minus the remainder after dividing by 10 (0 if the remainder is 0). Give the weighted total and the check digit.",
      "fields": [
        {
          "answers": [
            "93"
          ],
          "format": "denary",
          "label": "Weighted total"
        },
        {
          "answers": [
            "7"
          ],
          "format": "denary",
          "label": "Check digit"
        }
      ],
      "explanation": "9 + 21 + 8 + 0 + 3 + 0 + 6 + 12 + 6 + 3 + 1 + 15 = 93. 93 ÷ 10 leaves remainder 3, so the check digit is 10 − 3 = 7.",
      "form": "calculation"
    },
    {
      "id": "check-digits-arq.p-st-arq",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "A school's file server uses ARQ to make sure files are received without errors.",
      "parts": [
        {
          "kind": "written",
          "id": "check-digits-arq.p-st-arq-1",
          "question": "Describe what happens when a packet is received without errors.",
          "modelAnswer": "The receiver sends a positive acknowledgement back to the sender.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "check-digits-arq.p-st-arq-2",
          "question": "Describe what happens when an error is found in a packet.",
          "modelAnswer": "The receiver sends a negative acknowledgement to the sender.\nThe sender then resends the packet.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "check-digits-arq.p-st-arq-3",
          "question": "What happens if the sender receives no acknowledgement?",
          "options": [
            {
              "text": "It resends the packet after a timeout",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It assumes the packet arrived",
              "feedback": "No acknowledgement isn't treated as success."
            },
            {
              "text": "It stops sending all data",
              "feedback": "It retries the packet."
            },
            {
              "text": "It sends a check digit",
              "feedback": "ARQ uses acknowledgements and timeouts."
            }
          ]
        },
        {
          "kind": "typed",
          "id": "check-digits-arq.p-st-arq-4",
          "question": "How many types of acknowledgement are used in ARQ?",
          "fields": [
            {
              "answers": [
                "2"
              ],
              "format": "denary",
              "label": "Number"
            }
          ],
          "explanation": "Two: positive and negative acknowledgements.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "check-digits-arq.p-def-arq",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by an automatic repeat query (ARQ).",
      "modelAnswer": "A method that uses acknowledgements and timeouts so that data with errors (or no acknowledgement) is automatically resent until it is received correctly.",
      "form": "definition"
    },
    {
      "id": "check-digits-arq.p-c-isbn-2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Calculate the ISBN-13 check digit for 978-1-86197-271-?. (Weights 1, 3, 1, 3 …; check digit = 10 − (total mod 10), or 0 if the remainder is 0.)",
      "fields": [
        {
          "answers": [
            "2"
          ],
          "format": "denary",
          "label": "Check digit"
        }
      ],
      "explanation": "Weighted total = 118. 118 mod 10 = 8, so the check digit is 2.",
      "form": "calculation"
    },
    {
      "id": "check-digits-arq.p-g-errors",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Tick (✓) one box in each row to show whether each method detects errors in data entry or in data transmission.",
      "columns": [
        "Data entry",
        "Data transmission"
      ],
      "rows": [
        {
          "label": "Check digit",
          "answer": [
            0
          ]
        },
        {
          "label": "Parity check",
          "answer": [
            1
          ]
        },
        {
          "label": "Checksum",
          "answer": [
            1
          ]
        },
        {
          "label": "Automatic repeat query (ARQ)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Check digits catch data-entry mistakes (typing or scanning). Parity, checksums and ARQ check data after transmission.",
      "form": "table"
    },
  ],
  // practice-bank:end
};
