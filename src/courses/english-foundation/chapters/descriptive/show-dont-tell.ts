import type { Topic } from "../../schema";

export const showDontTell: Topic = {
  id: "show-dont-tell",
  title: "Show, don't tell",
  summary: "Instead of naming a feeling or quality, show it through actions, details and reactions, so the reader works it out and feels it themselves.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"The room was messy.\"\n(b) \"Plates crusted with old pasta balanced on a tower of unwashed clothes, and a sock hung from the lampshade.\""],
      question: {
        kind: "mcq",
        id: "show-dont-tell.hook",
        question: "Which makes you see the mess?",
        options: [
          { text: "(b): it shows it with specific details", correct: true, feedback: "Yes. You picture it and conclude \"messy\" yourself, which is far more vivid." },
          { text: "(a): it's clearer", feedback: "Clear, but you don't actually see anything." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Show, don't tell",
      statement: "Showing means revealing feelings, qualities and atmosphere through concrete details, actions and reactions, rather than naming them (\"she was nervous\"). It lets readers infer and experience the scene.",
    },
    {
      type: "chat",
      messages: [
        "**Tell:** \"He was angry.\" **Show:** \"He slammed his fist on the table, and the cups jumped.\"",
        "**Tell:** \"It was cold.\" **Show:** \"Our breath hung in clouds, and the puddles had turned to glass.\"",
        "Ask: what would I actually see, hear or notice if this were happening? Write that.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "show-dont-tell.which",
        question: "Which shows (not tells) that Grandad is tired?",
        options: [
          { text: "Grandad lowered himself into the chair and his eyes closed before the kettle boiled.", correct: true, feedback: "Yes. Actions reveal the tiredness." },
          { text: "Grandad was very tired.", feedback: "That tells." },
          { text: "Grandad felt exhausted and sleepy.", feedback: "Still telling." },
          { text: "Tired Grandad sat down.", feedback: "Labels him tired." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student \"shows\" by writing: \"She was sad, so she cried because she felt really sad.\""],
      question: {
        kind: "mcq",
        id: "show-dont-tell.both",
        question: "What's the problem?",
        options: [
          { text: "It still tells (sad, twice): the crying would show it on its own", correct: true, feedback: "Yes. Trust the detail: \"Tears slid down her cheeks, and she didn't wipe them away.\"" },
          { text: "Crying can't show sadness", feedback: "It can; the telling is the problem." },
          { text: "It's too short", feedback: "The issue is repetition and telling." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Show, don't tell: \"The town was poor.\"",
      steps: [
        "Think of what poverty looks like in a town: broken things, patched clothes, empty shops.",
        "Choose two or three precise details.",
        "Let the reader conclude it.",
      ],
      answer: "Half the shops had boarded windows. Children in patched jumpers kicked a ball made of tied-up plastic bags, and the only car on the street had no wheels.",
    },
    {
      type: "explain-it",
      id: "show-dont-tell.teach",
      prompt: "Teach it: what does \"show, don't tell\" mean? Give a before-and-after example.",
      modelAnswer:
        "It means revealing a feeling or quality through details and actions instead of naming it, so the reader works it out and experiences it. For example, instead of \"Maya was nervous\" (telling), write \"Maya's hands shook as she unfolded the letter, and she read the first line three times\" (showing).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "show-dont-tell.exam-sort",
          question: "Showing or telling?",
          columns: ["Showing", "Telling"],
          rows: [
            { label: "The kitchen was warm and welcoming.", answer: [1] },
            { label: "Bread cooled on the windowsill, and a cat slept beside the stove.", answer: [0] },
            { label: "He was frightened.", answer: [1] },
            { label: "His knees locked, and he couldn't swallow.", answer: [0] },
          ],
          explanation: "Showing uses concrete details; telling names the quality.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "show-dont-tell.exam-tap",
          question: "Tap the word that tells instead of shows.",
          text: "Ana was [happy]. She skipped down the path, humming.",
          explanation: "Happy tells; the skipping and humming already show it, so the first sentence can go.",
        },
        {
          format: "writing",
          kind: "written",
          id: "show-dont-tell.exam-write",
          question: "Rewrite to show, not tell: \"The beach was crowded and noisy.\" (2–3 sentences) [3]",
          modelAnswer: "Uses specific visual details of crowding (e.g. towels edge to edge).\nUses specific sounds (e.g. shrieks, radios, gulls).\nDoesn't use the words crowded or noisy.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Show, don't tell", meaning: "Reveal feelings and qualities through details and actions, not labels." }],
      points: [
        "Ask: what would I see, hear or notice?",
        "Use specific actions, body language and details.",
        "Trust the reader to infer.",
      ],
      mistakes: ["Don't show and then tell the same thing.", "Don't stack vague adjectives (very nice, really scary)."],
      examTips: ["Examiners reward precise detail: one vivid image beats three general adjectives."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "show-dont-tell.p-show",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which shows rather than tells?",
      "options": [
        {
          "text": "She felt very cold.",
          "feedback": "Tells."
        },
        {
          "text": "Her teeth chattered and she pulled her coat tighter.",
          "correct": true,
          "feedback": "Yes: we infer she's cold."
        },
        {
          "text": "It was a cold day.",
          "feedback": "Tells."
        },
        {
          "text": "She was cold.",
          "feedback": "Tells."
        }
      ]
    },
    {
      "id": "show-dont-tell.p-trust",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Tears ran down his face. He was sad.\" How could it improve?",
      "options": [
        {
          "text": "Add \"very\"",
          "feedback": "No."
        },
        {
          "text": "Add more telling",
          "feedback": "No."
        },
        {
          "text": "Cut \"He was sad.\": the tears already show it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Remove the tears",
          "feedback": "That's the showing part."
        }
      ]
    },
    {
      "id": "show-dont-tell.p-tap-tell",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that tells instead of shows.",
      "text": "The room was [messy]. Clothes covered the floor.",
      "explanation": "Messy tells; the clothes show it.",
      "form": "tap"
    },
    {
      "id": "show-dont-tell.p-sort-show-tell",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Showing or telling?",
      "columns": [
        "Showing",
        "Telling"
      ],
      "rows": [
        {
          "label": "He was nervous.",
          "answer": [
            1
          ]
        },
        {
          "label": "He tapped his pen and checked the clock again.",
          "answer": [
            0
          ]
        },
        {
          "label": "The garden was beautiful.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Details vs labels.",
      "form": "table"
    },
    {
      "id": "show-dont-tell.p-fix-show",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "\"Her hands shook and she couldn't speak.\" Type one word for the feeling shown.",
      "fields": [
        {
          "answers": [
            "nervous",
            "scared",
            "afraid",
            "frightened",
            "anxious",
            "terrified"
          ],
          "format": "text"
        }
      ],
      "explanation": "Nervous or scared.",
      "form": "fix"
    },
    {
      "id": "show-dont-tell.p-short-define",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain \"show, don't tell\" with an example. [2]",
      "modelAnswer": "It means revealing feelings or qualities through details and actions, not naming them.\nAn example, e.g. \"He slammed the door\" instead of \"He was angry\".",
      "form": "short"
    },
    {
      "id": "show-dont-tell.p-write-show",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Show, don't tell (2–3 sentences): \"The old man was lonely.\" [3]",
      "modelAnswer": "Uses specific actions or details that suggest loneliness.\nDoesn't use the word lonely.\nThe reader can infer the feeling.",
      "form": "writing"
    },
    {
      "id": "show-dont-tell.p-st-room",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the description.\n\"The bedroom was very messy and dirty. It was not nice.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "show-dont-tell.p-st-room-1",
          "question": "What's the main weakness?",
          "options": [
            {
              "text": "It uses the senses",
              "feedback": "It doesn't."
            },
            {
              "text": "It tells instead of showing with details",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It's in the past tense",
              "feedback": "Fine."
            },
            {
              "text": "It's too long",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "show-dont-tell.p-st-room-2",
          "question": "Tap the vaguest word.",
          "text": "It was not [nice].",
          "explanation": "Nice tells us nothing.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "show-dont-tell.p-st-room-3",
          "question": "Rewrite it to show the mess.",
          "modelAnswer": "Uses specific visual details of the mess.\nAdds another sense (e.g. a smell) without saying \"messy\".",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
