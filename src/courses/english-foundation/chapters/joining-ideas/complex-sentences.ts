import type { Topic } from "../../schema";

export const complexSentences: Topic = {
  id: "complex-sentences",
  title: "Complex sentences",
  summary: "A main clause plus a subordinate one: because, although, when, if, unless, until. How they show cause, contrast, time and condition, and where the comma goes.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"We stayed inside. It was raining.\""],
      question: {
        kind: "mcq",
        id: "complex-sentences.hook",
        question: "Which version makes the link between the two clearest?",
        options: [
          { text: "We stayed inside because it was raining.", correct: true, feedback: "Yes. Because makes the rain the reason: the second idea depends on the first." },
          { text: "We stayed inside and it was raining.", feedback: "And just puts the facts side by side; it doesn't say one caused the other." },
          { text: "We stayed inside, it was raining.", feedback: "That's a comma splice, and it still doesn't show the link." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Complex sentence",
      statement: "A complex sentence has a main clause and at least one subordinate clause. The subordinate clause starts with a subordinating conjunction (because, although, when, if, unless…) and can't stand alone.",
    },
    {
      type: "chat",
      messages: [
        "Subordinating conjunctions show exactly how ideas connect:\n**Cause:** because, since, as · **Contrast:** although, though, even though, while, whereas · **Time:** when, while, before, after, until, as soon as · **Condition:** if, unless, as long as",
        "That's why complex sentences are so useful in explaining and arguing: they show reasons, conditions and contrasts in a single sentence.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "complex-sentences.unless",
        question: "\"You won't improve ___ you practise.\"",
        options: [
          { text: "unless", correct: true, feedback: "Yes. Unless means if not: you won't improve if you don't practise." },
          { text: "because", feedback: "That would mean practising stops you improving." },
          { text: "although", feedback: "Although shows contrast, which doesn't fit." },
          { text: "after", feedback: "After is about time; the sentence is about a condition." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The subordinate clause can go **after** the main clause or **before** it.",
        "If it comes **first**, put a comma after it: \"**Although** it was late**,** we kept talking.\" If it comes **second**, usually no comma: \"We kept talking **although** it was late.\"",
        "Starting with the subordinate clause builds suspense: the reader waits for the main point. \"As soon as the door opened, the dog ran out.\"",
        "A **compound-complex** sentence combines both kinds: at least two main clauses plus a subordinate clause. \"**When the bell rang**, we packed our bags, **and** the teacher wished us luck.\" It lets a writer link several ideas in one controlled sentence.",
      ],
    },
    {
      type: "trap",
      messages: ["\"Because the bus was late.\""],
      question: {
        kind: "mcq",
        id: "complex-sentences.fragment",
        question: "Is this a complete sentence?",
        options: [
          { text: "No: it's a subordinate clause with no main clause", correct: true, feedback: "Yes. Because… what happened? Add a main clause: \"Because the bus was late, we missed the start.\"" },
          { text: "Yes: it has a subject and verb", feedback: "It does, but because makes it depend on a main clause that isn't there." },
          { text: "Yes, if it's a short answer in speech", feedback: "In conversation, maybe. In written English it needs a main clause." },
        ],
      },
    },
    {
      type: "visual",
      visual: "sentence-joiner",
      caption: "Try the subordinating conjunctions, and see where the comma goes when the subordinate clause comes first.",
    },
    {
      type: "worked",
      problem: "Combine into one complex sentence that starts with the subordinate clause: \"The match was cancelled. The pitch was flooded.\"",
      steps: [
        "Which is the reason? The pitch was flooded, so it takes because (or as, since).",
        "Put the subordinate clause first: \"Because the pitch was flooded\".",
        "Add a comma, then the main clause: \"…, the match was cancelled.\"",
      ],
      answer: "Because the pitch was flooded, the match was cancelled.",
    },
    {
      type: "explain-it",
      id: "complex-sentences.teach",
      prompt: "Teach it: how is a complex sentence different from a compound sentence? Give an example of each.",
      modelAnswer:
        "A compound sentence joins two main clauses of equal importance with a coordinating conjunction such as and, but or so: \"It was cold, so I wore a coat.\" A complex sentence has a main clause and a subordinate clause that can't stand alone, joined by a subordinating conjunction such as because, although or when: \"I wore a coat because it was cold.\"",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "complex-sentences.exam-fix",
          question: "Add the missing comma: \"When the music started everyone got up to dance.\"",
          fields: [{ answers: ["When the music started, everyone got up to dance."], format: "sentence" }],
          explanation: "The subordinate clause comes first, so it needs a comma after it.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "complex-sentences.exam-sort",
          question: "What does each subordinating conjunction show?",
          columns: ["Cause", "Contrast", "Time", "Condition"],
          rows: [
            { label: "because", answer: [0] },
            { label: "although", answer: [1] },
            { label: "until", answer: [2] },
            { label: "unless", answer: [3] },
          ],
          explanation: "Because gives a reason; although a contrast; until a time; unless a condition (if not).",
        },
        {
          format: "tap",
          kind: "tap",
          id: "complex-sentences.exam-tap",
          question: "Tap the two subordinating conjunctions.",
          text: "[Although] the hike was tiring, we kept going [until] we reached the top.",
          explanation: "Although (contrast) and until (time) each start a subordinate clause.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Complex sentence", meaning: "A main clause + at least one subordinate clause." },
        { term: "Subordinating conjunction", meaning: "Starts a subordinate clause: because, although, when, if, unless, until, while, since…" },
        { term: "Compound-complex sentence", meaning: "Two or more main clauses plus at least one subordinate clause (When it rained, we stayed in and we played cards)." },
      ],
      points: [
        "Cause: because, since, as. Contrast: although, even though, whereas. Time: when, while, before, after, until. Condition: if, unless.",
        "Subordinate clause first → comma after it. Second → usually no comma.",
        "Complex sentences show how ideas connect: ideal for explaining and arguing.",
      ],
      mistakes: ["Don't write a subordinate clause alone as a sentence (Because the bus was late.)."],
      examTips: ["Starting with \"Although…\" or \"Because…\" varies your sentences and shows control: examiners reward it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "complex-sentences.p-because",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a complex sentence?",
      "options": [
        {
          "text": "We left early, and the road was busy.",
          "feedback": "Two main clauses joined by and: compound."
        },
        {
          "text": "We left early because the road was busy.",
          "correct": true,
          "feedback": "Yes. A main clause plus a subordinate clause (because…)."
        },
        {
          "text": "We left early.",
          "feedback": "One main clause: simple."
        },
        {
          "text": "The road was busy; we left early.",
          "feedback": "Two main clauses joined by a semicolon: compound."
        }
      ]
    },
    {
      "id": "complex-sentences.p-comma",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is punctuated correctly?",
      "options": [
        {
          "text": "If, it rains we will stay inside.",
          "feedback": "The comma goes after the whole clause, not after if."
        },
        {
          "text": "If it rains we will stay inside.",
          "feedback": "When the if clause comes first, put a comma after it."
        },
        {
          "text": "We will stay inside, if, it rains.",
          "feedback": "No commas are needed when the main clause comes first."
        },
        {
          "text": "If it rains, we will stay inside.",
          "correct": true,
          "feedback": "Yes. The subordinate clause comes first, so a comma follows it."
        }
      ]
    },
    {
      "id": "complex-sentences.p-tap-sub",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two subordinating conjunctions.",
      "text": "[While] Mum was cooking, I set the table [because] guests were coming.",
      "explanation": "While (time) and because (cause) each start a subordinate clause.",
      "form": "tap"
    },
    {
      "id": "complex-sentences.p-fix-comma",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add the missing comma: \"Although we were late we still got seats.\"",
      "fields": [
        {
          "answers": [
            "Although we were late, we still got seats."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The subordinate clause comes first, so a comma after it.",
      "form": "fix"
    },
    {
      "id": "complex-sentences.p-fix-fragment",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a complete sentence by adding a main clause after it: \"Because the shop was closed.\"",
      "fields": [
        {
          "answers": [
            "Because the shop was closed, we went home.",
            "Because the shop was closed, we went to another one.",
            "Because the shop was closed, we couldn't buy any milk.",
            "Because the shop was closed, we went to the market."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A subordinate clause needs a main clause, e.g. \"Because the shop was closed, we went home.\"",
      "form": "fix"
    },
    {
      "id": "complex-sentences.p-short-although",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain how *although* changes the meaning in \"Although she was ill, she sat the exam.\" [2]",
      "modelAnswer": "Although is a subordinating conjunction that shows contrast.\nIt shows she sat the exam despite being ill, which makes her seem determined (it's surprising).",
      "form": "short"
    },
    {
      "id": "complex-sentences.p-write-argue",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a paragraph (4–5 sentences) arguing that schools should have longer lunch breaks. Use at least three complex sentences with different subordinating conjunctions. [4]",
      "modelAnswer": "Gives a clear argument for longer lunch breaks.\nUses at least three complex sentences.\nUses at least three different subordinating conjunctions (e.g. because, if, although).\nPunctuates them correctly (comma after a subordinate clause that comes first).",
      "form": "writing"
    },
    {
      "id": "complex-sentences.p-st-flood",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the passage.\n\"When the river burst its banks, the village flooded. Families moved upstairs because the water kept rising. Although help arrived quickly, many homes were damaged.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "complex-sentences.p-st-flood-1",
          "question": "What does each subordinating conjunction show?",
          "columns": [
            "Time",
            "Cause",
            "Contrast"
          ],
          "rows": [
            {
              "label": "When",
              "answer": [
                0
              ]
            },
            {
              "label": "because",
              "answer": [
                1
              ]
            },
            {
              "label": "Although",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "When (time), because (cause), although (contrast).",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "complex-sentences.p-st-flood-2",
          "question": "Tap the main clause's first word in the last sentence.",
          "text": "Although help arrived quickly, [many] homes were damaged.",
          "explanation": "Many homes were damaged is the main clause; it starts with many.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "complex-sentences.p-st-flood-3",
          "question": "Explain why the first and last sentences have a comma but the second doesn't.",
          "modelAnswer": "In the first and last sentences, the subordinate clause comes first, so a comma separates it from the main clause.\nIn the second sentence the main clause comes first, so no comma is needed before because.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
