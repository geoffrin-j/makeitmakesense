import type { Topic } from "../../schema";

export const logicalConnectives: Topic = {
  id: "logical-connectives",
  title: "Adding, contrasting and explaining",
  summary: "Furthermore, however, therefore, for example: connectives that build an argument, signal a turn, explain causes and give examples, and how to punctuate them.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"The trip was cheap. ___, it was badly organised.\""],
      question: {
        kind: "mcq",
        id: "logical-connectives.hook",
        question: "Which connective fits?",
        options: [
          { text: "However", correct: true, feedback: "Yes. The second sentence goes against the first (good, then bad), so you need a contrast." },
          { text: "Furthermore", feedback: "Furthermore adds a similar point. Badly organised isn't another good thing." },
          { text: "Therefore", feedback: "Therefore means as a result. Being cheap didn't cause it to be badly organised." },
          { text: "For example", feedback: "This isn't an example of being cheap." },
        ],
      },
      after: ["Connectives are signposts in an argument. Choosing the right one shows the reader exactly how your ideas connect."],
    },
    {
      type: "name-it",
      term: "Logical connectives",
      statement: "Logical connectives show how ideas relate: adding (furthermore), contrasting (however), cause and effect (therefore), and illustrating (for example).",
    },
    {
      type: "chat",
      messages: [
        "**Adding:** furthermore, moreover, in addition, also, as well as.\n**Contrasting:** however, on the other hand, nevertheless, whereas, although, despite this.\n**Cause and effect:** therefore, as a result, consequently, because, so.\n**Illustrating:** for example, for instance, such as.\n**Emphasising:** in fact, above all, especially.",
        "**Punctuation:** at the start of a sentence, most take a comma after them: \"However, …\" \"As a result, …\" Joining two main clauses mid-sentence, use a semicolon before them: \"…; therefore, …\" (Lesson 3.4).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "logical-connectives.result",
        question: "\"The river flooded. ___, many families had to leave their homes.\"",
        options: [
          { text: "As a result", correct: true, feedback: "Yes. Leaving home was caused by the flood." },
          { text: "On the other hand", feedback: "This isn't a contrast." },
          { text: "For instance", feedback: "This isn't an example of flooding." },
          { text: "Moreover", feedback: "Moreover adds a point; this is a consequence." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["\"Many students enjoy sport, however, some prefer music.\""],
      question: {
        kind: "mcq",
        id: "logical-connectives.however",
        question: "What's the problem?",
        options: [
          { text: "However can't join two main clauses with commas: use a semicolon or full stop before it", correct: true, feedback: "Yes. \"Many students enjoy sport; however, some prefer music.\" (Or use whereas: \"…sport, whereas some prefer music.\")" },
          { text: "However is the wrong connective", feedback: "The contrast is right; the punctuation isn't." },
          { text: "Nothing", feedback: "It's a comma splice: however isn't a conjunction." },
        ],
      },
    },
    {
      type: "visual",
      visual: "register-dial",
      caption: "Notice how the connectives change too as the writing becomes more formal.",
    },
    {
      type: "worked",
      problem: "Link these ideas with suitable connectives: \"Phones help students research. Phones distract students in class. Many schools limit phone use.\"",
      steps: [
        "Ideas 1 and 2 contrast: use However or On the other hand.",
        "Idea 3 is a result of idea 2: use As a result or Therefore.",
        "Punctuate: a comma after each connective at the start of a sentence.",
      ],
      answer: "Phones help students research. However, they can distract students in class. As a result, many schools limit phone use.",
    },
    {
      type: "explain-it",
      id: "logical-connectives.teach",
      prompt: "Teach it: why do connectives matter in an argument? Give two examples with different jobs.",
      modelAnswer:
        "Connectives show the reader how each idea relates to the last, so the argument is easy to follow. For example, however signals a contrasting point (\"However, the costs are high\"), while therefore signals a conclusion drawn from what came before (\"Therefore, we should act now\"). Without them, an argument reads like a list of unconnected statements.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "logical-connectives.exam-sort",
          question: "What does each connective do?",
          columns: ["Adding", "Contrasting", "Cause/effect", "Example"],
          rows: [
            { label: "moreover", answer: [0] },
            { label: "nevertheless", answer: [1] },
            { label: "consequently", answer: [2] },
            { label: "for instance", answer: [3] },
          ],
          explanation: "Moreover adds; nevertheless contrasts; consequently shows a result; for instance gives an example.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "logical-connectives.exam-fix",
          question: "Correct the punctuation: \"The film was long, however, it was gripping.\"",
          fields: [{ answers: ["The film was long; however, it was gripping.", "The film was long. However, it was gripping."], format: "sentence" }],
          explanation: "However needs a semicolon or full stop before it when it joins two main clauses.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "logical-connectives.exam-tap",
          question: "Tap the connective that shows the wrong relationship.",
          text: "Plastic harms sea life. [Furthermore], some companies have stopped using it.",
          explanation: "Companies stopping is a result (or a response), not an extra harm: As a result, … fits better.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Logical connective", meaning: "A word or phrase showing how ideas relate: adding, contrasting, cause and effect, illustrating." }],
      points: [
        "Adding: furthermore, moreover, in addition. Contrasting: however, on the other hand, nevertheless, whereas.",
        "Cause/effect: therefore, as a result, consequently. Example: for example, for instance, such as.",
        "Comma after a connective at the start of a sentence; semicolon before however/therefore between two main clauses.",
      ],
      mistakes: ["Don't write \", however,\" between two main clauses.", "Don't choose a connective that shows the wrong relationship."],
      examTips: ["In argument writing, a range of precise connectives is one of the clearest signs of control."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "logical-connectives.p-example",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which connective introduces an example?",
      "options": [
        {
          "text": "therefore",
          "feedback": "That shows a result."
        },
        {
          "text": "however",
          "feedback": "That contrasts."
        },
        {
          "text": "meanwhile",
          "feedback": "That's about time."
        },
        {
          "text": "for instance",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "logical-connectives.p-therefore",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"The roads were icy. ___, school was closed.\"",
      "options": [
        {
          "text": "Therefore",
          "correct": true,
          "feedback": "Yes. The closure was a result of the ice."
        },
        {
          "text": "However",
          "feedback": "Not a contrast."
        },
        {
          "text": "Meanwhile",
          "feedback": "Not about time."
        },
        {
          "text": "For example",
          "feedback": "Not an example."
        }
      ]
    },
    {
      "id": "logical-connectives.p-whereas",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence uses a contrast connective correctly?",
      "options": [
        {
          "text": "Some prefer the city, however others love the countryside.",
          "feedback": "However can't join clauses with a comma."
        },
        {
          "text": "Some prefer the city, for example others love the countryside.",
          "feedback": "For example introduces an example."
        },
        {
          "text": "Some prefer the city, whereas others love the countryside.",
          "correct": true,
          "feedback": "Yes. Whereas joins two contrasting clauses with a comma."
        },
        {
          "text": "Some prefer the city therefore others love the countryside.",
          "feedback": "Therefore shows a result, not a contrast."
        }
      ]
    },
    {
      "id": "logical-connectives.p-tap-wrong",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the connective that shows the wrong relationship.",
      "text": "The museum is free. [Therefore], it is often closed on Mondays.",
      "explanation": "Being closed on Mondays isn't caused by being free: However or In addition fits better.",
      "form": "tap"
    },
    {
      "id": "logical-connectives.p-tap-punct",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the punctuation mark that should be a semicolon.",
      "text": "The plan is cheap[,] however, it will take years.",
      "explanation": "However can't join two main clauses after a comma: The plan is cheap; however, it will take years.",
      "form": "tap"
    },
    {
      "id": "logical-connectives.p-sort-logic",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "What does each connective do?",
      "columns": [
        "Add",
        "Contrast",
        "Result",
        "Example"
      ],
      "rows": [
        {
          "label": "In addition",
          "answer": [
            0
          ]
        },
        {
          "label": "On the other hand",
          "answer": [
            1
          ]
        },
        {
          "label": "As a result",
          "answer": [
            2
          ]
        },
        {
          "label": "Such as",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Adding, contrasting, cause/effect, illustrating.",
      "form": "table"
    },
    {
      "id": "logical-connectives.p-sort-punct",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Is the punctuation correct?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "However, the tickets sold out.",
          "answer": [
            0
          ]
        },
        {
          "label": "It rained, therefore, we stayed in.",
          "answer": [
            1
          ]
        },
        {
          "label": "It rained; therefore, we stayed in.",
          "answer": [
            0
          ]
        },
        {
          "label": "The food was good, however the service was slow.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "A comma after a connective at the start is fine; between two main clauses, however/therefore need a semicolon or full stop before them.",
      "form": "table"
    },
    {
      "id": "logical-connectives.p-fix-however",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the punctuation: \"It was late, however, we kept talking.\"",
      "fields": [
        {
          "answers": [
            "It was late; however, we kept talking.",
            "It was late. However, we kept talking."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Semicolon or full stop before however.",
      "form": "fix"
    },
    {
      "id": "logical-connectives.p-fix-result",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join with *As a result*: \"The bridge was closed. Traffic was diverted through the town.\"",
      "fields": [
        {
          "answers": [
            "The bridge was closed. As a result, traffic was diverted through the town."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "As a result, + comma, starting the second sentence.",
      "form": "fix"
    },
    {
      "id": "logical-connectives.p-short-however",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain what *however* tells the reader, with an example sentence. [2]",
      "modelAnswer": "However signals a contrast: the next idea goes against or differs from the previous one.\nA correct example, e.g. \"The film was long. However, it was never boring.\"",
      "form": "short"
    },
    {
      "id": "logical-connectives.p-short-range",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is using a range of connectives important in argument writing? Give two examples with different jobs. [3]",
      "modelAnswer": "A range of connectives shows exactly how each idea relates to the others, so the argument is clear and logical.\nOne example with its job, e.g. furthermore adds a supporting point.\nA second example with a different job, e.g. consequently shows a result (or however shows a contrast).",
      "form": "short"
    },
    {
      "id": "logical-connectives.p-write-para",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a paragraph (4–5 sentences) about whether teenagers should have part-time jobs, using connectives to add, contrast and show a result. [4]",
      "modelAnswer": "Makes a clear point about part-time jobs.\nUses an adding connective correctly (e.g. Furthermore).\nUses a contrasting connective correctly (e.g. However).\nUses a result connective correctly (e.g. As a result), with correct punctuation.",
      "form": "writing"
    },
    {
      "id": "logical-connectives.p-st-argue",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the paragraph.\n\"Uniforms save money. ___, they reduce competition over clothes. ___, some students feel they can't express themselves. ___, many schools let students choose some items.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "logical-connectives.p-st-argue-1",
          "question": "Which connective fits each gap?",
          "columns": [
            "Furthermore",
            "However",
            "As a result"
          ],
          "rows": [
            {
              "label": "Gap 1 (another benefit)",
              "answer": [
                0
              ]
            },
            {
              "label": "Gap 2 (a drawback)",
              "answer": [
                1
              ]
            },
            {
              "label": "Gap 3 (a response to the drawback)",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Adding, contrasting, then a result.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "logical-connectives.p-st-argue-2",
          "question": "What punctuation follows each connective at the start of a sentence?",
          "options": [
            {
              "text": "A semicolon",
              "feedback": "A comma after the connective."
            },
            {
              "text": "A colon",
              "feedback": "A comma."
            },
            {
              "text": "A comma",
              "correct": true,
              "feedback": "Yes: Furthermore, However, As a result,"
            },
            {
              "text": "Nothing",
              "feedback": "A comma usually follows."
            }
          ]
        },
        {
          "kind": "written",
          "id": "logical-connectives.p-st-argue-3",
          "question": "Explain how the connectives help the reader.",
          "modelAnswer": "They show how each idea relates to the last: adding, contrasting or showing a result.\nThis makes the argument easy to follow and shows the writer is weighing both sides.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "logical-connectives.p-st-report",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the extract.\n\"The town built a new cycle lane. However traffic fell by a fifth. Furthermore, cyclists still feel unsafe at night. As a result, the council plans to add lights.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "logical-connectives.p-st-report-1",
          "question": "Tap the connective that shows the wrong relationship.",
          "text": "The town built a new cycle lane. [However] traffic fell by a fifth.",
          "explanation": "Traffic falling is a result, not a contrast: As a result, (or Consequently,).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "logical-connectives.p-st-report-2",
          "question": "Which connective would fit better before \"cyclists still feel unsafe at night\"?",
          "options": [
            {
              "text": "For example",
              "feedback": "It isn't an example of traffic falling."
            },
            {
              "text": "Therefore",
              "feedback": "It isn't caused by the traffic fall."
            },
            {
              "text": "However",
              "correct": true,
              "feedback": "Yes. It's a drawback after a success."
            },
            {
              "text": "Furthermore",
              "feedback": "It isn't another success."
            }
          ]
        },
        {
          "kind": "written",
          "id": "logical-connectives.p-st-report-3",
          "question": "Rewrite the second sentence with the right connective and punctuation.",
          "modelAnswer": "As a result, traffic fell by a fifth. (or Consequently, …)",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "logical-connectives.p-st-report-4",
          "question": "Explain why \"As a result\" fits the last sentence.",
          "modelAnswer": "Adding lights is the council's response to cyclists feeling unsafe at night.\nAs a result shows that one thing led to the other.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
