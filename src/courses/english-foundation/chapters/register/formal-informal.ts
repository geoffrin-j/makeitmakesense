import type { Topic } from "../../schema";

export const formalInformal: Topic = {
  id: "formal-informal",
  title: "Formal and informal",
  summary: "Choosing your register: contractions, vocabulary, sentence types and tone for a friend versus an official, and how to keep one register throughout.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two messages about the same problem:\n(a) \"Hey! The heater's broken again, can someone sort it?\"\n(b) \"I am writing to inform you that the heater in Room 12 is not working.\""],
      question: {
        kind: "mcq",
        id: "formal-informal.hook",
        question: "Which would you send to the head teacher?",
        options: [
          { text: "(b)", correct: true, feedback: "Yes. Formal: full forms, precise details, polite and impersonal." },
          { text: "(a)", feedback: "Chatty, with contractions and slang (sort it): fine for a friend, not a head teacher." },
          { text: "Either", feedback: "The relationship decides the register." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Register",
      statement: "Register is the level of formality in language. Formal register suits official, unknown or important audiences; informal register suits friends and family. Choose one to fit the audience and purpose, and keep to it.",
    },
    {
      type: "chat",
      messages: [
        "**Formal:** no contractions (do not), precise vocabulary (obtain, request, however), complex sentences, polite phrases (I would be grateful if…), often impersonal (It is recommended that…).",
        "**Informal:** contractions (don't), everyday words (get, ask, but), shorter sentences, direct address and questions (You know what?), exclamations, sometimes slang.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "formal-informal.formal",
        question: "Which is the most formal?",
        options: [
          { text: "I would be grateful if you could send the details.", correct: true, feedback: "Yes. Polite, full forms, no slang." },
          { text: "Can you send me the details?", feedback: "Polite but quite informal." },
          { text: "Send us the details, yeah?", feedback: "Informal and slangy." },
          { text: "Gimme the details!", feedback: "Very informal." },
        ],
      },
    },
    {
      type: "visual",
      visual: "register-dial",
      caption: "Slide from informal to formal: look at contractions, vocabulary and sentence shape.",
    },
    {
      type: "trap",
      messages: ["A formal complaint letter: \"I am writing to complain about the service I received. Honestly, it was a total joke, and the staff were super rude.\""],
      question: {
        kind: "mcq",
        id: "formal-informal.slip",
        question: "What's the problem?",
        options: [
          { text: "The register slips from formal to informal halfway through", correct: true, feedback: "Yes. \"Total joke\" and \"super rude\" break the formal tone. Formal: \"The service was unacceptable, and the staff were extremely rude.\"" },
          { text: "Complaints can't be formal", feedback: "They should be: it makes them more effective." },
          { text: "It's too short", feedback: "The problem is consistency of register." },
        ],
      },
      after: ["Anger can be expressed formally, and it's more persuasive that way."],
    },
    {
      type: "worked",
      problem: "Rewrite formally: \"Hey, can we get loads more books in the library? The ones there now are kinda old.\"",
      steps: [
        "Greeting and request: replace hey/can we get with a polite formal request.",
        "Vocabulary: loads more → a wider range; kinda old → outdated.",
        "Remove the question tone and contractions; add a reason.",
      ],
      answer: "I would like to request that the library obtain a wider range of books, as many of the current titles are outdated.",
    },
    {
      type: "explain-it",
      id: "formal-informal.teach",
      prompt: "Teach it: give three differences between formal and informal writing, with examples.",
      modelAnswer:
        "Formal writing avoids contractions (do not rather than don't), uses precise, sophisticated vocabulary (obtain rather than get), and uses polite, often impersonal phrases (I would be grateful if…). Informal writing uses contractions, everyday words and slang, and a chatty tone with exclamations and direct questions (Guess what?).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "formal-informal.exam-sort",
          question: "Formal or informal?",
          columns: ["Formal", "Informal"],
          rows: [
            { label: "I look forward to hearing from you.", answer: [0] },
            { label: "Catch you later!", answer: [1] },
            { label: "Please find attached my application.", answer: [0] },
            { label: "It was awesome, wasn't it?", answer: [1] },
          ],
          explanation: "Polite, full and precise = formal; chatty, slangy, contracted = informal.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "formal-informal.exam-tap",
          question: "This is a formal letter. Tap the two words that break the formal register.",
          text: "I am writing to request a refund, as the product was [rubbish] and the delivery was [ages] late.",
          explanation: "Rubbish → faulty or poor quality; ages → considerably.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "formal-informal.exam-fix",
          question: "Rewrite formally, without the contraction or slang: \"We can't make the meeting, sorry.\"",
          fields: [{ answers: ["We are unable to attend the meeting.", "Unfortunately, we are unable to attend the meeting.", "We regret that we are unable to attend the meeting.", "We are sorry that we cannot attend the meeting.", "Unfortunately, we cannot attend the meeting."], format: "sentence" }],
          explanation: "For example: Unfortunately, we are unable to attend the meeting.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Register", meaning: "The level of formality in language, chosen to suit audience and purpose." }],
      points: [
        "Formal: no contractions, precise vocabulary, complex sentences, polite or impersonal phrasing.",
        "Informal: contractions, everyday words, short sentences, direct questions, exclamations.",
        "Keep one register throughout a piece.",
        "Strong feelings can (and should) be expressed formally in formal writing.",
      ],
      mistakes: ["Don't slip into slang in a formal piece.", "Don't make an informal letter to a friend sound like a legal document."],
      examTips: ["Before writing, decide your register from the audience in the task, and check every paragraph keeps it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "formal-informal.p-formal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is the most formal?",
      "options": [
        {
          "text": "I would be grateful for your help.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Can you help?",
          "feedback": "Polite but informal."
        },
        {
          "text": "Gimme a hand!",
          "feedback": "Very informal."
        },
        {
          "text": "Help me out, yeah?",
          "feedback": "Informal."
        }
      ]
    },
    {
      "id": "formal-informal.p-contraction",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which feature usually marks informal writing?",
      "options": [
        {
          "text": "Contractions such as don't and I'm",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Full forms such as do not",
          "feedback": "Those suit formal writing."
        },
        {
          "text": "Precise vocabulary such as obtain",
          "feedback": "Formal."
        },
        {
          "text": "Impersonal phrases such as It is recommended",
          "feedback": "Formal."
        }
      ]
    },
    {
      "id": "formal-informal.p-slip",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"I am writing to express my disappointment. The food was a right mess and the staff were dead rude.\" What's the problem?",
      "options": [
        {
          "text": "It has no greeting",
          "feedback": "Not the main issue here."
        },
        {
          "text": "It's too formal",
          "feedback": "The problem is the opposite."
        },
        {
          "text": "Complaints must be informal",
          "feedback": "Formal complaints are more effective."
        },
        {
          "text": "The register slips into informal slang",
          "correct": true,
          "feedback": "Yes. Right mess and dead rude break the formal tone."
        }
      ]
    },
    {
      "id": "formal-informal.p-tap-informal",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "This is a formal report. Tap the word that is too informal.",
      "text": "The survey found that most students think the canteen is [awesome].",
      "explanation": "Awesome → excellent or very good.",
      "form": "tap"
    },
    {
      "id": "formal-informal.p-tap-two",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "This is a formal letter. Tap the two words that break the register.",
      "text": "I am writing because the delivery was [loads] late and the box was [totally] crushed.",
      "explanation": "Loads → very; totally → completely/badly.",
      "form": "tap"
    },
    {
      "id": "formal-informal.p-sort-register",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Formal or informal?",
      "columns": [
        "Formal",
        "Informal"
      ],
      "rows": [
        {
          "label": "Thanks a million!",
          "answer": [
            1
          ]
        },
        {
          "label": "Thank you for your assistance.",
          "answer": [
            0
          ]
        },
        {
          "label": "See you soon!",
          "answer": [
            1
          ]
        },
        {
          "label": "I look forward to meeting you.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Chatty phrases are informal; polite full forms are formal.",
      "form": "table"
    },
    {
      "id": "formal-informal.p-sort-pairs",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which is the formal version?",
      "columns": [
        "get",
        "obtain",
        "ask",
        "request"
      ],
      "rows": [
        {
          "label": "Formal for get",
          "answer": [
            1
          ]
        },
        {
          "label": "Informal for obtain",
          "answer": [
            0
          ]
        },
        {
          "label": "Formal for ask",
          "answer": [
            3
          ]
        },
        {
          "label": "Informal for request",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Formal: obtain, request. Informal: get, ask.",
      "form": "table"
    },
    {
      "id": "formal-informal.p-fix-formal",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite formally without contractions: \"We're sorry we can't come.\"",
      "fields": [
        {
          "answers": [
            "We are sorry we cannot come.",
            "We are sorry that we cannot come.",
            "We are sorry we are unable to come.",
            "We are sorry that we are unable to come."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "We are sorry that we cannot (or are unable to) come.",
      "form": "fix"
    },
    {
      "id": "formal-informal.p-fix-complaint",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite formally: \"The service was a joke.\"",
      "fields": [
        {
          "answers": [
            "The service was unacceptable.",
            "The service was very poor.",
            "The service was extremely poor.",
            "The service was of a very poor standard."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "For example: The service was unacceptable.",
      "form": "fix"
    },
    {
      "id": "formal-informal.p-short-features",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two features of formal writing, with examples. [2]",
      "modelAnswer": "No contractions, e.g. do not instead of don't.\nPrecise or sophisticated vocabulary, e.g. obtain instead of get (or polite, impersonal phrases).",
      "form": "short"
    },
    {
      "id": "formal-informal.p-write-two",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the same message twice (2 sentences each): telling a friend, and then a teacher, that you'll miss a club meeting. [3]",
      "modelAnswer": "The message to the friend is informal (e.g. contractions, chatty).\nThe message to the teacher is formal and polite.\nBoth give the same key information.",
      "form": "writing"
    },
    {
      "id": "formal-informal.p-write-complaint",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short formal complaint (4–5 sentences) about a faulty pair of headphones, staying formal throughout. [4]",
      "modelAnswer": "States the complaint clearly and politely at the start.\nGives specific details of the fault.\nAsks for a clear outcome (refund or replacement).\nKeeps a formal register throughout, with no slang or contractions.",
      "form": "writing"
    },
    {
      "id": "formal-informal.p-st-email",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the email to a head teacher.\n\"Hey Mr Grant, can we have a chess club? Loads of us are well into it. Cheers, Dev\"",
      "parts": [
        {
          "kind": "tap",
          "id": "formal-informal.p-st-email-1",
          "question": "Tap the first word of each of the three informal phrases.",
          "text": "[Hey] Mr Grant, can we have a chess club? [Loads] of us are well into it. [Cheers], Dev",
          "explanation": "Hey, Loads (of us are well into it) and Cheers are informal.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "formal-informal.p-st-email-2",
          "question": "Which greeting suits a head teacher?",
          "options": [
            {
              "text": "Yo Mr Grant,",
              "feedback": "Too informal."
            },
            {
              "text": "Grant,",
              "feedback": "Too abrupt."
            },
            {
              "text": "Dear Mr Grant,",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Hey there,",
              "feedback": "Too informal."
            }
          ]
        },
        {
          "kind": "written",
          "id": "formal-informal.p-st-email-3",
          "question": "Rewrite the middle sentence formally.",
          "modelAnswer": "A formal version keeping the meaning.\nFor example: \"Many students are very interested in chess.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "formal-informal.p-st-report",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the extract from a school report.\n\"The survey shows that loads of students reckon the library is cool, but tons of them want it open longer.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "formal-informal.p-st-report-1",
          "question": "Tap the four informal words.",
          "text": "The survey shows that [loads] of students [reckon] the library is [cool], but [tons] of them want it open longer.",
          "explanation": "loads, reckon, cool, tons.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "formal-informal.p-st-report-2",
          "question": "Why should a report be formal?",
          "options": [
            {
              "text": "Teachers prefer long words",
              "feedback": "It's about suiting purpose and audience."
            },
            {
              "text": "Reports are always for friends",
              "feedback": "No."
            },
            {
              "text": "Formal means longer",
              "feedback": "Formal is about register, not length."
            },
            {
              "text": "It is an official document read by people who need clear, objective information",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "formal-informal.p-st-report-3",
          "question": "Rewrite the sentence formally.",
          "modelAnswer": "Replaces each informal word with a formal one.\nFor example: \"The survey shows that many students think highly of the library, but a large number would like it to open for longer.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
