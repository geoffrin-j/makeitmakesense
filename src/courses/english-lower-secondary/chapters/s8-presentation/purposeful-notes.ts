import type { Topic } from "../../schema";

export const purposefulNotes: Topic = {
  id: "purposeful-notes",
  title: "Notes that fit the purpose",
  summary: "Shaping notes for what they're for: notes to revise from, to write an essay, to give a talk, or to compare sources. Choosing what to record, how to organise it, and turning notes into a finished piece.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A student has excellent revision notes on a novel's themes. Now they need to give a two-minute talk on the main character and try to read the revision notes aloud."],
      question: {
        kind: "mcq",
        id: "purposeful-notes.hook",
        question: "Why doesn't this work well?",
        options: [
          { text: "Notes for revision aren't organised for a talk: the purpose has changed, so the notes should too", correct: true, feedback: "Yes. Talk notes need a sequence and prompts, not a revision summary." },
          { text: "The notes are too good", feedback: "They're good for a different job." },
          { text: "Talks don't need notes", feedback: "They need the right kind." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Revision notes:** key facts, definitions, quotations, questions to test yourself (Cornell, flashcards, mind maps).",
        "**Essay or report notes:** grouped by the points you'll make, with evidence beside each, in the order you'll write them.",
        "**Talk notes:** numbered cue cards, a few key words each, in speaking order, with reminders (*pause*, *show image*).",
        "**Comparison notes:** a table with a column for each source and rows for each point.",
      ],
    },
    {
      type: "name-it",
      term: "Purposeful notes",
      statement: "Purposeful notes are shaped by what they're for. Decide the purpose first, then choose what to record (relevant points only), how to organise it (by theme, sequence or source) and what format suits (cue cards, tables, mind maps, Cornell notes).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "purposeful-notes.essay",
        question: "Which note format best prepares you to write an essay arguing that a character changes?",
        options: [
          { text: "A numbered list of the stages of change, each with a quotation as evidence", correct: true, feedback: "Yes. It's already in essay order with evidence attached." },
          { text: "A list of every character in the book", feedback: "Too broad." },
          { text: "Flashcards of vocabulary", feedback: "Useful, but not for this essay." },
          { text: "A drawing of the cover", feedback: "Not helpful for the argument." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**From notes to writing:** turn each group of notes into a paragraph: topic sentence from the heading, then evidence and explanation. Your own words throughout.",
        "**Quotations in notes:** copy them exactly, in quotation marks, with where they came from, so you can use them accurately later.",
      ],
    },
    {
      type: "trap",
      messages: ["A student's notes for comparing two articles are written as two separate paragraphs, one per article."],
      question: {
        kind: "mcq",
        id: "purposeful-notes.compare",
        question: "What would work better for comparing?",
        options: [
          { text: "A table with the articles side by side and a row for each point", correct: true, feedback: "Yes. Similarities and differences become visible at a glance." },
          { text: "One longer paragraph", feedback: "Still hard to compare." },
          { text: "No notes", feedback: "Notes help with comparison." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Turn these revision notes into cue cards for a 2-minute talk: \"Theme: friendship. Ana & Zuri best friends. Argument ch 5. Zuri moves away ch 9. Letters ch 12 – friendship survives distance.\"",
      steps: [
        "Card 1: hook + topic (friendship can survive anything?).",
        "Cards 2–3: the stages in order (argument, the move).",
        "Card 4: the letters and the message, then the ending line.",
      ],
      answer: "1. Hook: \"Can a friendship survive 5,000 km?\" Ana & Zuri.\n2. Ch 5: the argument; nearly ends it.\n3. Ch 9: Zuri moves away.\n4. Ch 12: letters; friendship survives distance. End: \"Distance tests friendship; it doesn't end it.\"",
    },
    {
      type: "explain-it",
      id: "purposeful-notes.teach",
      prompt: "Teach it: why should notes for different purposes look different? Give two examples.",
      modelAnswer:
        "Notes should be organised for the job they'll do. Revision notes need key facts and questions to test yourself, so Cornell notes or flashcards work well. Notes for a talk need to follow speaking order with only a few key words, so numbered cue cards are best. Notes for comparing sources work best in a table, so similarities and differences are clear.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "purposeful-notes.exam-sort",
          question: "Which format suits each purpose?",
          columns: ["Cue cards", "Comparison table", "Flashcards"],
          rows: [
            { label: "Giving a talk", answer: [0] },
            { label: "Learning definitions for a test", answer: [2] },
            { label: "Weighing up two websites' claims", answer: [1] },
          ],
          explanation: "Format follows purpose.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "purposeful-notes.exam-tap",
          question: "Tap the reminder written for a speaker, not for revision.",
          text: "3. Zuri moves away. [Pause] Ask audience: has this happened to you?",
          explanation: "Pause is a delivery reminder for the talk.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "purposeful-notes.exam-short",
          question: "Why should quotations in notes be copied exactly, in quotation marks, with their source? [2]",
          modelAnswer: "So they can be quoted accurately later in writing.\nSo you know they're someone else's words and can credit the source, avoiding plagiarism.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Purposeful notes", meaning: "Notes chosen and organised for the job they'll do." }],
      points: [
        "Revision: facts, definitions, self-test questions.",
        "Essay: grouped points + evidence, in writing order.",
        "Talk: numbered cue cards, key words, delivery reminders.",
        "Comparison: a table, side by side.",
        "Quotations: exact, in quotation marks, with source.",
      ],
      mistakes: ["Don't reuse notes made for a different purpose without reshaping them."],
      examTips: ["Good essay notes are half the essay already written."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "purposeful-notes.p-talk",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which note format suits giving a talk?",
      "options": [
        {
          "text": "A full script",
          "feedback": "You'd read instead of speaking."
        },
        {
          "text": "A long essay",
          "feedback": "No."
        },
        {
          "text": "Numbered cue cards with key words",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A comparison table",
          "feedback": "That's for comparing sources."
        }
      ]
    },
    {
      "id": "purposeful-notes.p-compare",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which notes best prepare you to compare two articles' arguments?",
      "options": [
        {
          "text": "A table with each article in a column and each point in a row",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Flashcards of vocabulary",
          "feedback": "Not for comparison."
        },
        {
          "text": "A single mind map for one article",
          "feedback": "Only one source."
        },
        {
          "text": "Two separate paragraphs",
          "feedback": "Harder to compare."
        }
      ]
    },
    {
      "id": "purposeful-notes.p-tap-reminder",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the delivery reminder written for a speaker.",
      "text": "2. Costs: £200 per class. [Show chart.] 3. Benefits.",
      "explanation": "It's a reminder for the talk, not information.",
      "form": "tap"
    },
    {
      "id": "purposeful-notes.p-sort-format",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which format suits each purpose?",
      "columns": [
        "Cue cards",
        "Flashcards",
        "Comparison table"
      ],
      "rows": [
        {
          "label": "Giving a speech",
          "answer": [
            0
          ]
        },
        {
          "label": "Learning key terms",
          "answer": [
            1
          ]
        },
        {
          "label": "Weighing up two sources",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Format follows purpose.",
      "form": "table"
    },
    {
      "id": "purposeful-notes.p-fix-quote",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Punctuate the copied words correctly: The article says plastic lasts for centuries.",
      "fields": [
        {
          "answers": [
            "The article says \"plastic lasts for centuries\".",
            "The article says, \"plastic lasts for centuries\".",
            "The article says \"plastic lasts for centuries.\"",
            "The article says, \"Plastic lasts for centuries.\""
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Exact copied words go in quotation marks.",
      "form": "fix"
    },
    {
      "id": "purposeful-notes.p-short-essay",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How should notes for an essay be organised, and why? [2]",
      "modelAnswer": "Grouped by the points you'll make, with evidence beside each, in writing order.\nThis makes turning notes into paragraphs quick and keeps the argument logical.",
      "form": "short"
    },
    {
      "id": "purposeful-notes.p-write-cards",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Turn these notes into four cue cards for a talk: \"Theme: courage. Hero scared of water. Saves friend at river ch 8. Learns courage = acting despite fear.\" [4]",
      "modelAnswer": "Card 1 has a hook and introduces the topic.\nCards are in a logical speaking order.\nEach card has key words only.\nThe final card has an ending line or message.",
      "form": "writing"
    },
    {
      "id": "purposeful-notes.p-st-notes",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the notes.\n\"Theme of loss. Ch 3: dog dies. Ch 7: Dad leaves. Ch 12: she plants a tree. 'The roots held when everything else let go.' (ch 12)\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "purposeful-notes.p-st-notes-1",
          "question": "What purpose suit these notes best?",
          "options": [
            {
              "text": "Planning an essay on how the novel presents loss",
              "correct": true,
              "feedback": "Yes. Points in order with evidence."
            },
            {
              "text": "Designing a poster",
              "feedback": "No."
            },
            {
              "text": "Learning spellings",
              "feedback": "No."
            },
            {
              "text": "Comparing two websites",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "purposeful-notes.p-st-notes-2",
          "question": "Tap the exact quotation, ready to use in an essay.",
          "text": "Ch 12: she plants a tree. ['The roots held when everything else let go.'] (ch 12)",
          "explanation": "Copied exactly with its source.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "purposeful-notes.p-st-notes-3",
          "question": "Turn the notes into a topic sentence for the essay's final paragraph. [2]",
          "modelAnswer": "Refers to how the novel ends its treatment of loss.\nLinks to the tree image as a sign of healing or strength, e.g. \"By the end, the novel suggests loss can lead to new strength, symbolised by the tree.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
