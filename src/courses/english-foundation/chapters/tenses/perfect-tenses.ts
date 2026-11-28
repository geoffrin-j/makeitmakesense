import type { Topic } from "../../schema";

export const perfectTenses: Topic = {
  id: "perfect-tenses",
  title: "Perfect tenses",
  summary: "I have lost my keys vs I lost my keys: the present perfect that links the past to now, why it can't go with \"yesterday\", and the past perfect for the earlier past.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"I lost my keys.\" \"I have lost my keys.\""],
      question: {
        kind: "mcq",
        id: "perfect-tenses.hook",
        question: "Which suggests you still can't find them?",
        options: [
          { text: "I have lost my keys.", correct: true, feedback: "Yes. The present perfect links a past action to now: they're still lost." },
          { text: "I lost my keys.", feedback: "This just reports a finished past event; you may have found them since." },
          { text: "Neither", feedback: "One of them points to the present. Which one uses have?" },
        ],
      },
    },
    {
      type: "name-it",
      term: "Perfect tense",
      statement: "A perfect tense uses have, has or had + the past participle. The present perfect (I have finished) links the past to now; the past perfect (I had finished) shows an action that happened before another past action.",
    },
    {
      type: "chat",
      messages: [
        "Use the **present perfect** when the time isn't stated or isn't finished, and the past matters now: \"She **has won** three medals.\" \"I**'ve never been** to Rome.\" \"They **have lived** here since 2020.\"",
        "Use the **simple past** with a finished time: \"She **won** a medal **last year**.\" \"I **went** to Rome **in 2019**.\"",
        "Signal words help. With yesterday, last week, in 2019, ago: simple past. With ever, never, already, yet, since, for (up to now): present perfect.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "perfect-tenses.yesterday",
        question: "Which is correct?",
        options: [
          { text: "I finished my homework yesterday.", correct: true, feedback: "Yes. Yesterday is a finished time, so it takes the simple past." },
          { text: "I have finished my homework yesterday.", feedback: "The present perfect can't take a finished time like yesterday." },
          { text: "I have finish my homework yesterday.", feedback: "Two problems: the participle (finished) and the finished time." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **past perfect** (had + participle) puts one past event before another: \"When we arrived, the film **had** already **started**.\" First the film started; then we arrived.",
        "It stops readers getting the order wrong, especially in stories that flash back: \"She **had** never **seen** the sea before that summer.\"",
      ],
    },
    {
      type: "trap",
      messages: ["\"When I got to the platform, the train left.\" \"When I got to the platform, the train had left.\""],
      question: {
        kind: "mcq",
        id: "perfect-tenses.had-left",
        question: "In which did you miss the train?",
        options: [
          { text: "The train had left", correct: true, feedback: "Yes. Had left puts the leaving before your arrival: it was already gone." },
          { text: "The train left", feedback: "This suggests it left just as you arrived, maybe as you watched." },
          { text: "Both", feedback: "Only had left makes it clear the train went first." },
        ],
      },
    },
    {
      type: "visual",
      visual: "tense-timeline",
      caption: "Look at the perfect tenses: each one reaches back from a point in time to something earlier.",
    },
    {
      type: "worked",
      problem: "Choose the tense: \"I (never / try) sushi until I (visit) Tokyo last year. Since then, I (eat) it many times.\"",
      steps: [
        "Before another past event (the visit): past perfect, had never tried.",
        "Last year is a finished time: simple past, visited.",
        "Since then, up to now: present perfect, have eaten.",
      ],
      answer: "I had never tried sushi until I visited Tokyo last year. Since then, I have eaten it many times.",
    },
    {
      type: "explain-it",
      id: "perfect-tenses.teach",
      prompt: "Teach it: when do you use \"I have done\" and when \"I did\"? Give an example of each.",
      modelAnswer:
        "Use the present perfect (I have done) when the past action is linked to now and no finished time is given: \"I have visited Egypt\" (at some point in my life). Use the simple past (I did) when you say or mean a finished time: \"I visited Egypt in 2022.\" Words like yesterday, last year and ago go with the simple past.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "perfect-tenses.exam-fix",
          question: "Correct the tense: \"We have moved to this town two years ago.\"",
          fields: [{ answers: ["We moved to this town two years ago."], format: "sentence" }],
          explanation: "Ago marks a finished time, so use the simple past: We moved… (Or: We have lived here for two years.)",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "perfect-tenses.exam-since",
          question: "\"She ___ in the choir since she was ten.\"",
          options: [
            { text: "has sung", correct: true, feedback: "Yes. Since + a starting point, continuing up to now: present perfect." },
            { text: "sang", feedback: "The simple past would mean it's finished; since… suggests it continues." },
            { text: "sings", feedback: "Since needs a perfect tense in English: has sung (or has been singing)." },
            { text: "had sang", feedback: "The participle of sing is sung, and this needs the present perfect." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "perfect-tenses.exam-order",
          question: "\"By the time the firefighters arrived, the fire had spread to the roof.\" Explain why the writer uses *had spread*. [2]",
          modelAnswer: "Had spread is the past perfect, which shows an action that happened before another past action.\nIt makes clear the fire spread to the roof first, before the firefighters arrived (so they were too late to stop it).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Present perfect", meaning: "have/has + participle: a past action linked to now (I have lost my keys)." },
        { term: "Past perfect", meaning: "had + participle: an action before another past action (the film had started when we arrived)." },
      ],
      points: [
        "Simple past with finished times: yesterday, last week, in 2019, ago.",
        "Present perfect with ever, never, already, yet, since, for (up to now).",
        "Past perfect makes the order of past events clear.",
      ],
      mistakes: ["Don't use the present perfect with a finished time (I have seen it yesterday).", "Don't use the simple past form after have (has sang): has sung."],
      examTips: ["In flashbacks, use the past perfect for a sentence or two to signal the jump back, then return to the simple past."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "perfect-tenses.p-ever",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"___ you ever ___ snow?\"",
      "options": [
        {
          "text": "Have … seen",
          "correct": true,
          "feedback": "Yes. Ever (at any time up to now) goes with the present perfect."
        },
        {
          "text": "Are … seeing",
          "feedback": "This asks about your whole life up to now: have you ever seen."
        },
        {
          "text": "Did … saw",
          "feedback": "After did, use the base form; and ever suggests the present perfect."
        },
        {
          "text": "Have … saw",
          "feedback": "After have, use the participle: seen."
        }
      ]
    },
    {
      "id": "perfect-tenses.p-past-perfect",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"When we got to the cinema, the film ___.\" (We missed the start.)",
      "options": [
        {
          "text": "has already started",
          "feedback": "The story is in the past, so had, not has."
        },
        {
          "text": "already started",
          "feedback": "Possible in casual speech, but the past perfect makes the order clear."
        },
        {
          "text": "was already start",
          "feedback": "Was needs an -ing form, and this needs had started."
        },
        {
          "text": "had already started",
          "correct": true,
          "feedback": "Yes. The past perfect shows the film started before we arrived."
        }
      ]
    },
    {
      "id": "perfect-tenses.p-tap-wrong-time",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that can't go with the time phrase.",
      "text": "I have [seen] that film yesterday, so I don't need to watch it again.",
      "explanation": "Yesterday is a finished time: I saw that film yesterday.",
      "form": "tap"
    },
    {
      "id": "perfect-tenses.p-sort-time",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which tense goes with each time phrase?",
      "columns": [
        "Simple past",
        "Present perfect"
      ],
      "rows": [
        {
          "label": "…last Tuesday",
          "answer": [
            0
          ]
        },
        {
          "label": "…since January",
          "answer": [
            1
          ]
        },
        {
          "label": "…two days ago",
          "answer": [
            0
          ]
        },
        {
          "label": "…never, in my whole life",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Finished times (last Tuesday, ago) take the simple past; since and never (up to now) take the present perfect.",
      "form": "table"
    },
    {
      "id": "perfect-tenses.p-fix-ago",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the tense: \"I have lost my phone three days ago.\"",
      "fields": [
        {
          "answers": [
            "I lost my phone three days ago."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ago is a finished time, so the simple past: I lost.",
      "form": "fix"
    },
    {
      "id": "perfect-tenses.p-short-perfect",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why \"I have finished my essay\" is correct but \"I have finished my essay last night\" is not. [2]",
      "modelAnswer": "The present perfect links a past action to now, without a finished time.\nLast night is a finished time, so it needs the simple past: I finished my essay last night.",
      "form": "short"
    },
    {
      "id": "perfect-tenses.p-write-memory",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a paragraph (5–6 sentences) about a memorable trip. Use the simple past for the main events, the past perfect for something that happened before, and the present perfect for how it still affects you now. [5]",
      "modelAnswer": "Uses the simple past for the main events of the trip.\nUses the past perfect correctly for at least one earlier event (e.g. I had never flown before).\nUses the present perfect correctly to link to now (e.g. I have wanted to return ever since).\nThe tense changes are deliberate and clear.\nVerb forms are accurate throughout.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
