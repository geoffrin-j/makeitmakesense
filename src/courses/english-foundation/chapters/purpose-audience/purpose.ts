import type { Topic } from "../../schema";

export const purpose: Topic = {
  id: "purpose",
  title: "Why writers write",
  summary: "To inform, explain, instruct, persuade, describe, entertain: identifying a text's purpose, and how purpose shapes every choice a writer makes.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Three texts about the same beach: a tourist advert, a coastguard safety notice, and a short story."],
      question: {
        kind: "mcq",
        id: "purpose.hook",
        question: "Why will they sound so different?",
        options: [
          { text: "Each is written for a different purpose", correct: true, feedback: "Yes. The advert persuades, the notice instructs and warns, the story entertains. Purpose shapes everything." },
          { text: "Different people wrote them", feedback: "True, but the main reason is what each text is trying to do." },
          { text: "They're about different beaches", feedback: "Same beach: the difference is purpose." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Purpose",
      statement: "A text's purpose is what it sets out to do: inform, explain, instruct, persuade, argue, describe, advise or entertain. Many texts have more than one.",
    },
    {
      type: "chat",
      messages: [
        "**Inform:** give facts (a news report, a leaflet). **Explain:** show how or why (how volcanoes erupt). **Instruct:** tell how to do something (a recipe).",
        "**Persuade / argue:** change the reader's mind or actions (an advert, a speech). **Advise:** suggest what to do (a help page). **Describe:** create a picture (a travel piece). **Entertain:** give enjoyment (a story, a joke).",
        "Purpose shows in the writing: instructions use commands and numbered steps; persuasion uses emotive words and rhetorical questions; information uses facts and a neutral tone.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "purpose.which",
        question: "\"Don't miss out! Join Riverside Gym today and feel amazing!\" What's the main purpose?",
        options: [
          { text: "To persuade", correct: true, feedback: "Yes. Commands, exclamations and a promise (feel amazing) push the reader to act." },
          { text: "To inform", feedback: "It gives almost no facts; it's selling." },
          { text: "To instruct", feedback: "Join is a command, but the aim is to sell, not teach a process." },
          { text: "To entertain", feedback: "It's not a story or a joke: it wants your membership." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A travel article describes a market's colours and smells, then says: \"Go early, before the crowds.\""],
      question: {
        kind: "mcq",
        id: "purpose.mixed",
        question: "What is its purpose?",
        options: [
          { text: "Several: to describe, to entertain and to advise", correct: true, feedback: "Yes. Many texts mix purposes. Identify each, and which matters most." },
          { text: "Only to describe", feedback: "The tip at the end gives advice too." },
          { text: "Only to persuade", feedback: "It's mainly describing; the advice is a smaller part." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Identify the purpose and the clues: \"Step 1: Remove the battery cover. Step 2: Insert two AA batteries. Step 3: Replace the cover.\"",
      steps: [
        "What is it trying to do? Tell the reader how to do a task: instruct.",
        "Clues: commands (remove, insert, replace), numbered steps, no opinions.",
      ],
      answer: "Purpose: to instruct. Clues: imperative verbs, numbered steps, clear order, neutral tone.",
    },
    {
      type: "explain-it",
      id: "purpose.teach",
      prompt: "Teach it: how can you work out the purpose of a text? Give an example.",
      modelAnswer:
        "Ask what the text wants the reader to do, know or feel, and look at its features. A text full of facts in a neutral tone is informing; one with commands and steps is instructing; one with emotive language, opinions and rhetorical questions is persuading. For example, a charity leaflet that tells a sad story and asks you to donate is persuading, even if it includes some facts.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "purpose.exam-sort",
          question: "What is the main purpose of each text?",
          columns: ["Inform", "Instruct", "Persuade", "Entertain"],
          rows: [
            { label: "A recipe for banana bread", answer: [1] },
            { label: "A news report about an election", answer: [0] },
            { label: "An advert for running shoes", answer: [2] },
            { label: "A ghost story", answer: [3] },
          ],
          explanation: "Recipes instruct, news informs, adverts persuade, stories entertain.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "purpose.exam-tap",
          question: "Tap the word that most clearly shows this text is trying to persuade.",
          text: "Our [incredible] new phone has a camera and a large screen.",
          explanation: "Incredible is an opinion meant to impress. Camera and screen are just facts.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "purpose.exam-explain",
          question: "\"Volcanoes erupt when pressure builds up beneath the Earth's crust.\" Identify the purpose and give one clue. [2]",
          modelAnswer: "The purpose is to explain (or inform): it tells how or why something happens.\nA clue is the neutral, factual tone with a cause-and-effect explanation (when pressure builds up).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Purpose", meaning: "What a text is trying to do: inform, explain, instruct, persuade, argue, advise, describe or entertain." }],
      points: [
        "Inform: facts, neutral tone. Instruct: commands, steps. Persuade: opinions, emotive words, rhetorical questions.",
        "Describe: sensory detail. Entertain: story, humour, suspense. Advise: suggestions (you should…).",
        "Many texts mix purposes: identify the main one.",
      ],
      mistakes: ["Don't name a purpose without giving evidence from the text."],
      examTips: ["Before you write, ask: what should my reader know, feel or do at the end? That's your purpose."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "purpose.p-recipe",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the main purpose of a recipe?",
      "options": [
        {
          "text": "To persuade",
          "feedback": "It isn't trying to change your mind."
        },
        {
          "text": "To describe",
          "feedback": "It mainly gives steps."
        },
        {
          "text": "To entertain",
          "feedback": "Not its main aim."
        },
        {
          "text": "To instruct",
          "correct": true,
          "feedback": "Yes. It tells you how to make something."
        }
      ]
    },
    {
      "id": "purpose.p-advert",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Hurry! Only three days left to save 50%!\" What's the purpose and one clue?",
      "options": [
        {
          "text": "To instruct: Hurry is a command",
          "feedback": "It's a command used to sell."
        },
        {
          "text": "To entertain: it's exciting",
          "feedback": "It's selling, not entertaining."
        },
        {
          "text": "To inform: it gives a number",
          "feedback": "The number is there to push you to buy."
        },
        {
          "text": "To persuade: urgent command and exclamation",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "purpose.p-tap-persuade",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that shows this text is persuading.",
      "text": "Visit our [amazing] museum, open daily from nine to five.",
      "explanation": "Amazing is an opinion to attract you; the rest is information.",
      "form": "tap"
    },
    {
      "id": "purpose.p-sort-purpose",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "What is the main purpose?",
      "columns": [
        "Inform",
        "Instruct",
        "Persuade",
        "Entertain"
      ],
      "rows": [
        {
          "label": "A train timetable",
          "answer": [
            0
          ]
        },
        {
          "label": "How to set up a tent",
          "answer": [
            1
          ]
        },
        {
          "label": "A charity appeal",
          "answer": [
            2
          ]
        },
        {
          "label": "A comic strip",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Facts, steps, persuasion, enjoyment.",
      "form": "table"
    },
    {
      "id": "purpose.p-short-purpose",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Identify the purpose of a news report and give one feature that shows it. [2]",
      "modelAnswer": "The purpose is to inform readers about events.\nA feature such as facts (who, what, when, where), a neutral tone or quotations from witnesses.",
      "form": "short"
    },
    {
      "id": "purpose.p-write-two",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write two short texts (2 sentences each) about the same local park: one to inform and one to persuade. [3]",
      "modelAnswer": "The informing text gives facts in a neutral tone.\nThe persuading text uses opinions, emotive words or a command.\nThe difference in purpose is clear.",
      "form": "writing"
    },
    {
      "id": "purpose.p-st-leaflet",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the leaflet.\n\"Sunny Days Holiday Camp! Swim, climb and make new friends. Book now: places are filling fast!\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "purpose.p-st-leaflet-1",
          "question": "What is the main purpose?",
          "options": [
            {
              "text": "To persuade families to book",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "To report news",
              "feedback": "Not news."
            },
            {
              "text": "To instruct how to swim",
              "feedback": "It lists activities to sell the camp."
            },
            {
              "text": "To entertain",
              "feedback": "It's selling."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "purpose.p-st-leaflet-2",
          "question": "Tap the word that tries to create urgency.",
          "text": "Book now: places are filling [fast]!",
          "explanation": "Places filling fast pushes readers to act quickly.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "purpose.p-st-leaflet-3",
          "question": "Name two features that show the purpose.",
          "modelAnswer": "A command (Book now) telling the reader to act.\nExclamations or appealing words (make new friends, places filling fast) to make it attractive and urgent.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
