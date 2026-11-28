import type { Topic } from "../../schema";

export const standardEnglish: Topic = {
  id: "standard-english",
  title: "Standard English",
  summary: "The shared form of English for exams and formal writing, how it differs from dialect and slang, and why both have their place.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["\"We was gonna go but it was well busy, innit.\""],
      question: {
        kind: "mcq",
        id: "standard-english.hook",
        question: "Where would this be fine?",
        options: [
          { text: "In conversation with friends, or as a character's dialogue in a story", correct: true, feedback: "Yes. It's natural speech. In a formal essay or letter, you'd use standard English." },
          { text: "In a job application", feedback: "That needs standard, formal English." },
          { text: "In a science report", feedback: "Reports need standard English." },
          { text: "Nowhere: it's wrong English", feedback: "It's non-standard, not wrong. It suits some situations and not others." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Standard English",
      statement: "Standard English is the widely shared form of English used in education, formal writing and the media, with agreed grammar and vocabulary. Dialects and slang are non-standard forms that vary by place and group.",
    },
    {
      type: "chat",
      messages: [
        "**Dialect** is the grammar and vocabulary of a region or community: \"we was\", \"I done it\", \"youse\". **Slang** is very informal vocabulary that changes fast: \"well busy\", \"sick\" (meaning great).",
        "Neither is a mistake in speech. But in writing for exams, school and work, standard English is expected, because readers everywhere can understand it.",
        "Standard English can be formal or informal: \"Hi, Sam! I'm running late\" is informal but still standard.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "standard-english.which",
        question: "Which sentence is standard English?",
        options: [
          { text: "We were going to go, but it was very busy.", correct: true, feedback: "Yes. Standard grammar (we were) and vocabulary (very busy)." },
          { text: "We was going to go, but it was very busy.", feedback: "We was is non-standard: we were." },
          { text: "We were gonna go, but it was well busy.", feedback: "Gonna and well busy are informal/slang." },
          { text: "We was gonna go but it was well busy.", feedback: "Several non-standard forms." },
        ],
      },
    },
    {
      type: "visual",
      visual: "register-dial",
      caption: "Move along the dial from slang to formal and see what changes.",
    },
    {
      type: "trap",
      messages: ["In a story, an old fisherman says: \"I ain't seen nothing like it in forty year.\""],
      question: {
        kind: "mcq",
        id: "standard-english.dialogue",
        question: "Should the writer \"correct\" it to standard English?",
        options: [
          { text: "No: non-standard speech can bring a character's voice to life", correct: true, feedback: "Yes. In dialogue it shows who the character is and where he's from. The narration around it should still be standard." },
          { text: "Yes: all writing must be standard English", feedback: "Dialogue is the exception: it shows how characters really speak." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite in standard English: \"Me and him done the project and it come out proper good.\"",
      steps: [
        "Me and him → He and I (subject pronouns).",
        "done → did; come → came (standard past forms).",
        "proper good → very well (and turned out reads more smoothly).",
      ],
      answer: "He and I did the project, and it turned out very well.",
    },
    {
      type: "explain-it",
      id: "standard-english.teach",
      prompt: "Teach it: what's the difference between standard English, dialect and slang, and when is each appropriate?",
      modelAnswer:
        "Standard English is the shared form with agreed grammar, used in education, formal writing and the media, so it's right for exams, essays and formal letters. Dialect is the grammar and vocabulary of a particular region or community, and slang is very informal, changing vocabulary; both are natural in speech with friends and can be used in a story's dialogue to show a character's voice, but not in formal writing.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "standard-english.exam-tap",
          question: "Tap the two non-standard words.",
          text: "The results [was] good and the team played [proper] well.",
          explanation: "The results were good; the team played very well.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "standard-english.exam-fix",
          question: "Rewrite in standard English: \"They done it wrong.\"",
          fields: [{ answers: ["They did it wrong.", "They did it wrongly.", "They have done it wrong.", "They have done it wrongly."], format: "sentence" }],
          explanation: "Done needs have; alone, use did: They did it wrong.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "standard-english.exam-where",
          question: "Where is standard English most important?",
          options: [
            { text: "A formal letter applying for a job", correct: true, feedback: "Yes. Formal writing for an unknown reader needs standard English." },
            { text: "A text message to a close friend", feedback: "Informal and non-standard language is fine there." },
            { text: "A character's speech in a novel", feedback: "Dialogue can show a character's own way of speaking." },
            { text: "A chat with your family", feedback: "Everyday speech can be informal." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Standard English", meaning: "The shared form of English used in formal writing, education and the media." },
        { term: "Dialect", meaning: "The grammar and vocabulary of a region or community." },
        { term: "Slang", meaning: "Very informal, fast-changing vocabulary." },
      ],
      points: [
        "Use standard English in exams, essays, reports and formal letters.",
        "Non-standard English is fine in casual speech and in story dialogue.",
        "Standard English can still be informal (Hi, Sam! I'm late).",
      ],
      mistakes: ["Don't let we was, I done, gonna or proper good slip into formal writing."],
      examTips: ["Accuracy marks include standard English: proofread for dialect forms you use in speech."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "standard-english.p-standard",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sentence is standard English?",
      "options": [
        {
          "text": "They is late.",
          "feedback": "They are / were."
        },
        {
          "text": "They were late.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They was late.",
          "feedback": "Non-standard: they were."
        },
        {
          "text": "They been late.",
          "feedback": "Non-standard."
        }
      ]
    },
    {
      "id": "standard-english.p-dialogue",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where is non-standard English acceptable?",
      "options": [
        {
          "text": "In a science report",
          "feedback": "Needs standard English."
        },
        {
          "text": "In an exam essay",
          "feedback": "Needs standard English."
        },
        {
          "text": "In a character's dialogue in a story",
          "correct": true,
          "feedback": "Yes. It can show the character's voice."
        },
        {
          "text": "In a job application",
          "feedback": "Needs standard English."
        }
      ]
    },
    {
      "id": "standard-english.p-slang",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is slang?",
      "options": [
        {
          "text": "Formal vocabulary",
          "feedback": "The opposite."
        },
        {
          "text": "Standard English",
          "feedback": "Slang is non-standard."
        },
        {
          "text": "Very informal, fast-changing vocabulary used by particular groups",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The grammar of a region",
          "feedback": "That's dialect."
        }
      ]
    },
    {
      "id": "standard-english.p-tap-nonstandard",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the non-standard word.",
      "text": "We [was] really pleased with the result.",
      "explanation": "We were.",
      "form": "tap"
    },
    {
      "id": "standard-english.p-sort-kind",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Standard English, dialect or slang?",
      "columns": [
        "Standard English",
        "Dialect",
        "Slang"
      ],
      "rows": [
        {
          "label": "We were tired.",
          "answer": [
            0
          ]
        },
        {
          "label": "We was tired.",
          "answer": [
            1
          ]
        },
        {
          "label": "We were well knackered.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "We was is a dialect form; well knackered is slang.",
      "form": "table"
    },
    {
      "id": "standard-english.p-fix-done",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite in standard English: \"I done my homework.\"",
      "fields": [
        {
          "answers": [
            "I did my homework.",
            "I have done my homework."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Did (or have done).",
      "form": "fix"
    },
    {
      "id": "standard-english.p-short-standard",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain what standard English is and give one place it should be used. [2]",
      "modelAnswer": "Standard English is the shared form of English with agreed grammar and vocabulary, used in education and the media.\nIt should be used in formal writing such as exams, essays, reports or formal letters.",
      "form": "short"
    },
    {
      "id": "standard-english.p-short-dialogue",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why a writer might use non-standard English in a character's dialogue, but standard English in the narration. [3]",
      "modelAnswer": "Non-standard dialogue shows how a character really speaks, revealing their background, region or personality.\nIt makes the character more realistic and vivid.\nThe narration stays in standard English so the story remains clear and controlled for every reader.",
      "form": "short"
    },
    {
      "id": "standard-english.p-write-character",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short scene (5–6 lines) in which a teenager talks to a friend in informal, non-standard English, then speaks to a police officer formally. Keep the narration in standard English. [5]",
      "modelAnswer": "The dialogue with the friend uses informal or non-standard language convincingly.\nThe dialogue with the officer switches to standard, formal English.\nThe narration is in standard English.\nThe change in register is clear and deliberate.\nDialogue is correctly punctuated.",
      "form": "writing"
    },
    {
      "id": "standard-english.p-st-message",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the message.\n\"Hiya! We was at the match and it were proper good.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "standard-english.p-st-message-1",
          "question": "Tap the two non-standard verbs.",
          "text": "We [was] at the match and it [were] proper good.",
          "explanation": "We were; it was.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "standard-english.p-st-message-2",
          "question": "Is this acceptable in a text to a friend?",
          "options": [
            {
              "text": "Only if it's short",
              "feedback": "Length isn't the point."
            },
            {
              "text": "No: always use standard English",
              "feedback": "Casual messages can be non-standard."
            },
            {
              "text": "Only with a formal greeting",
              "feedback": "Not needed."
            },
            {
              "text": "Yes: informal and non-standard language is fine with friends",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "standard-english.p-st-message-3",
          "question": "Rewrite it in standard English.",
          "modelAnswer": "Hi! We were at the match and it was very good.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
