import type { Topic } from "../../schema";

export const simpleTenses: Topic = {
  id: "simple-tenses",
  title: "Past, present and future",
  summary: "Walk, walked, will walk: the simple tenses, the irregular past forms that trip people up (went, saw, brought), and three ways to talk about the future.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A friend says: \"I seen that film last week.\""],
      question: {
        kind: "mcq",
        id: "simple-tenses.hook",
        question: "What should it be in standard English?",
        options: [
          { text: "I saw that film last week.", correct: true, feedback: "Yes. The simple past of see is saw. Seen needs a helping verb: I have seen." },
          { text: "I have saw that film last week.", feedback: "After have you'd use seen, and \"last week\" needs the simple past anyway: I saw." },
          { text: "I seed that film last week.", feedback: "See is irregular: its past is saw." },
          { text: "It's fine as it is.", feedback: "It's common in speech in some places, but in standard written English it's I saw." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Tense",
      statement: "A verb's tense shows when something happens. The simple tenses: present (I walk, she walks), past (I walked) and future (I will walk).",
    },
    {
      type: "chat",
      messages: [
        "**Simple present** for habits, facts and things that are true now: \"She **walks** to school.\" \"Water **boils** at 100 °C.\" With he, she or it, add -s.",
        "**Simple past** for finished actions: \"We **walked** home.\" Regular verbs add -ed (using the rules from Chapter 1.3: hoped, stopped, carried).",
        "**Irregular verbs** change in their own way, and they're some of the most common words: go → went, see → saw, write → wrote, bring → brought, think → thought, buy → bought, catch → caught, teach → taught, swim → swam, begin → began.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "simple-tenses.brought",
        question: "\"Yesterday she ___ her lunch to school.\" Which is correct?",
        options: [
          { text: "brought", correct: true, feedback: "Yes. Bring is irregular: bring, brought." },
          { text: "bringed", feedback: "Bring doesn't take -ed: its past is brought." },
          { text: "brang", feedback: "It sounds like sing/sang, but bring's past is brought." },
          { text: "bought", feedback: "That's the past of buy, a different verb." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Irregular verbs often have a third form, the **past participle**, used after have: I have **seen**, she has **written**, they have **gone**. Mixing the second and third forms is the classic mistake: \"I seen\", \"she has wrote\".",
        "The **future** has several forms: **will** (\"I'll help you\": a decision or prediction), **be going to** (\"It's going to rain\": a plan or something you can see coming), and the **present** for timetables (\"The train leaves at 8\").",
      ],
    },
    {
      type: "visual",
      visual: "tense-timeline",
      caption: "Pick a tense to see where it sits on the timeline and how it's built. Start with the three simple tenses.",
    },
    {
      type: "trap",
      messages: ["Which sentence uses the verb forms correctly?"],
      question: {
        kind: "mcq",
        id: "simple-tenses.written",
        question: "Choose one.",
        options: [
          { text: "She wrote the letter, and she has written two more since.", correct: true, feedback: "Yes. Wrote is the simple past; written is the participle after has." },
          { text: "She written the letter, and she has wrote two more since.", feedback: "Swapped: simple past wrote, participle (after has) written." },
          { text: "She writed the letter, and she has writed two more since.", feedback: "Write is irregular: wrote, written." },
          { text: "She has wrote the letter.", feedback: "After has, use the participle: has written." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Put the verbs in brackets into the simple past: \"Last summer we (go) to the coast. I (swim) every day and my brother (catch) a fish.\"",
      steps: [
        "Go is irregular: went.",
        "Swim is irregular: swam (not swum, which needs have).",
        "Catch is irregular: caught (not catched).",
      ],
      answer: "Last summer we went to the coast. I swam every day and my brother caught a fish.",
    },
    {
      type: "explain-it",
      id: "simple-tenses.teach",
      prompt: "Teach it: explain the difference between *saw* and *seen*, and how to use each.",
      modelAnswer:
        "Saw is the simple past of see and is used on its own: \"I saw the film yesterday.\" Seen is the past participle, which needs a helping verb such as have, has or had: \"I have seen the film.\" So \"I seen\" is wrong in standard English, because seen has no helping verb.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "simple-tenses.exam-fix",
          question: "Correct the two verb mistakes: \"He bringed his camera and taked lots of photos.\"",
          fields: [{ answers: ["He brought his camera and took lots of photos."], format: "sentence" }],
          explanation: "Bring → brought and take → took are irregular.",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "simple-tenses.exam-tap",
          question: "Tap the two verbs in the wrong form.",
          text: "We [begun] the race well, but then I [fallen] over a rock.",
          explanation: "Simple past: began and fell. Begun and fallen are participles that need have.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "simple-tenses.exam-future",
          question: "Look at those black clouds! It ___ rain.",
          options: [
            { text: "is going to", correct: true, feedback: "Yes. You can see evidence now, so be going to fits best." },
            { text: "rains", feedback: "The simple present is for timetables and facts, not predictions like this." },
            { text: "rained", feedback: "That's the past." },
            { text: "has rained", feedback: "That's the present perfect: it has already happened." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Tense", meaning: "The form of a verb that shows when something happens." },
        { term: "Past participle", meaning: "The verb form used after have/has/had (seen, written, gone)." },
      ],
      points: [
        "Simple present: habits and facts (she walks). Simple past: finished actions (we walked).",
        "Irregular: go/went/gone, see/saw/seen, write/wrote/written, bring/brought, think/thought, buy/bought, catch/caught, swim/swam/swum, begin/began/begun.",
        "Future: will (decisions, predictions), be going to (plans, visible signs), present for timetables.",
      ],
      mistakes: ["Don't use the participle alone (I seen, we begun): saw, began.", "Don't add -ed to irregular verbs (bringed, catched)."],
      examTips: ["Stories are usually in the simple past: check every irregular verb when you proofread."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "simple-tenses.p-went",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"Yesterday we ___ to the beach.\"",
      "options": [
        {
          "text": "goed",
          "feedback": "Go doesn't take -ed."
        },
        {
          "text": "gone",
          "feedback": "Gone needs have: we have gone."
        },
        {
          "text": "went",
          "correct": true,
          "feedback": "Yes. Go is irregular: go, went, gone."
        },
        {
          "text": "go",
          "feedback": "Yesterday needs the past."
        }
      ]
    },
    {
      "id": "simple-tenses.p-tap-irregular",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two verbs in the wrong form.",
      "text": "She [catched] the ball and [throwed] it back.",
      "explanation": "Catch and throw are irregular: caught, threw.",
      "form": "tap"
    },
    {
      "id": "simple-tenses.p-sort-forms",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Past or past participle?",
      "columns": [
        "Simple past (alone)",
        "Participle (after have)"
      ],
      "rows": [
        {
          "label": "went",
          "answer": [
            0
          ]
        },
        {
          "label": "gone",
          "answer": [
            1
          ]
        },
        {
          "label": "wrote",
          "answer": [
            0
          ]
        },
        {
          "label": "written",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Went and wrote stand alone (I went); gone and written need have (I have gone).",
      "form": "table"
    },
    {
      "id": "simple-tenses.p-fix-seen",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Correct the verb: \"I seen the match on TV.\"",
      "fields": [
        {
          "answers": [
            "I saw the match on TV."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "I have seen the match on TV."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Seen needs have; alone, use saw.",
      "form": "fix"
    },
    {
      "id": "simple-tenses.p-short-will-going",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between \"I'll help you\" and \"It's going to rain\". [2]",
      "modelAnswer": "Will (I'll help) is used for a decision made at the moment of speaking (or a prediction).\nBe going to (it's going to rain) is used for a plan, or a prediction based on evidence you can see now (dark clouds).",
      "form": "short"
    },
    {
      "id": "simple-tenses.p-write-weekend",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three sentences about what you did last weekend. Use at least three irregular verbs in the simple past. [3]",
      "modelAnswer": "Writes three sentences about last weekend in the simple past.\nUses at least three irregular past forms correctly (e.g. went, ate, saw, bought).\nKeeps the tense consistent.",
      "form": "writing"
    },
    {
      "id": "simple-tenses.p-st-diary",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "Read the diary entry.\n\"Today I goed to the market with my aunt. We buyed mangoes and she teached me how to choose the ripe ones.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "simple-tenses.p-st-diary-1",
          "question": "Tap the three verbs in the wrong form.",
          "text": "Today I [goed] to the market with my aunt. We [buyed] mangoes and she [teached] me how to choose the ripe ones.",
          "explanation": "Irregular verbs: went, bought, taught.",
          "marks": 3
        },
        {
          "kind": "typed",
          "id": "simple-tenses.p-st-diary-2",
          "question": "Write the correct past form of *teach*.",
          "fields": [
            {
              "answers": [
                "taught"
              ],
              "format": "text"
            }
          ],
          "explanation": "teach → taught",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "simple-tenses.p-st-diary-3",
          "question": "Explain why these verbs can't simply add -ed.",
          "modelAnswer": "Go, buy and teach are irregular verbs.\nIrregular verbs change their form in the past (went, bought, taught) instead of adding -ed.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
