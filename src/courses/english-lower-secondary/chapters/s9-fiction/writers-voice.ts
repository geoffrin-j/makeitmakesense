import type { Topic } from "../../schema";

export const writersVoice: Topic = {
  id: "writers-voice",
  title: "A writer's voice across texts",
  summary: "Recognising an author's distinctive style across several works: recurring themes, settings, sentence styles, imagery and humour, and how to describe a writer's style precisely.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You read three stories by the same author. All are set by the sea, all use short, plain sentences, and all end without telling you what the character decides."],
      question: {
        kind: "mcq",
        id: "writers-voice.hook",
        question: "What have you noticed?",
        options: [
          { text: "The author's distinctive style: recurring settings, sentence style and a habit of open endings", correct: true, feedback: "Yes. A writer's voice shows across their work." },
          { text: "The stories are copies of each other", feedback: "They're different stories with a shared style." },
          { text: "Nothing", feedback: "There's a clear pattern." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Elements of a writer's style:** recurring **themes** (family, exile, justice), **settings** (cities, the sea), **sentence style** (spare and short, or long and lyrical), **imagery** (nature, machines), **tone** (wry, tender, angry), **narrative choices** (first person, open endings).",
        "**Describe it precisely:** not *a good writer*, but *a spare, understated style that leaves emotion unspoken*.",
      ],
    },
    {
      type: "name-it",
      term: "Authorial style",
      statement: "A writer's style or voice is the distinctive combination of choices that recurs across their work: themes, settings, sentence structure, imagery, tone and narrative techniques. Describe it with precise adjectives (spare, lyrical, wry, unsettling) and evidence from more than one text.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "writers-voice.describe",
        question: "Which describes a style most precisely?",
        options: [
          { text: "Lyrical and sensory, with long, flowing sentences full of nature imagery", correct: true, feedback: "Yes. Specific and checkable." },
          { text: "Really good writing", feedback: "Not a description of style." },
          { text: "It has words in it", feedback: "Not useful." },
          { text: "Interesting", feedback: "Too vague." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Style words:** *spare, understated, lyrical, ornate, wry, ironic, tender, unsettling, conversational, poetic, matter-of-fact*.",
        "**Why it matters:** recognising a writer's habits helps you read their new work faster and spot when they break their own pattern for effect.",
      ],
    },
    {
      type: "trap",
      messages: ["A student describes an author's style using one story only, and claims it's typical of all their work."],
      question: {
        kind: "mcq",
        id: "writers-voice.one",
        question: "What's the weakness?",
        options: [
          { text: "One text can't show a pattern: style claims need evidence from several works", correct: true, feedback: "Yes. Patterns need more than one example." },
          { text: "Nothing", feedback: "One story isn't enough to generalise." },
          { text: "Authors have no style", feedback: "They do." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Describe the style of an author whose stories all feature talking animals in city settings, use lots of jokes and wordplay, and end with a gentle moral.",
      steps: [
        "Recurring elements: talking animals, urban settings.",
        "Tone and language: humorous, playful wordplay.",
        "Structure: gentle moral endings.",
      ],
      answer: "The author's style is playful and humorous: talking animals navigate busy cities, wordplay keeps the tone light, and each story closes with a gentle moral, giving the work a fable-like warmth.",
    },
    {
      type: "explain-it",
      id: "writers-voice.teach",
      prompt: "Teach it: how do you identify and describe a writer's style?",
      modelAnswer:
        "Read several texts by the writer and look for recurring choices: themes, settings, sentence style, imagery, tone and narrative techniques such as open endings. Describe the style using precise adjectives like spare, lyrical or wry, and support your description with evidence from more than one text. Notice, too, when the writer breaks their usual pattern for effect.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "writers-voice.exam-sort",
          question: "Which style word fits each description?",
          columns: ["Spare", "Lyrical", "Wry"],
          rows: [
            { label: "Long, musical sentences rich in imagery", answer: [1] },
            { label: "Short, plain sentences; emotion left unsaid", answer: [0] },
            { label: "Dry, ironic humour", answer: [2] },
          ],
          explanation: "Precise style vocabulary.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "writers-voice.exam-tap",
          question: "Tap the precise style word in this comment.",
          text: "Her [understated] style lets the reader feel what the characters never say.",
          explanation: "Understated precisely describes the style.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "writers-voice.exam-short",
          question: "Choose an author you've read more than once. Describe two features of their style, with an example of each. [2]",
          modelAnswer: "A precise feature of style (theme, setting, sentence style, imagery, tone or technique) with an example.\nA second, different feature with an example, ideally from another work.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Style", meaning: "A writer's distinctive pattern of choices across their work." }],
      points: [
        "Look for recurring themes, settings, sentences, imagery, tone, techniques.",
        "Describe precisely: spare, lyrical, wry, ornate, understated.",
        "Use evidence from more than one text.",
        "Notice when a writer breaks their pattern.",
      ],
      mistakes: ["Don't generalise about style from one text."],
      examTips: ["Precise style vocabulary makes analysis sound confident."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "writers-voice.p-style",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which describes a writer's style precisely?",
      "options": [
        {
          "text": "long",
          "feedback": "Not a style."
        },
        {
          "text": "spare and understated",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nice",
          "feedback": "Vague."
        },
        {
          "text": "good",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "writers-voice.p-evidence",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why is describing an author's style from one story weak?",
      "options": [
        {
          "text": "One story is too long",
          "feedback": "No."
        },
        {
          "text": "Authors have no style",
          "feedback": "They do."
        },
        {
          "text": "It isn't weak",
          "feedback": "It is."
        },
        {
          "text": "Style is a pattern, which needs evidence from several works",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "writers-voice.p-tap-style",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the precise style word.",
      "text": "Her [lyrical] sentences make even a bus stop sound beautiful.",
      "explanation": "Lyrical precisely describes the style.",
      "form": "tap"
    },
    {
      "id": "writers-voice.p-fix-precise",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Replace *good* with a precise style word: \"The writer has a good style with short, plain sentences.\"",
      "fields": [
        {
          "answers": [
            "The writer has a spare style with short, plain sentences.",
            "The writer has an understated style with short, plain sentences.",
            "The writer has a minimalist style with short, plain sentences.",
            "The writer has a terse style with short, plain sentences.",
            "The writer has a stark style with short, plain sentences."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Spare or understated fits short, plain sentences.",
      "form": "fix"
    },
    {
      "id": "writers-voice.p-write-style",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe the style of an author you have read more than once (4 sentences), using precise style words and examples. [4]",
      "modelAnswer": "Names the author and uses at least one precise style word.\nIdentifies a recurring feature (theme, setting, sentence style or tone).\nGives a specific example of that feature.\nRefers to more than one text by the author.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
