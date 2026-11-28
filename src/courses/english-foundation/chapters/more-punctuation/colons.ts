import type { Topic } from "../../schema";

export const colons: Topic = {
  id: "colons",
  title: "Colons",
  summary: "The colon as a drumroll: introducing a list, an explanation or a quotation after a complete clause, and the common mistake of putting one after \"are\" or \"include\".",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["\"There was only one problem: we had no map.\""],
      question: {
        kind: "mcq",
        id: "colons.hook",
        question: "What does the colon do here?",
        options: [
          { text: "It builds expectation, then reveals what the problem was", correct: true, feedback: "Yes. A colon is like a drumroll: the first part sets something up, and what follows delivers it." },
          { text: "It joins two unrelated ideas", feedback: "The second part explains the first: it tells us the problem." },
          { text: "It shows a pause, like a comma", feedback: "It does more than pause: it points forward to an explanation." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Colon",
      statement: "A colon (:) comes after a complete main clause and introduces something that explains, lists or illustrates it: a list, an explanation, an example or a quotation.",
    },
    {
      type: "chat",
      messages: [
        "**Lists:** \"You will need three things: a torch, a map and some water.\"",
        "**Explanations:** \"She was furious: someone had eaten her lunch.\" The second part explains the first.",
        "**Quotations** (useful in essays): \"The writer makes the mood clear: 'the sky pressed down like a lid'.\"",
        "After a colon, carry on in lower case unless the next word is a proper noun or a full quotation.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "colons.list",
        question: "Which uses a colon correctly?",
        options: [
          { text: "The recipe needs four ingredients: rice, beans, onions and salt.", correct: true, feedback: "Yes. A complete clause before the colon, then the list." },
          { text: "The recipe needs: rice, beans, onions and salt.", feedback: "\"The recipe needs\" isn't complete on its own. Drop the colon, or add \"four ingredients\"." },
          { text: "The recipe: needs four ingredients.", feedback: "The colon splits the subject from its verb." },
          { text: "The: recipe needs rice, beans, onions and salt.", feedback: "A colon can't go there." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["\"My favourite subjects are: art, music and history.\""],
      question: {
        kind: "mcq",
        id: "colons.are",
        question: "Is the colon right?",
        options: [
          { text: "No: \"My favourite subjects are\" isn't a complete clause", correct: true, feedback: "Yes. Remove the colon: \"My favourite subjects are art, music and history.\" Or: \"I have three favourite subjects: art, music and history.\"" },
          { text: "Yes: colons always introduce lists", feedback: "Only after a complete clause. Never directly after are, include, such as or a verb." },
        ],
      },
    },
    {
      type: "visual",
      visual: "punctuation-switch",
      caption: "Try the sets and notice how a single mark can change what a sentence means.",
    },
    {
      type: "worked",
      problem: "Add a colon where it belongs: \"The festival had everything music food and fireworks.\"",
      steps: [
        "Is \"The festival had everything\" a complete clause? Yes: subject + verb + object.",
        "What follows lists what everything was, so a colon fits after everything.",
        "Then punctuate the list: music, food and fireworks.",
      ],
      answer: "The festival had everything: music, food and fireworks.",
    },
    {
      type: "explain-it",
      id: "colons.teach",
      prompt: "Teach it: how can you check whether a colon is used correctly?",
      modelAnswer:
        "Cover everything after the colon and read what comes before it. If it makes sense as a complete sentence (\"You will need three things\"), the colon can introduce a list, explanation or example after it. If it doesn't (\"You will need\", \"The colours are\"), the colon is wrong and should be removed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "colons.exam-fix",
          question: "Remove the wrong colon: \"The team includes: Ada, Ben and Chidi.\"",
          fields: [{ answers: ["The team includes Ada, Ben and Chidi."], format: "sentence" }],
          explanation: "\"The team includes\" isn't a complete clause, so no colon.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "colons.exam-explain",
          question: "Where should the colon go? \"The match was cancelled the pitch was flooded.\"",
          options: [
            { text: "After cancelled: the second part explains why", correct: true, feedback: "Yes. \"The match was cancelled: the pitch was flooded.\"" },
            { text: "After match", feedback: "That would split the subject from its verb." },
            { text: "After pitch", feedback: "That would split the second clause." },
            { text: "Nowhere: it needs a comma", feedback: "A comma alone would make a comma splice." },
          ],
        },
        {
          format: "tap",
          kind: "tap",
          id: "colons.exam-tap",
          question: "Tap the colon that is used wrongly.",
          text: "Pack the essentials: a coat, boots and gloves. Our group includes[:] Ada, Ben and Chidi.",
          explanation: "\"Our group includes\" isn't a complete clause, so no colon: \"Our group includes Ada, Ben and Chidi.\" The first colon follows a complete command, so it's right.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Colon", meaning: "Introduces a list, explanation, example or quotation after a complete main clause." }],
      points: [
        "Test: the words before the colon must make a complete sentence.",
        "Lists: You'll need three things: a, b and c.",
        "Explanations: She was furious: someone had eaten her lunch.",
        "Quotations in essays: The writer creates fear: 'the shadows crept closer'.",
        "Lower case after a colon unless a proper noun or full quotation follows.",
      ],
      mistakes: ["Never put a colon straight after are, include, such as or a verb."],
      examTips: ["A colon before an explanation adds emphasis: it's a quick way to show sentence control."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "colons.p-list",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which uses a colon correctly?",
      "options": [
        {
          "text": "Bring three things a pen: a ruler and a calculator.",
          "feedback": "The colon must come before the whole list."
        },
        {
          "text": "Bring three things: a pen, a ruler and a calculator.",
          "correct": true,
          "feedback": "Yes. A complete clause, then the list."
        },
        {
          "text": "Bring: a pen, a ruler and a calculator.",
          "feedback": "\"Bring\" alone isn't a complete clause."
        },
        {
          "text": "Bring three: things a pen and a ruler.",
          "feedback": "The colon is in the wrong place."
        }
      ]
    },
    {
      "id": "colons.p-explain",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"I knew something was wrong: the door was open.\" What does the colon introduce?",
      "options": [
        {
          "text": "An explanation",
          "correct": true,
          "feedback": "Yes. The second part explains why the speaker knew."
        },
        {
          "text": "A quotation",
          "feedback": "No quotation."
        },
        {
          "text": "A list",
          "feedback": "Only one thing follows."
        },
        {
          "text": "A question",
          "feedback": "It's a statement."
        }
      ]
    },
    {
      "id": "colons.p-tap-wrong-colon",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the colon that shouldn't be there.",
      "text": "The colours of the flag are[:] green, white and red.",
      "explanation": "\"The colours of the flag are\" isn't a complete clause, so no colon.",
      "form": "tap"
    },
    {
      "id": "colons.p-tap-colon-semicolon",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mark that should be a colon, not a semicolon.",
      "text": "She had one goal[;] to finish the marathon. Some runners walked; others ran the whole way.",
      "explanation": "What follows explains the goal, so a colon. The second semicolon joins two main clauses correctly.",
      "form": "tap"
    },
    {
      "id": "colons.p-sort-marks",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Which mark fits best?",
      "columns": [
        "Colon",
        "Semicolon",
        "Hyphen",
        "Ellipsis"
      ],
      "rows": [
        {
          "label": "You need three things ___ a hat, sun cream and water.",
          "answer": [
            0
          ]
        },
        {
          "label": "It was cold ___ the river had frozen.",
          "answer": [
            1
          ]
        },
        {
          "label": "a self ___ portrait",
          "answer": [
            2
          ]
        },
        {
          "label": "\"I don't know ___\" she said.",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Colon before a list; semicolon between two related main clauses; hyphen in a compound (self-portrait); ellipsis for trailing off.",
      "form": "table"
    },
    {
      "id": "colons.p-fix-colon",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add a colon: \"I have two pets a dog and a parrot.\"",
      "fields": [
        {
          "answers": [
            "I have two pets: a dog and a parrot."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A complete clause (I have two pets), then the list.",
      "form": "fix"
    },
    {
      "id": "colons.p-fix-includes",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Remove the wrong colon: \"The menu includes: soup, rice and fruit.\"",
      "fields": [
        {
          "answers": [
            "The menu includes soup, rice and fruit."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "\"The menu includes\" isn't a complete clause.",
      "form": "fix"
    },
    {
      "id": "colons.p-fix-colon-explain",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Replace the comma with the right mark: \"There was only one explanation, someone had taken the key.\"",
      "fields": [
        {
          "answers": [
            "There was only one explanation: someone had taken the key."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The second part explains the first, and a comma alone would be a splice: use a colon.",
      "form": "fix"
    },
    {
      "id": "colons.p-short-test",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain how to check whether a colon is used correctly. [2]",
      "modelAnswer": "Read the part before the colon on its own.\nIf it is a complete sentence (a full main clause), the colon can introduce what follows; if not, the colon is wrong.",
      "form": "short"
    },
    {
      "id": "colons.p-write-packing",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three sentences about preparing for a trip. Use a colon to introduce a list, and another colon to introduce an explanation. [3]",
      "modelAnswer": "Writes three sentences about preparing for a trip.\nUses a colon correctly before a list, after a complete clause.\nUses a colon correctly before an explanation.",
      "form": "writing"
    },
    {
      "id": "colons.p-st-instructions",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the instructions.\n\"You will need: flour, water and salt. Mix them slowly the dough should feel soft.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "colons.p-st-instructions-1",
          "question": "Tap the colon that is wrong.",
          "text": "You will need[:] flour, water and salt.",
          "explanation": "\"You will need\" isn't a complete clause: \"You will need flour, water and salt.\"",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "colons.p-st-instructions-2",
          "question": "Which mark could join \"Mix them slowly\" and \"the dough should feel soft\"?",
          "options": [
            {
              "text": "A hyphen",
              "feedback": "Hyphens join words, not clauses."
            },
            {
              "text": "An ellipsis",
              "feedback": "That would suggest trailing off, not a link."
            },
            {
              "text": "A comma",
              "feedback": "A comma alone would make a comma splice."
            },
            {
              "text": "A semicolon",
              "correct": true,
              "feedback": "Yes. Two related main clauses: Mix them slowly; the dough should feel soft."
            }
          ]
        },
        {
          "kind": "written",
          "id": "colons.p-st-instructions-3",
          "question": "Rewrite the first sentence so that a colon IS correct.",
          "modelAnswer": "A complete clause before the colon, e.g. \"You will need three ingredients: flour, water and salt.\"",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
