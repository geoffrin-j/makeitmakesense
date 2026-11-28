import type { Topic } from "../../schema";

export const runOns: Topic = {
  id: "run-ons",
  title: "Run-on sentences and comma splices",
  summary: "Two sentences jammed together with nothing (a run-on) or only a comma (a comma splice), and four ways to fix them: full stop, conjunction, semicolon, or subordination.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"I love football, I play every weekend.\""],
      question: {
        kind: "mcq",
        id: "run-ons.hook",
        question: "What's wrong?",
        options: [
          { text: "Two complete sentences are joined by only a comma", correct: true, feedback: "Yes. That's a comma splice, one of the most common mistakes in student writing." },
          { text: "It's too short", feedback: "Length isn't the issue: it's how the two clauses are joined." },
          { text: "Nothing", feedback: "\"I love football\" and \"I play every weekend\" are each complete. A comma alone can't join them." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Run-on and comma splice",
      statement: "A run-on sentence joins two main clauses with no punctuation or conjunction. A comma splice joins them with only a comma. Both need fixing.",
    },
    {
      type: "chat",
      messages: [
        "Four fixes for \"I love football, I play every weekend\":\n1 **Full stop:** I love football. I play every weekend.\n2 **Comma + conjunction:** I love football, so I play every weekend.\n3 **Semicolon:** I love football; I play every weekend.\n4 **Subordinate clause:** Because I love football, I play every weekend.",
        "Choose the fix that shows the relationship you mean. Fixes 2 and 4 also tell the reader how the ideas connect.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "run-ons.however",
        question: "\"The test was hard, however, I passed.\" How should it be fixed?",
        options: [
          { text: "The test was hard; however, I passed.", correct: true, feedback: "Yes. However isn't a conjunction, so it can't join clauses with a comma. Use a semicolon (or full stop) before it." },
          { text: "It's correct already", feedback: "However is an adverb, not a joining word, so this is still a comma splice." },
          { text: "The test was hard however I passed.", feedback: "Removing commas makes it a run-on." },
          { text: "The test was hard, however I passed.", feedback: "Still a comma splice: however can't join clauses." },
        ],
      },
      after: ["Words like however, therefore, also, then and moreover feel like joining words but aren't. Before them, use a full stop or a semicolon."],
    },
    {
      type: "trap",
      messages: ["\"I opened the box and inside was a kitten.\""],
      question: {
        kind: "mcq",
        id: "run-ons.not-runon",
        question: "Is this a run-on?",
        options: [
          { text: "No: and properly joins the two clauses", correct: true, feedback: "Yes. A coordinating conjunction joins them, so it's a correct compound sentence (short clauses can skip the comma)." },
          { text: "Yes: it's two sentences", feedback: "Two clauses joined by and is fine. A run-on has no conjunction or punctuation at all." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Fix the run-ons in two different ways: \"The power went out we lit candles it was quite fun.\"",
      steps: [
        "Find the main clauses: the power went out | we lit candles | it was quite fun.",
        "Show cause with a conjunction: \"The power went out, so we lit candles.\"",
        "Make the last one a separate sentence, or join it with a semicolon: \"It was quite fun.\" / \"; it was quite fun.\"",
      ],
      answer: "The power went out, so we lit candles. It was quite fun.",
    },
    {
      type: "explain-it",
      id: "run-ons.teach",
      prompt: "Teach it: what is a comma splice, and what are three ways to fix one?",
      modelAnswer:
        "A comma splice is when two main clauses, each of which could be a sentence, are joined with only a comma, like \"It was late, we went home.\" You can fix it with a full stop (It was late. We went home.), with a comma and a coordinating conjunction (It was late, so we went home.), or with a semicolon (It was late; we went home.). You could also make one clause subordinate: Because it was late, we went home.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "run-ons.exam-fix",
          question: "Fix the comma splice using *but*: \"The food was cold, the service was friendly.\"",
          fields: [{ answers: ["The food was cold, but the service was friendly."], format: "sentence" }],
          explanation: "Add a coordinating conjunction after the comma: The food was cold, but the service was friendly.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "run-ons.exam-tap",
          question: "Tap the comma that creates a comma splice.",
          text: "After dinner, we cleared the table[,] then we played cards, which was fun.",
          explanation: "\"We cleared the table\" and \"then we played cards\" are both main clauses; then isn't a conjunction. Use a full stop or semicolon, or add and. The other commas are correct.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "run-ons.exam-sort",
          question: "Correct, run-on or comma splice?",
          columns: ["Correct", "Run-on", "Comma splice"],
          rows: [
            { label: "It snowed all night the roads were closed.", answer: [1] },
            { label: "It snowed all night, the roads were closed.", answer: [2] },
            { label: "It snowed all night, so the roads were closed.", answer: [0] },
            { label: "It snowed all night; the roads were closed.", answer: [0] },
          ],
          explanation: "No join = run-on; comma only = comma splice; comma + so or a semicolon = correct.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Run-on sentence", meaning: "Two main clauses with nothing joining them." },
        { term: "Comma splice", meaning: "Two main clauses joined only by a comma." },
      ],
      points: [
        "Fixes: full stop · comma + FANBOYS · semicolon · make one clause subordinate.",
        "However, therefore, then, also, moreover are not conjunctions: put a full stop or semicolon before them.",
      ],
      mistakes: ["Don't join main clauses with just a comma.", "Don't write \", however,\" between two main clauses."],
      examTips: ["Comma splices are among the most common accuracy errors in exam writing: check every comma that has a full clause on both sides."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "run-ons.p-splice",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence is a comma splice?",
      "options": [
        {
          "text": "It was cold, we lit a fire.",
          "correct": true,
          "feedback": "Yes. Two main clauses joined only by a comma."
        },
        {
          "text": "It was cold; we lit a fire.",
          "feedback": "Semicolon: correct."
        },
        {
          "text": "Because it was cold, we lit a fire.",
          "feedback": "Subordinate clause + main clause: correct."
        },
        {
          "text": "It was cold, so we lit a fire.",
          "feedback": "Comma + so: correct."
        }
      ]
    },
    {
      "id": "run-ons.p-however",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is punctuated correctly?",
      "options": [
        {
          "text": "We trained hard; however, we lost.",
          "correct": true,
          "feedback": "Yes. However isn't a conjunction, so it follows a semicolon (or a full stop)."
        },
        {
          "text": "We trained hard, however we lost.",
          "feedback": "Still a comma splice."
        },
        {
          "text": "We trained hard, however, we lost.",
          "feedback": "Comma splice: however can't join clauses."
        },
        {
          "text": "We trained hard however we lost.",
          "feedback": "Run-on: nothing joins the clauses."
        }
      ]
    },
    {
      "id": "run-ons.p-tap-splice",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the comma that creates a comma splice.",
      "text": "The film ended late[,] we had to get a taxi home.",
      "explanation": "Both sides are main clauses. Fix with so, a full stop or a semicolon.",
      "form": "tap"
    },
    {
      "id": "run-ons.p-sort-errors",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "Correct, run-on or comma splice?",
      "columns": [
        "Correct",
        "Run-on",
        "Comma splice"
      ],
      "rows": [
        {
          "label": "I was hungry I ate an apple.",
          "answer": [
            1
          ]
        },
        {
          "label": "I was hungry, I ate an apple.",
          "answer": [
            2
          ]
        },
        {
          "label": "I was hungry, so I ate an apple.",
          "answer": [
            0
          ]
        },
        {
          "label": "Being hungry, I ate an apple.",
          "answer": [
            0
          ]
        },
        {
          "label": "I was hungry; therefore, I ate an apple.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "No join = run-on; comma only = splice; comma + so, a participle phrase, or a semicolon before therefore = correct.",
      "form": "table"
    },
    {
      "id": "run-ons.p-fix-so",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Fix the comma splice using *so*: \"The library was closed, we studied at home.\"",
      "fields": [
        {
          "answers": [
            "The library was closed, so we studied at home."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Add so after the comma.",
      "form": "fix"
    },
    {
      "id": "run-ons.p-fix-semicolon",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Fix the run-on with a semicolon and *therefore*: \"The road was blocked we took a different route.\"",
      "fields": [
        {
          "answers": [
            "The road was blocked; therefore, we took a different route."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Semicolon before therefore, comma after it.",
      "form": "fix"
    },
    {
      "id": "run-ons.p-short-ways",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two different ways to fix the comma splice \"It was late, we went home.\" [2]",
      "modelAnswer": "One correct fix, e.g. a full stop: It was late. We went home.\nA second, different correct fix, e.g. a conjunction (It was late, so we went home) or a semicolon (It was late; we went home).",
      "form": "short"
    },
    {
      "id": "run-ons.p-write-fix",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Rewrite this paragraph correctly, fixing every run-on and comma splice: \"The festival was amazing, there were bands everywhere we danced all night the food was great, I want to go again.\" [4]",
      "modelAnswer": "Fixes the comma splice after amazing (full stop, conjunction or semicolon).\nFixes the run-ons (e.g. after everywhere and after night).\nFixes the comma splice after great.\nThe rewritten paragraph keeps the meaning and every sentence is complete.",
      "form": "writing"
    },
    {
      "id": "run-ons.p-st-email",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the email.\n\"The trip is on Friday, we leave at eight. Bring a packed lunch, the café will be closed. It might rain bring a coat.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "run-ons.p-st-email-1",
          "question": "Is each part a comma splice or a run-on?",
          "columns": [
            "Comma splice",
            "Run-on"
          ],
          "rows": [
            {
              "label": "The trip is on Friday, we leave at eight.",
              "answer": [
                0
              ]
            },
            {
              "label": "Bring a packed lunch, the café will be closed.",
              "answer": [
                0
              ]
            },
            {
              "label": "It might rain bring a coat.",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "The first two join main clauses with only a comma; the last has no join at all.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "run-ons.p-st-email-2",
          "question": "Rewrite the second sentence using *because*.",
          "modelAnswer": "Bring a packed lunch because the café will be closed.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "run-ons.p-st-email-3",
          "question": "Fix the last sentence in two different ways.",
          "modelAnswer": "One correct fix, e.g. It might rain, so bring a coat.\nA second, different fix, e.g. It might rain. Bring a coat. (or a semicolon)",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
