import type { Topic } from "../../schema";

export const testData: Topic = {
  id: "test-data",
  title: "Test data",
  summary: "A program that accepts marks from 0 to 100 works for 50. Does it work for 100, for 101, for −1 or for \"ten\"? Normal, abnormal, extreme and boundary data.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A program should accept marks from 0 to 100. A programmer tests it with 45, 60 and 72, and all are accepted. She says it works."],
      question: {
        kind: "mcq",
        id: "test-data.enough",
        question: "Has she tested it well?",
        options: [
          { text: "No: she hasn't tried the limits (0 and 100) or values that should be rejected", correct: true, feedback: "Yes. Errors hide at the edges and in bad data." },
          { text: "Yes: three tests are always enough", feedback: "The number of tests matters less than choosing the right kinds." },
          { text: "Yes: if normal values work, all values work", feedback: "A wrong < or <= only shows up at the limits." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Choose test data of four kinds. For marks from 0 to 100 (whole numbers):",
        "**Normal** data: sensible values that should be accepted, e.g. 45. **Abnormal** (erroneous) data: values that should be rejected, e.g. −12, 150 or \"ten\".",
        "**Extreme** data: the largest and smallest acceptable values: 0 and 100. **Boundary** data: on each limit, the largest/smallest acceptable value and the value just outside it that should be rejected: 0 and −1, and 100 and 101.",
      ],
    },
    {
      type: "name-it",
      term: "Boundary data",
      statement: "Boundary data is the largest and smallest acceptable values and the corresponding smallest and largest rejected values (just outside the range). Extreme data is only the largest and smallest acceptable values.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "test-data.age",
        question: "A club accepts ages 12 to 18. Which set is boundary data for the upper limit?",
        options: [
          { text: "18 and 19", correct: true, feedback: "Yes: the largest accepted value and the smallest rejected value above it." },
          { text: "12 and 18", feedback: "Those are the extreme values (both accepted)." },
          { text: "15 and 16", feedback: "Those are normal data." },
          { text: "19 and 30", feedback: "Both are rejected: abnormal data. Boundary data includes the accepted 18." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A range check is written as: `UNTIL Mark > 0 AND Mark < 100`. A student tests it with 50 (accepted) and 150 (rejected) and says it works."],
      question: {
        kind: "mcq",
        id: "test-data.limits",
        question: "Which test would reveal the error?",
        options: [
          { text: "Testing the extreme values 0 and 100: both are wrongly rejected", correct: true, feedback: "Yes. It should use >= and <=. Only data at the limits exposes it." },
          { text: "Testing 75", feedback: "75 is accepted either way." },
          { text: "Testing 200", feedback: "200 is rejected either way." },
          { text: "No test can find it", feedback: "Extreme and boundary data find it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Exams often give a test table: for each value, state the type of test data and the **expected result** (accepted or rejected, or the output). Write the expected result before running the program; then compare.",
      ],
    },
    {
      type: "explain-it",
      id: "test-data.teach",
      prompt: "Teach it: a program accepts a password length from 8 to 20 characters. Give an example of normal, abnormal, extreme and boundary test data, and say why each is used.",
      modelAnswer:
        "Normal data: a password of 12 characters, which should be accepted, to show the program works with typical data. Abnormal data: a password of 3 characters (or blank), which should be rejected, to show bad data is caught. Extreme data: passwords of exactly 8 and exactly 20 characters, the shortest and longest accepted, to check the limits are accepted. Boundary data: 8 and 7 characters, and 20 and 21 characters, the values on each side of each limit, to check exactly where acceptance stops.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "test-data.exam-abnormal",
          question: "A program accepts whole numbers from 1 to 10. Which is abnormal test data?",
          options: [
            { text: "11", correct: true, feedback: "Yes: it should be rejected." },
            { text: "10", feedback: "10 is extreme data (accepted)." },
            { text: "5", feedback: "5 is normal data." },
            { text: "1", feedback: "1 is extreme data (accepted)." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "test-data.exam-define",
          question: "Explain the difference between extreme data and boundary data. [2]",
          modelAnswer: "Extreme data is the largest and smallest values that should be accepted.\nBoundary data also includes the values just outside the limits that should be rejected (e.g. for 1 to 10: 0 and 1, 10 and 11).",
        },
        {
          format: "structured",
          kind: "written",
          id: "test-data.exam-why",
          question: "Explain why a program should be tested with abnormal data. [2]",
          modelAnswer: "To check that data which should be rejected is actually rejected by the validation.\nSo the program doesn't crash or give wrong results when a user enters bad data.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Normal data", meaning: "Sensible data that should be accepted." },
        { term: "Abnormal data", meaning: "Data that should be rejected (out of range or the wrong type)." },
        { term: "Extreme data", meaning: "The largest and smallest acceptable values." },
        { term: "Boundary data", meaning: "The largest/smallest acceptable values and the corresponding smallest/largest rejected values." },
      ],
      points: [
        "For 0 to 100: normal 45; abnormal −12, 150, \"ten\"; extreme 0 and 100; boundary 0 and −1, 100 and 101.",
        "Give the expected result (accepted/rejected or the output) for every test.",
      ],
      mistakes: ["Don't give two rejected values as boundary data: each pair has one accepted and one rejected value."],
      examTips: ["Errors with < and <= only show with extreme or boundary data."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "test-data.p-short-normal",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A program accepts ages from 11 to 16. Give one example of normal data and one example of abnormal data.",
      "modelAnswer": "Normal data: any whole number from 11 to 16, e.g. 14.\nAbnormal data: a value that should be rejected, e.g. 25 (or −3, or \"twelve\").",
      "form": "short"
    },
    {
      "id": "test-data.p-g-ages",
      "kind": "grid",
      "marks": 5,
      "level": "easy",
      "question": "A program accepts whole numbers from 1 to 10. Tick (✓) the type of test data for each value.",
      "columns": [
        "Normal",
        "Abnormal",
        "Extreme"
      ],
      "rows": [
        {
          "label": "5",
          "answer": [
            0
          ]
        },
        {
          "label": "10",
          "answer": [
            2
          ]
        },
        {
          "label": "15",
          "answer": [
            1
          ]
        },
        {
          "label": "1",
          "answer": [
            2
          ]
        },
        {
          "label": "\"seven\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "5 is normal; 1 and 10 are the smallest and largest accepted (extreme); 15 and \"seven\" should be rejected (abnormal).",
      "form": "table"
    },
    {
      "id": "test-data.p-st-test",
      "kind": "case",
      "marks": 7,
      "level": "easy",
      "passage": "A program accepts a password length from 6 to 12 characters.",
      "parts": [
        {
          "kind": "grid",
          "id": "test-data.p-st-test-1",
          "question": "Tick (✓) the type of test data for each password length.",
          "columns": [
            "Normal",
            "Abnormal",
            "Extreme"
          ],
          "rows": [
            {
              "label": "8",
              "answer": [
                0
              ]
            },
            {
              "label": "12",
              "answer": [
                2
              ]
            },
            {
              "label": "3",
              "answer": [
                1
              ]
            },
            {
              "label": "6",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "8 is normal; 6 and 12 are extreme; 3 is abnormal.",
          "marks": 4
        },
        {
          "kind": "written",
          "id": "test-data.p-st-test-2",
          "question": "Give the boundary data for the upper limit.",
          "modelAnswer": "12 characters, which should be accepted.\n13 characters, which should be rejected.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "test-data.p-st-test-3",
          "question": "Explain why the program should be tested with abnormal data.",
          "modelAnswer": "To check that invalid data is rejected rather than accepted.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "test-data.p-boundary",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A program accepts marks from 0 to 100. Which pair is boundary data for the lower limit?",
      "options": [
        {
          "text": "−1 and −2",
          "feedback": "Both are rejected."
        },
        {
          "text": "0 and −1",
          "correct": true,
          "feedback": "Yes: the smallest accepted value and the largest rejected value below it."
        },
        {
          "text": "0 and 100",
          "feedback": "Those are the extreme values."
        },
        {
          "text": "1 and 2",
          "feedback": "Both are normal data."
        }
      ]
    },
    {
      "id": "test-data.p-def-extreme",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "State what is meant by extreme test data.",
      "modelAnswer": "The largest and smallest values that should be accepted.",
      "form": "definition"
    },
    {
      "id": "test-data.p-desc-types",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "A program accepts temperatures from −10 to 40. Describe the four types of test data, with an example of each for this program.",
      "modelAnswer": "Normal data is data that should be accepted, e.g. 20.\nAbnormal data should be rejected, e.g. 55 or \"hot\".\nExtreme data is the largest and smallest accepted values: −10 and 40.\nBoundary data is each limit with the value just outside it, e.g. 40 and 41 (or −10 and −11).",
      "form": "descriptive"
    },
    {
      "id": "test-data.p-flaw",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A validation loop is `UNTIL Age > 11 AND Age < 16`, but ages 11 to 16 should be accepted. Which test data shows the error?",
      "options": [
        {
          "text": "25",
          "feedback": "25 is rejected either way."
        },
        {
          "text": "13",
          "feedback": "13 is accepted either way."
        },
        {
          "text": "11 and 16 (extreme data)",
          "correct": true,
          "feedback": "Yes. Both are wrongly rejected; it should use >= and <=."
        },
        {
          "text": "−4",
          "feedback": "−4 is rejected either way."
        }
      ]
    },
    {
      "id": "test-data.p-desc-plan",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "A program accepts a quantity from 1 to 50. Explain how you would test its validation thoroughly, giving test data and expected results.",
      "modelAnswer": "Normal data, e.g. 25, should be accepted.\nAbnormal data, e.g. 75 or \"ten\", should be rejected with an error message.\nExtreme data, 1 and 50, should be accepted.\nBoundary data 0 and 51 should be rejected, to check the limits are exactly right.",
      "form": "descriptive"
    },
    {
      "id": "test-data.p-g-tricky",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "A program accepts a test mark from 0 to 60. Tick (✓) all the types of test data each value is.",
      "columns": [
        "Normal",
        "Abnormal",
        "Extreme",
        "Boundary"
      ],
      "rows": [
        {
          "label": "0",
          "answer": [
            2,
            3
          ]
        },
        {
          "label": "61",
          "answer": [
            1,
            3
          ]
        },
        {
          "label": "30",
          "answer": [
            0
          ]
        },
        {
          "label": "60",
          "answer": [
            2,
            3
          ]
        },
        {
          "label": "−5",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "0 and 60 are extreme and also boundary (accepted side). 61 is abnormal and boundary (rejected side). 30 is normal. −5 is abnormal only.",
      "form": "table",
      "multi": true
    },
  ],
  // practice-bank:end
};
