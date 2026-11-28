import type { Topic } from "../../schema";

export const continuousTenses: Topic = {
  id: "continuous-tenses",
  title: "Continuous tenses",
  summary: "I was cooking when the phone rang: actions in progress, interrupted actions and background scenes, and the verbs (know, like, believe) that don't usually take -ing.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"I cooked when the phone rang.\" \"I was cooking when the phone rang.\""],
      question: {
        kind: "mcq",
        id: "continuous-tenses.hook",
        question: "Which shows the cooking was already happening when the phone rang?",
        options: [
          { text: "I was cooking when the phone rang.", correct: true, feedback: "Yes. Was cooking shows an action in progress; the ring interrupts it." },
          { text: "I cooked when the phone rang.", feedback: "This suggests you started cooking after it rang, as a reaction." },
          { text: "Both mean the same", feedback: "They don't: one shows an action in progress, the other a sequence." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Continuous (progressive) tense",
      statement: "A continuous tense shows an action in progress: a form of be + the -ing form. Present: I am working. Past: I was working. Future: I will be working.",
    },
    {
      type: "chat",
      messages: [
        "**Present continuous** for now and around now: \"She **is studying** for her exams this month.\" Also for fixed future plans: \"We**'re flying** to Accra on Friday.\"",
        "**Past continuous** for an action in progress in the past, often interrupted by a simple past: \"We **were walking** home when it **started** to rain.\"",
        "**Future continuous** for something that will be in progress: \"This time tomorrow I**'ll be sitting** my exam.\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "continuous-tenses.interrupt",
        question: "\"While I ___ to school, I saw an accident.\"",
        options: [
          { text: "was walking", correct: true, feedback: "Yes. The walking was in progress; seeing the accident happened during it." },
          { text: "walk", feedback: "The rest of the sentence is past, and the walking was in progress." },
          { text: "am walking", feedback: "The sentence is about the past (saw)." },
          { text: "have walked", feedback: "This needs the past continuous: an action in progress when something happened." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In stories, the past continuous sets the **background** while the simple past moves the action on: \"The rain **was falling** and the streetlights **were flickering**. Then the door **opened**.\"",
      ],
    },
    {
      type: "trap",
      messages: ["Which one is correct?"],
      question: {
        kind: "mcq",
        id: "continuous-tenses.state",
        question: "Choose the correct sentence.",
        options: [
          { text: "I know the answer.", correct: true, feedback: "Yes. Know is a state verb: it describes a state, not an action, so it isn't usually continuous." },
          { text: "I am knowing the answer.", feedback: "State verbs (know, believe, like, want, belong, understand) don't usually take -ing." },
          { text: "I am know the answer.", feedback: "That mixes two forms. Know stays simple: I know." },
        ],
      },
      after: ["State verbs describe thoughts, feelings and possession: know, believe, understand, like, love, want, need, own, belong. Use the simple form: \"I understand\", not \"I am understanding\"."],
    },
    {
      type: "visual",
      visual: "tense-timeline",
      caption: "Compare the simple and continuous forms: a point in time versus an action stretching over time.",
    },
    {
      type: "worked",
      problem: "Choose simple or continuous: \"The sun (set) and the waves (crash) against the rocks when suddenly a boat (appear).\"",
      steps: [
        "The setting and crashing are the background, in progress: was setting, were crashing.",
        "The boat's appearance is a single event that interrupts the scene: appeared.",
      ],
      answer: "The sun was setting and the waves were crashing against the rocks when suddenly a boat appeared.",
    },
    {
      type: "explain-it",
      id: "continuous-tenses.teach",
      prompt: "Teach it: how do writers use the past continuous and the simple past together in a story?",
      modelAnswer:
        "The past continuous (was/were + -ing) describes background actions that were in progress, setting the scene: \"Rain was falling.\" The simple past describes the main events that move the story on or interrupt the background: \"A car stopped.\" Together they show what was going on and what happened next.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "continuous-tenses.exam-fix",
          question: "Correct the verb: \"I am believing that she is right.\"",
          fields: [{ answers: ["I believe that she is right.", "I believe she is right."], format: "sentence" }],
          explanation: "Believe is a state verb, so it stays simple: I believe.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "continuous-tenses.exam-tap",
          question: "Tap both words of the verb that sets the background.",
          text: "The crowd [was] [cheering] when the winner crossed the line.",
          explanation: "Was cheering (past continuous) is the background; crossed is the event.",
          marks: 1,
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "continuous-tenses.exam-plan",
          question: "Which sentence uses the present continuous for a future plan?",
          options: [
            { text: "We're meeting Ade at the station at six.", correct: true, feedback: "Yes. An arranged plan: present continuous with a future time." },
            { text: "We met Ade at the station at six.", feedback: "That's the simple past." },
            { text: "We were meeting Ade when it rained.", feedback: "That's the past continuous." },
            { text: "We meet Ade every Friday.", feedback: "That's the simple present for a habit." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Continuous tense", meaning: "be + -ing: an action in progress (am working, was working, will be working)." },
        { term: "State verb", meaning: "A verb for a state, not an action (know, believe, like, want, own); not usually continuous." },
      ],
      points: [
        "Present continuous: now, around now, and arranged future plans.",
        "Past continuous: in progress in the past, often interrupted by a simple past (was walking when it started).",
        "Stories: past continuous for background, simple past for events.",
      ],
      mistakes: ["Don't use -ing with state verbs (I am knowing): I know."],
      examTips: ["Open a story scene with a past continuous background, then break it with a sudden simple-past event."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "continuous-tenses.p-now",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"Shh! The baby ___.\"",
      "options": [
        {
          "text": "slept",
          "feedback": "That's the past."
        },
        {
          "text": "has slept",
          "feedback": "That's the present perfect."
        },
        {
          "text": "is sleeping",
          "correct": true,
          "feedback": "Yes. Happening right now: present continuous."
        },
        {
          "text": "sleeps",
          "feedback": "The simple present is for habits; this is happening now."
        }
      ]
    },
    {
      "id": "continuous-tenses.p-state",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is correct?",
      "options": [
        {
          "text": "This bag are belonging to my sister.",
          "feedback": "Two problems: agreement and the state verb."
        },
        {
          "text": "This bag is belonging to my sister.",
          "feedback": "State verbs (belong, own, know) aren't usually continuous."
        },
        {
          "text": "This bag belonging to my sister.",
          "feedback": "There's no full verb."
        },
        {
          "text": "This bag belongs to my sister.",
          "correct": true,
          "feedback": "Yes. Belong is a state verb, so it stays simple."
        }
      ]
    },
    {
      "id": "continuous-tenses.p-tap-background",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap both words of the first verb that sets the background.",
      "text": "Rain [was] [falling] and the wind was howling when the lights went out.",
      "explanation": "Was falling (and was howling) set the scene; went out is the event that interrupts it.",
      "form": "tap"
    },
    {
      "id": "continuous-tenses.p-sort-tense",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Name the tense of each verb.",
      "columns": [
        "Past continuous",
        "Present perfect",
        "Past perfect",
        "Future continuous"
      ],
      "rows": [
        {
          "label": "had finished",
          "answer": [
            2
          ]
        },
        {
          "label": "will be travelling",
          "answer": [
            3
          ]
        },
        {
          "label": "were arguing",
          "answer": [
            0
          ]
        },
        {
          "label": "has broken",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "had + participle (past perfect); will be + -ing (future continuous); were + -ing (past continuous); has + participle (present perfect).",
      "form": "table"
    },
    {
      "id": "continuous-tenses.p-fix-understand",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the verb: \"Are you understanding the question?\"",
      "fields": [
        {
          "answers": [
            "Do you understand the question?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Understand is a state verb: Do you understand?",
      "form": "fix"
    },
    {
      "id": "continuous-tenses.p-write-scene",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write the opening of a story (4–5 sentences). Use the past continuous to set the scene, then a simple past event to interrupt it. [4]",
      "modelAnswer": "Uses the past continuous for background actions (e.g. was raining, were talking).\nUses a simple past verb for an event that interrupts the scene.\nThe change from background to event creates surprise or tension.\nKeeps the tenses consistent and correctly formed.",
      "form": "writing"
    },
    {
      "id": "continuous-tenses.p-st-station",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the passage.\n\"People were hurrying across the station. A guard was blowing his whistle. Suddenly, a small dog ran onto the platform.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "continuous-tenses.p-st-station-1",
          "question": "Which tense is each verb?",
          "columns": [
            "Past continuous",
            "Simple past"
          ],
          "rows": [
            {
              "label": "were hurrying",
              "answer": [
                0
              ]
            },
            {
              "label": "was blowing",
              "answer": [
                0
              ]
            },
            {
              "label": "ran",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Were/was + -ing is past continuous; ran is simple past.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "continuous-tenses.p-st-station-2",
          "question": "Why does the writer switch to the simple past in the last sentence?",
          "options": [
            {
              "text": "To move the story into the present",
              "feedback": "Ran is still past."
            },
            {
              "text": "To show a single sudden event that interrupts the scene",
              "correct": true,
              "feedback": "Yes. The background is in progress; the dog's arrival is a new event."
            },
            {
              "text": "To show the dog was running for a long time",
              "feedback": "That would be the continuous (was running)."
            },
            {
              "text": "Because the writer made a mistake",
              "feedback": "The switch is deliberate: background then event."
            }
          ]
        },
        {
          "kind": "written",
          "id": "continuous-tenses.p-st-station-3",
          "question": "Explain the effect of the past continuous in the first two sentences.",
          "modelAnswer": "The past continuous shows actions in progress at the same time, setting a busy background scene.\nIt makes the station feel lively and ongoing, so the sudden event stands out.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
