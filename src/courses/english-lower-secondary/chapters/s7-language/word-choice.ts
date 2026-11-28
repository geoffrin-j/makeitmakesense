import type { Topic } from "../../schema";

export const wordChoice: Topic = {
  id: "word-choice",
  title: "Commenting on word choice",
  summary: "How a single word shapes meaning: connotations, precise verbs and adjectives, and a three-step way to write about a writer's word choice (word → connotation → effect on the reader).",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"The man walked down the street.\"\n(b) \"The man staggered down the street.\"\n(c) \"The man strode down the street.\""],
      question: {
        kind: "mcq",
        id: "word-choice.hook",
        question: "What changes between them?",
        options: [
          { text: "One verb changes how we picture the man: unwell or hurt, or confident", correct: true, feedback: "Yes. Staggered suggests weakness or injury; strode suggests purpose and confidence." },
          { text: "Nothing: they mean the same", feedback: "The event is the same, but the impression is very different." },
          { text: "Only the length", feedback: "They're the same length." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Words have a **denotation** (dictionary meaning) and **connotations** (the ideas and feelings they carry). *Home* and *house* denote the same building, but *home* connotes warmth and belonging.",
        "Writers choose words for their connotations. A *slender* tree and a *skinny* tree are the same size, but one is graceful and one is weak.",
      ],
    },
    {
      type: "name-it",
      term: "Connotation",
      statement: "A connotation is the set of ideas or feelings a word suggests beyond its literal meaning. To comment on word choice, name the word, explain its connotations, and explain the effect on the reader: what it makes us think, feel or picture.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "word-choice.connote",
        question: "\"The waves devoured the sandcastle.\" What does devoured suggest?",
        options: [
          { text: "The sea is hungry and destructive, destroying it quickly and completely", correct: true, feedback: "Yes. Devoured connotes eating greedily, which presents the sea as a predator." },
          { text: "The waves were small", feedback: "Devoured suggests the opposite: power." },
          { text: "The sandcastle was well built", feedback: "The word is about the waves' force." },
          { text: "Nothing special", feedback: "It's far stronger than washed away." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**A strong comment** has three moves: *The writer uses the verb \"devoured\"* (word), *which suggests eating greedily* (connotation), *making the sea seem like a hungry predator and the sandcastle helpless* (effect).",
        "**Name the word class** when you can (verb, adjective, adverb): it shows precision. And zoom in on one word rather than quoting a whole sentence.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"The writer uses the word *devoured*, which is a good word because it is descriptive.\""],
      question: {
        kind: "mcq",
        id: "word-choice.vague",
        question: "Why does this score poorly?",
        options: [
          { text: "\"Good\" and \"descriptive\" could be said of any word: it never explains the connotations or the effect", correct: true, feedback: "Yes. Say what the word suggests and how it makes the reader react." },
          { text: "It quotes the word", feedback: "Quoting is right; the explanation is missing." },
          { text: "It's too long", feedback: "It's too vague, not too long." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Comment on the word choice: \"Rain clawed at the window.\"",
      steps: [
        "Word: the verb \"clawed\".",
        "Connotations: an animal attacking with sharp nails, scratching to get in.",
        "Effect: the rain seems violent and threatening, which creates fear and a sense that the people inside are under attack.",
      ],
      answer: "The writer uses the verb \"clawed\", which suggests an animal scratching to get in. This makes the rain seem violent and threatening, so the reader feels the people inside are under attack.",
    },
    {
      type: "explain-it",
      id: "word-choice.teach",
      prompt: "Teach it: what is the difference between denotation and connotation, and how should you write about a word's effect?",
      modelAnswer:
        "Denotation is a word's dictionary meaning; connotation is the ideas and feelings it suggests. To write about word choice, quote the single word and name its class, explain what it suggests, then explain the effect on the reader, such as the feeling it creates or the picture it builds. Avoid vague comments like 'it is descriptive'.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "word-choice.exam-sort",
          question: "Is the connotation positive or negative?",
          columns: ["Positive", "Negative"],
          rows: [
            { label: "thrifty", answer: [0] },
            { label: "stingy", answer: [1] },
            { label: "confident", answer: [0] },
            { label: "arrogant", answer: [1] },
          ],
          explanation: "Thrifty/stingy and confident/arrogant have similar denotations but opposite connotations.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "word-choice.exam-tap",
          question: "Tap the verb that makes the fire seem alive and dangerous.",
          text: "Flames [prowled] along the roof, searching for a way in.",
          explanation: "Prowled suggests a hunting animal.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "word-choice.exam-short",
          question: "\"The old house loomed over the village.\" Explain the effect of the word *loomed*. [2]",
          modelAnswer: "Loomed suggests something large and threatening appearing over or above.\nIt makes the house seem menacing, so the reader feels unease about it.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Denotation", meaning: "A word's literal, dictionary meaning." },
        { term: "Connotation", meaning: "The ideas and feelings a word suggests." },
      ],
      points: [
        "Comment: word (+ word class) → connotations → effect on the reader.",
        "Zoom in on one word, not a whole sentence.",
        "Similar words can have opposite connotations (slender/skinny).",
      ],
      mistakes: ["Don't write \"it's a good word\" or \"it's descriptive\"."],
      examTips: ["IGCSE reading questions on language reward exactly this: precise explanation of connotations and effect."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "word-choice.p-connotation",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a connotation?",
      "options": [
        {
          "text": "The ideas or feelings a word suggests",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A spelling rule",
          "feedback": "No."
        },
        {
          "text": "A word's dictionary meaning",
          "feedback": "That's denotation."
        },
        {
          "text": "A kind of sentence",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "word-choice.p-verb",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"The wind *tore* at the tent.\" What does *tore* suggest?",
      "options": [
        {
          "text": "Nothing specific",
          "feedback": "It's a vivid verb."
        },
        {
          "text": "The tent was new",
          "feedback": "No."
        },
        {
          "text": "A gentle breeze",
          "feedback": "Tore is far stronger."
        },
        {
          "text": "Violent, destructive force",
          "correct": true,
          "feedback": "Yes. Tore suggests ripping apart."
        }
      ]
    },
    {
      "id": "word-choice.p-tap-verb",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the verb that makes the river seem dangerous.",
      "text": "The swollen river [raged] through the valley.",
      "explanation": "Raged suggests violent anger.",
      "form": "tap"
    },
    {
      "id": "word-choice.p-fix-connotation",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Replace *skinny* with a word with a positive connotation: \"The dancer was skinny.\"",
      "fields": [
        {
          "answers": [
            "The dancer was slender.",
            "The dancer was slim.",
            "The dancer was graceful.",
            "The dancer was lean."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Slender or slim sound admiring; skinny can sound weak.",
      "form": "fix"
    },
    {
      "id": "word-choice.p-short-loomed",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "\"The mountain loomed above the village.\" Explain the effect of *loomed*. [2]",
      "modelAnswer": "Loomed suggests something huge and threatening rising over something smaller.\nIt makes the mountain seem menacing, so the village feels small and in danger.",
      "form": "short"
    },
    {
      "id": "word-choice.p-write-two-ways",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Describe the same street twice (2–3 sentences each): once to make it welcoming, once to make it threatening. Change only your word choices. [5]",
      "modelAnswer": "The first version uses words with warm, positive connotations.\nThe second uses words with threatening or negative connotations.\nThe same street and details appear in both.\nVerbs as well as adjectives are changed for effect.\nThe contrast in mood is clear.",
      "form": "writing"
    },
    {
      "id": "word-choice.p-st-extract",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the extract.\n\"The old car coughed, spluttered and finally died at the side of the road.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "word-choice.p-st-extract-1",
          "question": "Which device is used?",
          "options": [
            {
              "text": "Rhetorical question",
              "feedback": "No."
            },
            {
              "text": "Statistic",
              "feedback": "No."
            },
            {
              "text": "Simile",
              "feedback": "No like or as."
            },
            {
              "text": "Personification",
              "correct": true,
              "feedback": "Yes. Coughing and dying are human."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "word-choice.p-st-extract-2",
          "question": "Tap the word that suggests the car will never work again.",
          "text": "and finally [died] at the side of the road",
          "explanation": "Died suggests it's gone for good.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "word-choice.p-st-extract-3",
          "question": "What does *spluttered* suggest about the car? [1]",
          "modelAnswer": "It's struggling and unreliable, making broken, choking noises.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
