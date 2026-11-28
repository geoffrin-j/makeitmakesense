import type { Topic } from "../../schema";

export const clauseOrder: Topic = {
  id: "clause-order",
  title: "Controlling the order of clauses",
  summary: "Moving subordinate clauses to the start, end or middle of a sentence to change emphasis, build suspense or show cause and effect, and punctuating each position correctly.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"The bridge collapsed after the lorry drove over it.\"\n(b) \"After the lorry drove over it, the bridge collapsed.\""],
      question: {
        kind: "mcq",
        id: "clause-order.hook",
        question: "Which puts the most emphasis on the collapse?",
        options: [
          { text: "(b): the collapse comes last, where the reader's attention lands", correct: true, feedback: "Yes. The end of a sentence is a position of emphasis." },
          { text: "(a): it comes first", feedback: "Coming first makes it the topic, but the end is where the punch lands." },
          { text: "They're identical", feedback: "Same facts, different emphasis." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **subordinate clause** (starting *when, because, although, if, after, as, while*) can move. **First:** it sets the scene or delays the main point, and needs a comma after it. **Last:** the main point comes first; usually no comma. **Middle:** it interrupts, between commas, creating suspense.",
        "**End focus:** readers notice what comes last. Put the most important or surprising information there.",
      ],
    },
    {
      type: "name-it",
      term: "Clause order",
      statement: "Clause order is where you place the main and subordinate clauses in a sentence. Moving a subordinate clause to the front builds up to the main point; placing it last puts the main point first; embedding it in the middle delays the main verb. The end of the sentence carries the most emphasis.",
    },
    {
      type: "visual",
      visual: "clause-mover",
      caption: "Move the subordinate clause and read the note: the facts stay the same, the emphasis changes.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "clause-order.comma",
        question: "Which is punctuated correctly?",
        options: [
          { text: "Although it was late, the café stayed open.", correct: true, feedback: "Yes. A fronted subordinate clause is followed by a comma." },
          { text: "Although it was late the café, stayed open.", feedback: "The comma goes after the subordinate clause." },
          { text: "Although, it was late the café stayed open.", feedback: "The comma is in the wrong place." },
          { text: "Although it was late. The café stayed open.", feedback: "The subordinate clause can't stand alone as a sentence." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Suspense:** stack information before the main clause: *As the lights dimmed and the crowd fell silent, the curtain rose.*",
        "**Cause and effect:** *Because the river rose, the road closed* (cause first: logical) or *The road closed because the river rose* (result first: explanation follows).",
      ],
    },
    {
      type: "trap",
      messages: ["\"When the alarm rang. Everyone ran outside.\""],
      question: {
        kind: "mcq",
        id: "clause-order.fragment",
        question: "What's wrong?",
        options: [
          { text: "\"When the alarm rang\" is a subordinate clause and can't stand alone: use a comma", correct: true, feedback: "Yes. When the alarm rang, everyone ran outside." },
          { text: "Nothing", feedback: "The first part is an incomplete sentence." },
          { text: "It needs a semicolon", feedback: "A semicolon needs main clauses on both sides." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite \"The door opened slowly while everyone held their breath\" to put the most emphasis on the door opening.",
      steps: [
        "Find the main clause (the door opened slowly) and the subordinate clause (while everyone held their breath).",
        "Move the subordinate clause to the front so the main point comes last.",
        "Add a comma after the fronted clause.",
      ],
      answer: "While everyone held their breath, the door opened slowly.",
    },
    {
      type: "explain-it",
      id: "clause-order.teach",
      prompt: "Teach it: how does moving a subordinate clause change a sentence?",
      modelAnswer:
        "Moving a subordinate clause changes what the reader notices most, because the end of a sentence carries the most emphasis. Putting the subordinate clause first builds up to the main point and needs a comma after it; putting it last makes the main point come first. Placing it in the middle, between commas, interrupts the sentence and creates suspense.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "clause-order.exam-sort",
          question: "Where is the subordinate clause?",
          columns: ["Start", "Middle", "End"],
          rows: [
            { label: "The boy, because he was hungry, ate the whole cake.", answer: [1] },
            { label: "If it snows, school will close.", answer: [0] },
            { label: "We stayed inside until the storm passed.", answer: [2] },
          ],
          explanation: "Find the clause starting with because, if or until.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "clause-order.exam-fix",
          question: "Move the subordinate clause to the front and punctuate it: \"The crowd cheered as the runner crossed the line.\"",
          fields: [{ answers: ["As the runner crossed the line, the crowd cheered."], format: "sentence" }],
          explanation: "A fronted subordinate clause takes a comma.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "clause-order.exam-tap",
          question: "Tap the word that starts the subordinate clause.",
          text: "The match continued [although] the rain was torrential.",
          explanation: "Although introduces the subordinate clause.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "End focus", meaning: "The end of a sentence carries the most emphasis." }],
      points: [
        "Subordinate clause first: builds up; comma after it.",
        "Subordinate clause last: main point first; usually no comma.",
        "In the middle: between commas; creates suspense.",
        "Put the most important information at the end.",
      ],
      mistakes: ["Don't write a subordinate clause as a sentence on its own."],
      examTips: ["Varying clause order is an easy way to vary sentence openings."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "clause-order.p-comma",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"Because it was raining ___ we stayed inside.\" What goes in the gap?",
      "options": [
        {
          "text": "a semicolon",
          "feedback": "Semicolons join main clauses."
        },
        {
          "text": "a full stop",
          "feedback": "The first part can't stand alone."
        },
        {
          "text": "nothing",
          "feedback": "A comma is needed."
        },
        {
          "text": "a comma",
          "correct": true,
          "feedback": "Yes. A fronted subordinate clause is followed by a comma."
        }
      ]
    },
    {
      "id": "clause-order.p-end-focus",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which version puts most emphasis on the surprise?",
      "options": [
        {
          "text": "The youngest, although everyone expected a draw, team won.",
          "feedback": "Ungrammatical."
        },
        {
          "text": "The youngest team won, although everyone expected a draw.",
          "feedback": "The surprise comes first and the end is weaker."
        },
        {
          "text": "Although everyone expected a draw, the youngest team won.",
          "correct": true,
          "feedback": "Yes. The surprise comes last."
        },
        {
          "text": "Won the youngest team.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "clause-order.p-sort-position",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Where is the subordinate clause?",
      "columns": [
        "Start",
        "Middle",
        "End"
      ],
      "rows": [
        {
          "label": "When the bell rang, we left.",
          "answer": [
            0
          ]
        },
        {
          "label": "We left when the bell rang.",
          "answer": [
            2
          ]
        },
        {
          "label": "We, when the bell rang, left.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Find the clause starting with when.",
      "form": "table"
    },
    {
      "id": "clause-order.p-fix-front",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Move the subordinate clause to the front: \"The crowd fell silent as the singer walked on.\"",
      "fields": [
        {
          "answers": [
            "As the singer walked on, the crowd fell silent."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Fronted clause + comma.",
      "form": "fix"
    },
    {
      "id": "clause-order.p-short-suspense",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how clause order can build suspense, with an example. [3]",
      "modelAnswer": "Putting the subordinate clause first delays the main point.\nThe end of the sentence carries the most emphasis, so the reveal lands there.\nA suitable example, e.g. \"As the footsteps came closer and the light flickered, the door slowly opened.\"",
      "form": "short"
    },
    {
      "id": "clause-order.p-st-clauses",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the sentences.\nA: \"The ship sank although the crew fought for hours.\"\nB: \"Although the crew fought for hours, the ship sank.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "clause-order.p-st-clauses-1",
          "question": "Which places more emphasis on the sinking?",
          "options": [
            {
              "text": "A",
              "feedback": "A puts the crew's fight last."
            },
            {
              "text": "They're identical",
              "feedback": "Emphasis differs."
            },
            {
              "text": "Neither",
              "feedback": "B does."
            },
            {
              "text": "B",
              "correct": true,
              "feedback": "Yes. The sinking comes last."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "clause-order.p-st-clauses-2",
          "question": "Tap the comma needed after the fronted clause in B.",
          "text": "Although the crew fought for hours[,] the ship sank.",
          "explanation": "A fronted subordinate clause takes a comma.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "clause-order.p-st-clauses-3",
          "question": "Explain how the change in clause order changes the effect. [2]",
          "modelAnswer": "In A the crew's effort comes last, so the reader dwells on their struggle.\nIn B the sinking comes last, so the tragic outcome hits harder despite their effort.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
