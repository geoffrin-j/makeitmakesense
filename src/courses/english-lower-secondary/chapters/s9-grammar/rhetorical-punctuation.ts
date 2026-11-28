import type { Topic } from "../../schema";

export const rhetoricalPunctuation: Topic = {
  id: "rhetorical-punctuation",
  title: "Rhetorical punctuation",
  summary: "Punctuation as a tool for voice and persuasion: the dramatic dash, the colon that delivers a punchline, the semicolon that balances ideas, rhetorical questions, controlled exclamation, and ellipsis for hesitation or irony.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"We have one choice and it is to act now.\"\n(b) \"We have one choice: act. Now.\""],
      question: {
        kind: "mcq",
        id: "rhetorical-punctuation.hook",
        question: "Why is (b) more powerful?",
        options: [
          { text: "The colon and the full stops create pauses that land the key words like blows", correct: true, feedback: "Yes. Punctuation controls rhythm, and rhythm creates impact." },
          { text: "It's longer", feedback: "It's shorter." },
          { text: "It has more information", feedback: "Same information, different rhythm." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Colon:** builds anticipation, then delivers: *There was only one word for it: betrayal.* **Dash:** an abrupt turn or afterthought: *We gave them everything – and they left.*",
        "**Semicolon for balance:** two contrasting ideas weighed against each other: *Some build walls; others build bridges.* Balance sounds wise and memorable.",
        "**Ellipsis:** hesitation, a trailing thought, or ironic pause: *It was a perfect plan… almost.*",
      ],
    },
    {
      type: "name-it",
      term: "Rhetorical punctuation",
      statement: "Rhetorical punctuation is punctuation chosen for effect on the reader or listener: colons and dashes to build and deliver, semicolons to balance contrasting ideas, ellipses for hesitation or irony, questions to involve, and full stops to fragment for emphasis. Used sparingly, it shapes voice and persuasion.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "rhetorical-punctuation.balance",
        question: "Which sentence uses a semicolon to balance contrasting ideas?",
        options: [
          { text: "The rich grow richer; the poor grow poorer.", correct: true, feedback: "Yes. Parallel halves balanced on the semicolon." },
          { text: "The rich; grow richer.", feedback: "That splits a clause." },
          { text: "Although the rich grow richer; the poor suffer.", feedback: "A subordinate clause can't sit before a semicolon." },
          { text: "The rich grow richer.", feedback: "No balance." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Fragments for emphasis:** *Not today. Not ever.* Full stops break a thought into hammer blows.",
        "**Restraint matters:** a single dash in a paragraph is dramatic; five are messy. One rhetorical question can provoke; ten in a row feel like an interrogation.",
      ],
    },
    {
      type: "trap",
      messages: ["A speech uses an exclamation mark after every sentence to sound passionate."],
      question: {
        kind: "mcq",
        id: "rhetorical-punctuation.exclaim",
        question: "What's the likely effect?",
        options: [
          { text: "It sounds shrill and loses impact: the passion should come from the words", correct: true, feedback: "Yes. Save exclamation for one key moment, if any." },
          { text: "It's more persuasive", feedback: "Overuse weakens it." },
          { text: "It makes it formal", feedback: "It makes it less formal." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite for rhetorical impact: \"We tried to save the library and we failed but we will try again and we will not give up.\"",
      steps: [
        "Use a semicolon to balance trying and failing.",
        "Use a dash for the turn to determination.",
        "End on short fragments for emphasis.",
      ],
      answer: "We tried to save the library; we failed. But we will try again – and again. Never giving up. Never giving in.",
    },
    {
      type: "explain-it",
      id: "rhetorical-punctuation.teach",
      prompt: "Teach it: how can punctuation make writing or speech more persuasive?",
      modelAnswer:
        "Punctuation controls rhythm and pauses. A colon builds anticipation and delivers a key word, a dash creates an abrupt turn, and a semicolon balances contrasting ideas so they sound memorable. Ellipses can show hesitation or irony, and short fragments ending in full stops hammer home a point. Using these sparingly gives them more impact.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "rhetorical-punctuation.exam-sort",
          question: "Which effect does each punctuation choice create?",
          columns: ["Delivers a punchline", "Balances ideas", "Hesitation or irony"],
          rows: [
            { label: "Some talk; others act.", answer: [1] },
            { label: "It was a flawless performance… mostly.", answer: [2] },
            { label: "There was only one suspect: the butler.", answer: [0] },
          ],
          explanation: "Colon delivers; semicolon balances; ellipsis hesitates.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "rhetorical-punctuation.exam-fix",
          question: "Add a colon to deliver the punchline: \"She had trained for everything except one thing the rain.\"",
          fields: [{ answers: ["She had trained for everything except one thing: the rain."], format: "sentence" }],
          explanation: "The colon pauses before the reveal.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "rhetorical-punctuation.exam-tap",
          question: "Tap the mark that balances the two ideas.",
          text: "Words can wound[;] words can heal.",
          explanation: "The semicolon balances the parallel halves.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Rhetorical punctuation", meaning: "Punctuation chosen for its effect on rhythm and persuasion." }],
      points: [
        "Colon: anticipation → delivery.",
        "Dash: abrupt turn or afterthought.",
        "Semicolon: balanced, contrasting ideas.",
        "Ellipsis: hesitation, irony.",
        "Fragments: emphasis. Use all sparingly.",
      ],
      mistakes: ["Don't scatter exclamation marks or dashes."],
      examTips: ["One well-placed colon or balanced semicolon in a speech task shows control."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "rhetorical-punctuation.p-colon",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"There was one word for it: betrayal.\" What does the colon do?",
      "options": [
        {
          "text": "Ends a question",
          "feedback": "No."
        },
        {
          "text": "Builds anticipation, then delivers the key word",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Shows possession",
          "feedback": "No."
        },
        {
          "text": "Joins two lists",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "rhetorical-punctuation.p-semicolon",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Some build walls; others build bridges.\" What does the semicolon do?",
      "options": [
        {
          "text": "Shows a question",
          "feedback": "No."
        },
        {
          "text": "Adds an aside",
          "feedback": "No."
        },
        {
          "text": "Balances two contrasting ideas",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Introduces a list",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "rhetorical-punctuation.p-tap-dash",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mark that creates an abrupt turn.",
      "text": "We gave them everything [–] and they left.",
      "explanation": "The dash creates a sudden turn.",
      "form": "tap"
    },
    {
      "id": "rhetorical-punctuation.p-sort-effects",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which effect?",
      "columns": [
        "Punchline",
        "Balance",
        "Hesitation"
      ],
      "rows": [
        {
          "label": "\"One suspect: the cook.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Some talk; others act.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"It was perfect… almost.\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Punctuation for effect.",
      "form": "table"
    },
    {
      "id": "rhetorical-punctuation.p-short-semicolon",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write a sentence that uses a semicolon to balance two contrasting ideas. [2]",
      "modelAnswer": "Uses a semicolon between two main clauses.\nThe two clauses present balanced, contrasting ideas.",
      "form": "short"
    },
    {
      "id": "rhetorical-punctuation.p-write-speech",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a speech extract (4–5 sentences) about protecting a local park using a colon, a semicolon, a dash and fragments for effect. [5]",
      "modelAnswer": "Uses a colon to deliver a key point.\nUses a semicolon to balance ideas.\nUses a dash for an abrupt turn or aside.\nUses fragments for emphasis.\nThe punctuation creates a clear persuasive rhythm.",
      "form": "writing"
    },
    {
      "id": "rhetorical-punctuation.p-st-speech",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the speech extract.\n\"We have one choice: act. Some will wait; we will not. Tomorrow? Too late.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "rhetorical-punctuation.p-st-speech-1",
          "question": "Which punctuation effect?",
          "columns": [
            "Delivery",
            "Balance",
            "Fragment"
          ],
          "rows": [
            {
              "label": "one choice: act",
              "answer": [
                0
              ]
            },
            {
              "label": "Some will wait; we will not",
              "answer": [
                1
              ]
            },
            {
              "label": "Too late.",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Rhetorical punctuation.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "rhetorical-punctuation.p-st-speech-2",
          "question": "What's the overall effect?",
          "options": [
            {
              "text": "Urgent and determined",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Relaxed",
              "feedback": "No."
            },
            {
              "text": "Confused",
              "feedback": "No."
            },
            {
              "text": "Humorous",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "rhetorical-punctuation.p-st-speech-3",
          "question": "Why does \"Too late.\" work as a fragment? [1]",
          "modelAnswer": "It's short and blunt, so it hammers home the urgency.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
