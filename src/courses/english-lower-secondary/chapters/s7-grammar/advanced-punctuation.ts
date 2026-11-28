import type { Topic } from "../../schema";

export const advancedPunctuation: Topic = {
  id: "advanced-punctuation",
  title: "Ellipses, colons, semicolons, dashes and hyphens",
  summary: "Punctuation for effect and precision: ellipses for suspense or missing words, colons to introduce, semicolons to link and separate lists, dashes for drama and asides, and hyphens to join words.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"I opened the box and found a note.\"\n(b) \"I opened the box and found… a note.\"\n(c) \"I opened the box and found it: a note.\""],
      question: {
        kind: "mcq",
        id: "advanced-punctuation.hook",
        question: "What do the ellipsis and colon add?",
        options: [
          { text: "A pause that builds suspense, and a reveal after a build-up", correct: true, feedback: "Yes. Same words, different rhythm and effect." },
          { text: "Nothing: they're decoration", feedback: "They change how the sentence is read." },
          { text: "They make it a question", feedback: "Neither is a question mark." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Ellipsis (…):** a pause, suspense or a trailing thought (*I thought I heard…*), or words left out of a quotation.",
        "**Colon (:)** introduces: a list, an explanation, or a dramatic reveal. What comes before it must be a complete sentence. *She had one goal: to win.*",
        "**Semicolon (;)** joins two closely linked main clauses (*It was late; the streets were empty.*) and separates list items that already contain commas.",
      ],
    },
    {
      type: "name-it",
      term: "Punctuation for effect",
      statement: "Ellipses show a pause or omission; colons introduce a list, explanation or reveal after a complete clause; semicolons link related main clauses or separate complex list items; dashes add drama or an aside; hyphens join words into one idea (well-known, re-enter).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "advanced-punctuation.semicolon",
        question: "Which sentence uses a semicolon correctly?",
        options: [
          { text: "The trip was cancelled; the coach had broken down.", correct: true, feedback: "Yes. Two main clauses, closely linked." },
          { text: "The trip was; cancelled because of the coach.", feedback: "A semicolon can't split a clause in half." },
          { text: "Because the coach broke down; the trip was cancelled.", feedback: "Because the coach broke down can't stand alone, so use a comma." },
          { text: "We need; pens, paper and glue.", feedback: "A list is introduced with a colon, and only after a complete clause." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Dashes (–):** a single dash adds a dramatic afterthought (*There was only one suspect – her brother.*). A pair works like brackets but is more noticeable (*The house – empty for years – was finally sold.*).",
        "**Hyphens (-)** are shorter and join words: compound adjectives before a noun (*a well-known writer*, *a ten-year-old girl*) and some prefixes (*re-enter*, *ex-champion*). A hyphen can change meaning: *re-cover* vs *recover*.",
      ],
    },
    {
      type: "trap",
      messages: ["\"I bought: apples, bread and milk.\""],
      question: {
        kind: "mcq",
        id: "advanced-punctuation.colon-trap",
        question: "What's wrong?",
        options: [
          { text: "The words before the colon must be a complete sentence: \"I bought three things: …\" or remove the colon", correct: true, feedback: "Yes. \"I bought\" isn't complete on its own." },
          { text: "Nothing", feedback: "A colon needs a complete clause before it." },
          { text: "It needs a semicolon", feedback: "A semicolon would be wrong too." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Punctuate for effect: \"There was one problem nobody had the key\" and \"We visited Paris France Rome Italy and Berlin Germany\".",
      steps: [
        "The first has a build-up and a reveal: use a colon (or a dash for more drama).",
        "The second is a list whose items contain commas: separate the items with semicolons.",
      ],
      answer: "There was one problem: nobody had the key.\nWe visited Paris, France; Rome, Italy; and Berlin, Germany.",
    },
    {
      type: "explain-it",
      id: "advanced-punctuation.teach",
      prompt: "Teach it: explain the difference between a colon and a semicolon.",
      modelAnswer:
        "A colon introduces something: a list, an explanation or a reveal, and the words before it must form a complete sentence, as in 'She had one goal: to win'. A semicolon links two main clauses that are closely related and of equal weight, as in 'It was late; the streets were empty', and it can also separate list items that already contain commas.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "advanced-punctuation.exam-sort",
          question: "Which mark is missing at the ___?",
          columns: ["Colon", "Semicolon", "Hyphen", "Ellipsis"],
          rows: [
            { label: "I've packed everything I need___ a torch, a map and water.", answer: [0] },
            { label: "a world___famous chef", answer: [2] },
            { label: "The rain stopped___ the sun came out.", answer: [1] },
            { label: "Slowly, the door creaked open___", answer: [3] },
          ],
          explanation: "Colon introduces a list; hyphen joins a compound adjective; semicolon links two main clauses; ellipsis trails off for suspense.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "advanced-punctuation.exam-fix",
          question: "Add a colon to introduce the explanation: \"He was late for one reason he had missed the bus.\"",
          fields: [{ answers: ["He was late for one reason: he had missed the bus."], format: "sentence" }],
          explanation: "The colon introduces the explanation after a complete clause.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "advanced-punctuation.exam-tap",
          question: "Tap the wrongly used punctuation mark.",
          text: "Although it was raining[;] we played outside.",
          explanation: "Although it was raining is a subordinate clause, so it needs a comma, not a semicolon.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Ellipsis", meaning: "Three dots showing a pause, trailing thought or missing words." },
        { term: "Colon", meaning: "Introduces a list, explanation or reveal after a complete clause." },
        { term: "Semicolon", meaning: "Links two related main clauses; separates complex list items." },
      ],
      points: [
        "Dash: dramatic afterthought; a pair = a noticeable aside.",
        "Hyphen: joins compound adjectives (well-known) and some prefixes (re-enter).",
        "Semicolon: both sides must be able to stand alone.",
      ],
      mistakes: ["Don't use a colon after an incomplete clause (I bought:).", "Don't use a semicolon after a subordinate clause."],
      examTips: ["One well-placed colon or semicolon shows control; don't scatter them everywhere."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "advanced-punctuation.p-colon",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does a colon usually do?",
      "options": [
        {
          "text": "Shows possession",
          "feedback": "That's an apostrophe."
        },
        {
          "text": "Introduces a list, explanation or reveal",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Joins a prefix to a word",
          "feedback": "That's a hyphen."
        },
        {
          "text": "Ends a question",
          "feedback": "That's a question mark."
        }
      ]
    },
    {
      "id": "advanced-punctuation.p-semi",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence uses a semicolon correctly?",
      "options": [
        {
          "text": "The bell rang; everyone rushed out.",
          "correct": true,
          "feedback": "Yes. Two linked main clauses."
        },
        {
          "text": "When the bell rang; everyone rushed out.",
          "feedback": "A subordinate clause needs a comma."
        },
        {
          "text": "I need; pens and paper.",
          "feedback": "Not a complete clause before it."
        },
        {
          "text": "The bell; rang loudly.",
          "feedback": "It splits a clause."
        }
      ]
    },
    {
      "id": "advanced-punctuation.p-tap-hyphen",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that needs a hyphen.",
      "text": "She is a [well known] author of children's books.",
      "explanation": "A well-known author: a compound adjective before a noun.",
      "form": "tap"
    },
    {
      "id": "advanced-punctuation.p-sort-marks",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which mark fits the gap ___?",
      "columns": [
        "Colon",
        "Semicolon",
        "Dash",
        "Ellipsis"
      ],
      "rows": [
        {
          "label": "There was only one person who knew the truth ___ the gardener.",
          "answer": [
            2
          ]
        },
        {
          "label": "I waited and waited ___",
          "answer": [
            3
          ]
        },
        {
          "label": "She packed three things ___ a torch, a map and a blanket.",
          "answer": [
            0
          ]
        },
        {
          "label": "It was cold; the wind howled ___ the snow kept falling.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Dash for a dramatic afterthought; ellipsis to trail off; colon for a list; semicolon to link main clauses.",
      "form": "table"
    },
    {
      "id": "advanced-punctuation.p-fix-semicolon",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join the two sentences with a semicolon: \"The match was cancelled. The pitch was flooded.\"",
      "fields": [
        {
          "answers": [
            "The match was cancelled; the pitch was flooded."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Two closely linked main clauses.",
      "form": "fix"
    },
    {
      "id": "advanced-punctuation.p-short-colon-semi",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between a colon and a semicolon, with an example of each. [3]",
      "modelAnswer": "A colon introduces a list, explanation or reveal after a complete clause.\nA semicolon links two closely related main clauses of equal weight.\nCorrect examples of both, e.g. \"She had one goal: to win.\" and \"It was late; the streets were empty.\"",
      "form": "short"
    },
    {
      "id": "advanced-punctuation.p-write-punctuation",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short paragraph (4–5 sentences) about a surprise, using a colon, a semicolon, a dash and an ellipsis correctly. [5]",
      "modelAnswer": "Uses a colon correctly after a complete clause.\nUses a semicolon correctly between two main clauses.\nUses a dash for an afterthought or aside.\nUses an ellipsis for a pause or suspense.\nThe paragraph is coherent and builds to the surprise.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
