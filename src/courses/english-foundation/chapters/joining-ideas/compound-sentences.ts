import type { Topic } from "../../schema";

export const compoundSentences: Topic = {
  id: "compound-sentences",
  title: "Compound sentences",
  summary: "Two main clauses, joined as equals: and, but, or, so, yet, for and nor (FANBOYS) with a comma, or a semicolon, and how each joining word changes the meaning.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"It was raining. We went to the park.\" Two short sentences. Now join them three ways:\n\"It was raining, so we went to the park.\"\n\"It was raining, but we went to the park.\"\n\"It was raining, and we went to the park.\""],
      question: {
        kind: "mcq",
        id: "compound-sentences.hook",
        question: "Which one suggests you went to the park despite the rain?",
        options: [
          { text: "…, but we went to the park.", correct: true, feedback: "Yes. But signals a contrast: the rain didn't stop you." },
          { text: "…, so we went to the park.", feedback: "So signals a result: as if you went because it was raining." },
          { text: "…, and we went to the park.", feedback: "And just adds one fact to another, without showing how they're linked." },
        ],
      },
      after: ["Joining words don't just glue clauses together. They tell the reader how the ideas relate."],
    },
    {
      type: "name-it",
      term: "Compound sentence",
      statement: "A compound sentence joins two (or more) main clauses of equal importance, with a coordinating conjunction (for, and, nor, but, or, yet, so) or a semicolon.",
    },
    {
      type: "chat",
      messages: [
        "The seven coordinating conjunctions are **FANBOYS**: **f**or (because), **a**nd (adds), **n**or (adds a negative), **b**ut (contrast), **o**r (choice), **y**et (surprising contrast), **s**o (result).",
        "Each clause could stand alone as a sentence: \"The shop was closed\" | \"we went home\". That's what makes it compound.",
        "Put a **comma before the conjunction** when it joins two main clauses: \"The shop was closed**,** so we went home.\" (With very short clauses, it can be left out: \"I came and I saw.\")",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "compound-sentences.yet",
        question: "\"She trained every day, ___ she didn't make the team.\" Which joining word fits best?",
        options: [
          { text: "yet", correct: true, feedback: "Yes. Yet shows a surprising contrast: training hard should have got her in. (But also works.)" },
          { text: "so", feedback: "So shows a result. Training every day didn't cause her to miss the team." },
          { text: "or", feedback: "Or offers a choice, which doesn't fit." },
          { text: "for", feedback: "For means because, which doesn't fit." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **semicolon** can join two closely related main clauses without a conjunction: \"The shop was closed; we went home.\" It's like a full stop with a stronger link.",
        "Don't put a semicolon *and* a coordinating conjunction together (\"; but\"), and don't join two main clauses with just a comma. That's a comma splice (Chapter 2.5).",
      ],
    },
    {
      type: "visual",
      visual: "sentence-joiner",
      caption: "Pick two ideas, then try different joining words. Watch the punctuation and the kind of sentence each one makes.",
    },
    {
      type: "trap",
      messages: ["\"The film was long, it was brilliant.\""],
      question: {
        kind: "mcq",
        id: "compound-sentences.splice",
        question: "What's wrong?",
        options: [
          { text: "A comma alone can't join two main clauses", correct: true, feedback: "Yes. Add a conjunction (The film was long, but it was brilliant) or use a semicolon or full stop." },
          { text: "Nothing: the comma shows a pause", feedback: "A pause isn't enough to join two complete sentences: that's a comma splice." },
          { text: "It needs more adjectives", feedback: "The adjectives are fine; the joining is the problem." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Join each pair into a compound sentence that shows the link: (a) I was hungry. I made a sandwich. (b) We could take the bus. We could walk.",
      steps: [
        "(a) Making a sandwich is the result of being hungry: so. \"I was hungry, so I made a sandwich.\"",
        "(b) Two options: or. \"We could take the bus, or we could walk.\"",
        "Check: each half is a complete main clause, with a comma before the conjunction.",
      ],
      answer: "I was hungry, so I made a sandwich. · We could take the bus, or we could walk.",
    },
    {
      type: "explain-it",
      id: "compound-sentences.teach",
      prompt: "Teach it: what makes a sentence compound, and how should it be punctuated?",
      modelAnswer:
        "A compound sentence has two or more main clauses of equal importance, each of which could stand alone. They're joined by a coordinating conjunction (for, and, nor, but, or, yet, so), usually with a comma before it, as in \"It was late, but we kept talking\", or by a semicolon. A comma on its own can't join them.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "compound-sentences.exam-tap",
          question: "Tap the two coordinating conjunctions that join main clauses.",
          text: "The tickets sold out in minutes, [so] the band added a second night, [but] that sold out too.",
          explanation: "So (result) and but (contrast) each join two main clauses.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "compound-sentences.exam-fix",
          question: "Join the two sentences with *but*, punctuated correctly: \"The test was hard. I finished it.\"",
          fields: [{ answers: ["The test was hard, but I finished it."], format: "sentence" }],
          explanation: "Comma before the conjunction, one capital letter, one full stop: The test was hard, but I finished it.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "compound-sentences.exam-which",
          question: "Which is a correctly punctuated compound sentence?",
          options: [
            { text: "The river was high; the bridge was closed.", correct: true, feedback: "Yes. A semicolon can join two related main clauses." },
            { text: "The river was high, the bridge was closed.", feedback: "That's a comma splice: a comma alone can't join main clauses." },
            { text: "The river was high; and the bridge was closed.", feedback: "Use a semicolon or a conjunction (with a comma), not both." },
            { text: "The river was high the bridge was closed.", feedback: "Nothing joins the clauses: a run-on sentence." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Compound sentence", meaning: "Two or more main clauses of equal importance, joined by a coordinating conjunction or a semicolon." },
        { term: "Coordinating conjunctions", meaning: "FANBOYS: for, and, nor, but, or, yet, so." },
      ],
      points: [
        "and adds · but/yet contrast · or gives a choice · so shows a result · for means because · nor adds a negative.",
        "Comma before the conjunction when joining two main clauses.",
        "A semicolon can join two closely related main clauses on its own.",
      ],
      mistakes: ["Don't join main clauses with a comma alone (comma splice).", "Don't use a semicolon and a conjunction together."],
      examTips: ["Choose the conjunction that shows the relationship you mean: but and so say more than and."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "compound-sentences.p-so",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"I was tired, ___ I went to bed early.\"",
      "options": [
        {
          "text": "yet",
          "feedback": "Yet shows a surprising contrast."
        },
        {
          "text": "but",
          "feedback": "But shows contrast, which doesn't fit."
        },
        {
          "text": "or",
          "feedback": "Or offers a choice."
        },
        {
          "text": "so",
          "correct": true,
          "feedback": "Yes. Going to bed is the result of being tired."
        }
      ]
    },
    {
      "id": "compound-sentences.p-semicolon",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is correctly punctuated?",
      "options": [
        {
          "text": "The lights went out; and nobody moved.",
          "feedback": "Use a semicolon or a conjunction, not both."
        },
        {
          "text": "The lights went out, nobody moved.",
          "feedback": "A comma alone can't join main clauses: a comma splice."
        },
        {
          "text": "The lights went out nobody moved.",
          "feedback": "Nothing joins the clauses: a run-on."
        },
        {
          "text": "The lights went out; nobody moved.",
          "correct": true,
          "feedback": "Yes. A semicolon joins two closely linked main clauses."
        }
      ]
    },
    {
      "id": "compound-sentences.p-tap-fanboys",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the coordinating conjunction.",
      "text": "We could watch a film, [or] we could play a game.",
      "explanation": "Or joins two main clauses and offers a choice.",
      "form": "tap"
    },
    {
      "id": "compound-sentences.p-tap-splice",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the comma that creates a comma splice.",
      "text": "The match was close[,] both teams played brilliantly, and the crowd loved it.",
      "explanation": "\"The match was close\" and \"both teams played brilliantly\" are both main clauses, so a comma alone can't join them. The second comma is fine: it comes before and.",
      "form": "tap"
    },
    {
      "id": "compound-sentences.p-sort-kinds",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "What kind of sentence is each one?",
      "columns": [
        "Simple",
        "Compound",
        "Complex"
      ],
      "rows": [
        {
          "label": "The dog slept.",
          "answer": [
            0
          ]
        },
        {
          "label": "The dog slept, and the cat played.",
          "answer": [
            1
          ]
        },
        {
          "label": "The dog slept while the cat played.",
          "answer": [
            2
          ]
        },
        {
          "label": "After lunch, the dog slept.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "One main clause = simple (after lunch is a phrase); two main clauses = compound; main + subordinate = complex.",
      "form": "table"
    },
    {
      "id": "compound-sentences.p-fix-but",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Join with *but*, punctuated correctly: \"The coat was warm. It was too big.\"",
      "fields": [
        {
          "answers": [
            "The coat was warm, but it was too big."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Comma before but: The coat was warm, but it was too big.",
      "form": "fix"
    },
    {
      "id": "compound-sentences.p-short-fanboys",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain what a compound sentence is, with an example. [2]",
      "modelAnswer": "A compound sentence joins two main clauses of equal importance with a coordinating conjunction (and, but, so…) or a semicolon.\nA correct example, e.g. \"It was raining, so we stayed in.\"",
      "form": "short"
    },
    {
      "id": "compound-sentences.p-write-day",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three compound sentences about your day, using a different coordinating conjunction in each. [3]",
      "modelAnswer": "Writes three compound sentences, each joining two main clauses.\nUses three different coordinating conjunctions correctly (e.g. and, but, so).\nPunctuates each correctly, with a comma before the conjunction.",
      "form": "writing"
    },
    {
      "id": "compound-sentences.p-st-picnic",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "Read the passage.\n\"We planned a picnic, but the sky turned grey. We could stay at home, or we could go to the museum. We chose the museum, and it was brilliant.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "compound-sentences.p-st-picnic-1",
          "question": "Tap the three coordinating conjunctions.",
          "text": "We planned a picnic, [but] the sky turned grey. We could stay at home, [or] we could go to the museum. We chose the museum, [and] it was brilliant.",
          "explanation": "But (contrast), or (choice), and (adds).",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "compound-sentences.p-st-picnic-2",
          "question": "What does *but* show in the first sentence?",
          "options": [
            {
              "text": "A time",
              "feedback": "That would be when."
            },
            {
              "text": "A result",
              "feedback": "That would be so."
            },
            {
              "text": "A choice",
              "feedback": "That would be or."
            },
            {
              "text": "A contrast: the plan was spoiled",
              "correct": true,
              "feedback": "Yes. The grey sky works against the picnic plan."
            }
          ]
        },
        {
          "kind": "written",
          "id": "compound-sentences.p-st-picnic-3",
          "question": "Explain why there is a comma before each conjunction.",
          "modelAnswer": "Each conjunction joins two main clauses (each could be a sentence).\nWhen a coordinating conjunction joins two main clauses, a comma usually goes before it.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
