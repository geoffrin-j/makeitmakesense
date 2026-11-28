import type { Topic } from "../../schema";

export const semicolons: Topic = {
  id: "semicolons",
  title: "Semicolons",
  summary: "Stronger than a comma, softer than a full stop: joining closely related main clauses, before however and therefore, and separating list items that already contain commas.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["\"The sun came out. The snow began to melt.\" / \"The sun came out; the snow began to melt.\""],
      question: {
        kind: "mcq",
        id: "semicolons.hook",
        question: "What does the semicolon suggest that the full stop doesn't?",
        options: [
          { text: "That the two ideas are closely linked", correct: true, feedback: "Yes. A semicolon keeps two main clauses in one sentence, signalling a close connection (here, cause and effect)." },
          { text: "That the second idea is a list", feedback: "Semicolons can separate list items, but here they join two related clauses." },
          { text: "Nothing: they're identical", feedback: "Both are correct, but the semicolon ties the ideas more tightly." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Semicolon",
      statement: "A semicolon (;) joins two closely related main clauses without a conjunction, and separates items in a list when the items already contain commas.",
    },
    {
      type: "chat",
      messages: [
        "**Joining main clauses:** each side must be a complete sentence. \"Some people love the city; others prefer the countryside.\" Lower case after it.",
        "**Before however, therefore, meanwhile, otherwise:** these aren't conjunctions, so they need a semicolon (or full stop) before them and a comma after: \"It was raining; however, the match went ahead.\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "semicolons.check",
        question: "Which uses a semicolon correctly?",
        options: [
          { text: "I wanted to stay; my parents wanted to leave.", correct: true, feedback: "Yes. Two complete, related main clauses." },
          { text: "I wanted to stay; because I was having fun.", feedback: "The second part isn't a main clause (it starts with because). Use no punctuation: I wanted to stay because…" },
          { text: "I wanted; to stay at the party.", feedback: "Neither side works as a complete sentence." },
          { text: "Although I wanted to stay; we left.", feedback: "The first part is a subordinate clause: use a comma." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Complex lists:** when list items already contain commas, semicolons separate the items so the reader isn't lost:",
        "\"The tour visited Lagos, Nigeria; Accra, Ghana; and Nairobi, Kenya.\" Without semicolons, it could look like six places.",
      ],
    },
    {
      type: "trap",
      messages: ["\"We had trained all season; and we were ready.\""],
      question: {
        kind: "mcq",
        id: "semicolons.and",
        question: "What's wrong?",
        options: [
          { text: "A semicolon replaces the conjunction: use one or the other", correct: true, feedback: "Yes. Either \"We had trained all season; we were ready.\" or \"We had trained all season, and we were ready.\"" },
          { text: "Nothing", feedback: "With and, use a comma. The semicolon already does the joining." },
          { text: "The semicolon should be after and", feedback: "That would still double up the joining." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Punctuate with semicolons: \"Speakers came from Lima Peru Cairo Egypt and Hanoi Vietnam.\"",
      steps: [
        "Each item is a city plus its country, joined by a comma: Lima, Peru.",
        "Because the items contain commas, separate the items with semicolons.",
        "Keep and before the last item, after a semicolon.",
      ],
      answer: "Speakers came from Lima, Peru; Cairo, Egypt; and Hanoi, Vietnam.",
    },
    {
      type: "explain-it",
      id: "semicolons.teach",
      prompt: "Teach it: what's the test for using a semicolon to join two parts of a sentence?",
      modelAnswer:
        "Check that both parts are complete main clauses, so each could stand as a sentence on its own, and that the ideas are closely related. If either part is a subordinate clause or a phrase, a semicolon is wrong. Also, don't use a conjunction like and or but with it: the semicolon does the joining.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "semicolons.exam-fix",
          question: "Correct the punctuation: \"The shop was busy, however, we found a quiet corner.\"",
          fields: [{ answers: ["The shop was busy; however, we found a quiet corner.", "The shop was busy. However, we found a quiet corner."], format: "sentence" }],
          explanation: "However can't join clauses with a comma: use a semicolon (or full stop) before it.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "semicolons.exam-sort",
          question: "Is the semicolon used correctly?",
          columns: ["Correct", "Wrong"],
          rows: [
            { label: "It was late; the streets were empty.", answer: [0] },
            { label: "It was late; but we kept walking.", answer: [1] },
            { label: "Because it was late; we took a taxi.", answer: [1] },
            { label: "We were tired; therefore, we slept early.", answer: [0] },
          ],
          explanation: "Two main clauses, or a main clause + therefore: correct. With but, or after a subordinate clause: wrong.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "semicolons.exam-tap",
          question: "Tap the semicolon that is used wrongly.",
          text: "Some students walk to school; others take the bus. Many cycle[;] because it's quicker.",
          explanation: "\"Because it's quicker\" is a subordinate clause, not a main clause, so no semicolon. The first semicolon joins two main clauses correctly.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Semicolon", meaning: "Joins two closely related main clauses, or separates list items that contain commas." }],
      points: [
        "Both sides must be main clauses; lower case after the semicolon.",
        "Before however, therefore, meanwhile: ; however, …",
        "Complex lists: Lagos, Nigeria; Accra, Ghana; and Nairobi, Kenya.",
      ],
      mistakes: ["Don't use a semicolon with and/but/so.", "Don't put a semicolon after a subordinate clause or before a phrase."],
      examTips: ["One well-placed semicolon shows control; several in a paragraph look forced."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "semicolons.p-join",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which uses a semicolon correctly?",
      "options": [
        {
          "text": "The rain stopped; so the children ran outside.",
          "feedback": "Don't use a semicolon with so."
        },
        {
          "text": "The rain stopped; the children ran outside.",
          "correct": true,
          "feedback": "Yes. Two complete, related main clauses."
        },
        {
          "text": "When the rain stopped; the children ran outside.",
          "feedback": "The first part is subordinate: use a comma."
        },
        {
          "text": "The rain; stopped and the children ran outside.",
          "feedback": "Neither side is complete."
        }
      ]
    },
    {
      "id": "semicolons.p-complex-list",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which list is punctuated best?",
      "options": [
        {
          "text": "We visited Paris, France; Rome, Italy; and Madrid, Spain.",
          "correct": true,
          "feedback": "Yes. Semicolons separate items that already contain commas."
        },
        {
          "text": "We visited Paris; France, Rome; Italy and Madrid; Spain.",
          "feedback": "The semicolons are in the wrong places."
        },
        {
          "text": "We visited Paris, France, Rome, Italy, and Madrid, Spain.",
          "feedback": "With only commas, it could read as six places."
        },
        {
          "text": "We visited: Paris France Rome Italy Madrid Spain.",
          "feedback": "No colon after visited, and the items need separating."
        }
      ]
    },
    {
      "id": "semicolons.p-tap-semi",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the semicolon that is used wrongly.",
      "text": "Lena trained every morning; she won the race. She was thrilled[;] although she was exhausted.",
      "explanation": "\"although she was exhausted\" is a subordinate clause, so use a comma. The first semicolon joins two main clauses correctly.",
      "form": "tap"
    },
    {
      "id": "semicolons.p-sort-correct",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "Correct or incorrect?",
      "columns": [
        "Correct",
        "Incorrect"
      ],
      "rows": [
        {
          "label": "I was late; however, nobody noticed.",
          "answer": [
            0
          ]
        },
        {
          "label": "I was late, however, nobody noticed.",
          "answer": [
            1
          ]
        },
        {
          "label": "The plan includes: a map and a compass.",
          "answer": [
            1
          ]
        },
        {
          "label": "There was one rule: no phones.",
          "answer": [
            0
          ]
        },
        {
          "label": "We had to re-cover the sofa with new fabric.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "; however, is right; , however, is a comma splice. A colon after includes is wrong; after a complete clause it's right. Re-cover (new cover) needs its hyphen.",
      "form": "table"
    },
    {
      "id": "semicolons.p-fix-however",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Correct the punctuation: \"The tickets were expensive, however, the show was worth it.\"",
      "fields": [
        {
          "answers": [
            "The tickets were expensive; however, the show was worth it."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "The tickets were expensive. However, the show was worth it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "However can't join clauses with a comma: use a semicolon or full stop before it.",
      "form": "fix"
    },
    {
      "id": "semicolons.p-fix-list",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Add semicolons: \"The finalists came from Lima, Peru, Cairo, Egypt and Osaka, Japan.\"",
      "fields": [
        {
          "answers": [
            "The finalists came from Lima, Peru; Cairo, Egypt; and Osaka, Japan."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "The finalists came from Lima, Peru; Cairo, Egypt and Osaka, Japan."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Semicolons separate items that contain commas.",
      "form": "fix"
    },
    {
      "id": "semicolons.p-st-story",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extract.\n\"The house was silent, nobody had lived there for years. Mara pushed the door open… and froze. On the table were three things: a candle, a key and a letter with her name on it.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "semicolons.p-st-story-1",
          "question": "Tap the comma that creates a comma splice.",
          "text": "The house was silent[,] nobody had lived there for years.",
          "explanation": "Two main clauses can't be joined by a comma alone: use a semicolon (The house was silent; nobody had lived there for years) or a colon.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "semicolons.p-st-story-2",
          "question": "What effect does the ellipsis in \"pushed the door open… and froze\" have?",
          "options": [
            {
              "text": "It shows words were left out of a quotation",
              "feedback": "It's narrative, not a quotation."
            },
            {
              "text": "It ends a list",
              "feedback": "Nothing is listed there."
            },
            {
              "text": "It shows she is speaking",
              "feedback": "No one speaks."
            },
            {
              "text": "It creates a pause that builds suspense before her reaction",
              "correct": true,
              "feedback": "Yes. The reader waits, just as Mara stops."
            }
          ]
        },
        {
          "kind": "written",
          "id": "semicolons.p-st-story-3",
          "question": "Explain why the colon in the last sentence is correct.",
          "modelAnswer": "\"On the table were three things\" is a complete clause.\nThe colon introduces the list of the three things (a candle, a key and a letter).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "semicolons.p-st-story-4",
          "question": "Suggest how a dash could make the ending more dramatic, and rewrite the last part.",
          "modelAnswer": "A single dash before the final detail creates a dramatic pause that emphasises the surprise.\nA rewrite such as \"…a candle, a key and a letter – with her name on it.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
