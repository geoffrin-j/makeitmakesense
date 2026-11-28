import type { Topic } from "../../schema";

export const consistentTense: Topic = {
  id: "consistent-tense",
  title: "Keeping tenses consistent",
  summary: "\"I walked in and she says hello\": why switching tense by accident confuses readers, which tense to choose for stories, reports and facts, and when a switch is right.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["From a student's story: \"I opened the door and the room is completely dark. Then something moved.\""],
      question: {
        kind: "mcq",
        id: "consistent-tense.hook",
        question: "What's wrong?",
        options: [
          { text: "The tense slips into the present (is), then back to the past", correct: true, feedback: "Yes. Opened and moved are past, so is should be was: \"the room was completely dark\"." },
          { text: "Nothing: it's more exciting", feedback: "An accidental switch doesn't add excitement; it makes the reader unsure when things happen." },
          { text: "The whole story should be in the future", feedback: "Stories are usually past; the problem is the one present-tense verb." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Consistent tense",
      statement: "Choose one main tense for a piece of writing and keep to it. Change tense only when the time you're writing about really changes.",
    },
    {
      type: "chat",
      messages: [
        "**Stories** are usually told in the simple past (with past continuous for background and past perfect for flashbacks). Some writers tell stories in the present for immediacy (\"I open the door…\"): fine, as long as it's consistent.",
        "**Facts, explanations and reviews** usually use the present: \"Bees **pollinate** flowers.\" \"The novel **tells** the story of…\"",
        "**Reports of events** (a news report, a diary) use the past for what happened, and may use the present for what is still true.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "consistent-tense.review",
        question: "A book review: \"In the novel, Mara ___ a map that ___ to a hidden city.\"",
        options: [
          { text: "finds … leads", correct: true, feedback: "Yes. Writing about what happens in a book uses the present tense." },
          { text: "found … leads", feedback: "Mixed. For what happens in a text, keep to the present: finds, leads." },
          { text: "finds … led", feedback: "Mixed. Keep both in the present." },
          { text: "will find … will lead", feedback: "The events don't happen in the future; describe the text in the present." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A switch is right when the time really changes: \"My grandmother **grew up** in Kumasi. She still **lives** there today.\" The second sentence is about now, so the present is correct.",
        "Ask of every verb: is this about a different time, or did I just slip?",
      ],
    },
    {
      type: "trap",
      messages: ["\"Last summer we visited Cairo. The pyramids were enormous and the guide tells us they are over 4,000 years old.\""],
      question: {
        kind: "mcq",
        id: "consistent-tense.pyramids",
        question: "Which verb is the slip?",
        options: [
          { text: "tells: it should be told", correct: true, feedback: "Yes. Telling happened last summer, so told. But \"they are over 4,000 years old\" is still true, so are can stay." },
          { text: "are: it should be were", feedback: "The pyramids are still that old today, so the present is fine there." },
          { text: "visited: it should be visit", feedback: "Last summer is past: visited is right." },
          { text: "There's no slip", feedback: "Look at what the guide did last summer." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Fix the tense slips: \"The storm hit at midnight. Trees fall across the road and the power goes off. By morning, the village was cut off.\"",
      steps: [
        "The story is in the past (hit, was). Check each verb.",
        "Fall and goes are present slips: fell and went.",
        "Was cut off is already past: keep it.",
      ],
      answer: "The storm hit at midnight. Trees fell across the road and the power went off. By morning, the village was cut off.",
    },
    {
      type: "explain-it",
      id: "consistent-tense.teach",
      prompt: "Teach it: when is it correct to change tense in the middle of a piece of writing? Give an example.",
      modelAnswer:
        "You should change tense only when the time you're describing actually changes, not by accident. For example, \"I learnt to swim when I was six. Now I swim every morning\": the first sentence is about the past and the second about the present, so the switch is correct. An accidental switch, like \"I opened the door and the room is dark\", confuses the reader.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "consistent-tense.exam-tap",
          question: "This story is in the past tense. Tap the two verbs that slip into the present.",
          text: "Ama raced down the stairs, [grabs] her bag and [runs] out of the door just as the bus pulled away.",
          explanation: "The story is past (raced, pulled), so grabbed and ran.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "consistent-tense.exam-fix",
          question: "Correct the tense slip: \"We waited for an hour, but nobody comes.\"",
          fields: [{ answers: ["We waited for an hour, but nobody came."], format: "sentence" }],
          explanation: "Waited is past, so came.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "consistent-tense.exam-fact",
          question: "Which sentence correctly mixes tenses?",
          options: [
            { text: "We learnt yesterday that the Moon orbits the Earth.", correct: true, feedback: "Yes. The learning was yesterday (past); the fact is always true (present)." },
            { text: "We learn yesterday that the Moon orbited the Earth.", feedback: "Yesterday needs the past (learnt), and the fact is still true (orbits)." },
            { text: "We learnt yesterday that the Moon orbit the Earth.", feedback: "The Moon (singular) orbits." },
            { text: "We will learn yesterday that the Moon orbits the Earth.", feedback: "Will doesn't go with yesterday." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Consistent tense", meaning: "Keeping one main tense in a piece, changing only when the time really changes." }],
      points: [
        "Stories: usually past (or present, if used throughout).",
        "Facts, explanations, writing about a text: present (the novel tells…).",
        "A switch is right when the time changes (She grew up there. She still lives there).",
      ],
      mistakes: ["Don't drift into the present in a past-tense story (I opened the door and the room is dark)."],
      examTips: ["When you proofread a story, check the verbs alone: they should all sit in the same time unless you meant to move."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "consistent-tense.p-review",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence about a film keeps a consistent tense?",
      "options": [
        {
          "text": "The hero escapes from prison and found his family.",
          "feedback": "Mixed: escapes (present) and found (past)."
        },
        {
          "text": "The hero escapes from prison and finds his family.",
          "correct": true,
          "feedback": "Yes. Both verbs in the present, the usual tense for describing a film."
        },
        {
          "text": "The hero escaped from prison and finds his family.",
          "feedback": "Mixed: escaped (past) and finds (present)."
        },
        {
          "text": "The hero escapes from prison and will found his family.",
          "feedback": "Will is followed by the base form, and the tense jumps."
        }
      ]
    },
    {
      "id": "consistent-tense.p-tap-slips",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "The story is in the past tense. Tap the two verbs that slip into the present.",
      "text": "The bell rang and everyone [rushes] outside, where the sun [shines] on the playground.",
      "explanation": "Rang is past, so rushed and shone.",
      "form": "tap"
    },
    {
      "id": "consistent-tense.p-fix-consistent",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two tense slips: \"The plane landed, the doors open and the passengers stream out.\"",
      "fields": [
        {
          "answers": [
            "The plane landed, the doors opened and the passengers streamed out."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Landed is past, so opened and streamed.",
      "form": "fix"
    },
    {
      "id": "consistent-tense.p-st-report",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the news report.\n\"Firefighters rescue three hikers yesterday after they had become lost on the mountain. The hikers say they are grateful and have thanked the team.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "consistent-tense.p-st-report-1",
          "question": "Tap the verb that is in the wrong tense for \"yesterday\".",
          "text": "Firefighters [rescue] three hikers yesterday after they had become lost on the mountain.",
          "explanation": "Yesterday needs the simple past: rescued.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "consistent-tense.p-st-report-2",
          "question": "Why is *had become* correct?",
          "options": [
            {
              "text": "It shows the hikers got lost before the rescue",
              "correct": true,
              "feedback": "Yes. The past perfect puts one past event before another."
            },
            {
              "text": "It should be has become",
              "feedback": "The report is about yesterday, so had."
            },
            {
              "text": "It's in the future",
              "feedback": "Had + participle is the past perfect."
            },
            {
              "text": "It shows they are still lost",
              "feedback": "They were rescued."
            }
          ]
        },
        {
          "kind": "written",
          "id": "consistent-tense.p-st-report-3",
          "question": "Explain why the present tense is correct in the second sentence.",
          "modelAnswer": "The second sentence reports how the hikers feel now (they are grateful), which is still true.\nHave thanked is the present perfect, linking their past action to now, so the switch of time is deliberate, not a slip.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "consistent-tense.p-st-report-4",
          "question": "Rewrite the first sentence correctly.",
          "modelAnswer": "Firefighters rescued three hikers yesterday after they had become lost on the mountain.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
