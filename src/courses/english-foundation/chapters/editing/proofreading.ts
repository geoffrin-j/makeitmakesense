import type { Topic } from "../../schema";

export const proofreading: Topic = {
  id: "proofreading",
  title: "Proofreading",
  summary: "Catching the errors that cost marks: a slow, systematic check for spelling, punctuation and grammar, using your own list of common mistakes.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["\"Their going to the the park on Saturday, its going to be fun.\""],
      question: {
        kind: "mcq",
        id: "proofreading.hook",
        question: "How many errors can you spot?",
        options: [
          { text: "Four: Their→They're, \"the the\", its→it's, and a comma splice", correct: true, feedback: "Yes. Quick reading misses repeated words and splices: proofreading needs slow, deliberate checks." },
          { text: "One", feedback: "Look again, word by word." },
          { text: "None", feedback: "There are several." },
          { text: "Two", feedback: "There are more." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Proofreading",
      statement: "Proofreading is the final, careful check of a piece of writing for errors in spelling, punctuation and grammar. It's done slowly, focusing on accuracy rather than content.",
    },
    {
      type: "chat",
      messages: [
        "**Slow down:** read word by word, not for meaning. Pointing at each word helps. Reading backwards, sentence by sentence, stops your brain filling in what it expects.",
        "**Check in passes:** (1) capitals and full stops, (2) commas and apostrophes, (3) homophones (their/there/they're, its/it's), (4) verb tenses and agreement, (5) spelling of tricky words.",
        "**Know your errors:** keep a personal list (e.g. comma splices, \"definately\") and check for those specifically.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "proofreading.method",
        question: "Which proofreading method is most effective?",
        options: [
          { text: "Reading slowly, word by word, checking for your usual errors", correct: true, feedback: "Yes." },
          { text: "Reading quickly once for the story", feedback: "You'll see what you meant, not what you wrote." },
          { text: "Only checking the first paragraph", feedback: "Errors can be anywhere." },
          { text: "Trusting spellcheck", feedback: "It misses homophones and grammar." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student rewrites whole paragraphs during the last two minutes of an exam."],
      question: {
        kind: "mcq",
        id: "proofreading.rewrite",
        question: "What's the better use of those minutes?",
        options: [
          { text: "Proofread and make small, neat corrections", correct: true, feedback: "Yes. Big rewrites at the end risk new errors and unfinished sentences." },
          { text: "Start a new piece", feedback: "No." },
          { text: "Do nothing", feedback: "A quick proofread can recover accuracy marks." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Proofread: \"Yesterday we visitted the museum, it was amazing. I seen a dinosaur skeleton and alot of old coins.\"",
      steps: [
        "Spelling: visitted → visited; alot → a lot.",
        "Comma splice: museum, it was → museum. It was (or museum, which was).",
        "Grammar: I seen → I saw.",
      ],
      answer: "Yesterday we visited the museum. It was amazing. I saw a dinosaur skeleton and a lot of old coins.",
    },
    {
      type: "explain-it",
      id: "proofreading.teach",
      prompt: "Teach it: describe an effective way to proofread your writing.",
      modelAnswer:
        "Read slowly, word by word, rather than for the story, so you notice what you actually wrote; reading backwards sentence by sentence helps. Check in passes: capitals and full stops, then commas and apostrophes, then homophones, then grammar and tenses, then spelling. Look especially for the errors on your personal list, and make small, neat corrections.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "proofreading.exam-tap",
          question: "Tap the four errors.",
          text: "[Its] a beautiful day, so [lets] go to the beach with [are] friends and [there] dog.",
          explanation: "It's (it is); let's (let us); our friends; their dog.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "proofreading.exam-fix",
          question: "Proofread and correct: \"We was late becuase the bus brokedown.\"",
          fields: [{ answers: ["We were late because the bus broke down."], format: "sentence" }],
          explanation: "We were; because; broke down (two words as a verb).",
          marks: 3,
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "proofreading.exam-pass",
          question: "Why check for one type of error at a time?",
          options: [
            { text: "Focusing on one thing makes errors of that type easier to spot", correct: true, feedback: "Yes." },
            { text: "It's quicker to skip some", feedback: "Each pass is quick and focused." },
            { text: "Examiners require it", feedback: "It's simply more effective." },
            { text: "To find new ideas", feedback: "Proofreading is about accuracy." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Proofreading", meaning: "A final, slow check for spelling, punctuation and grammar errors." }],
      points: [
        "Read word by word (or backwards sentence by sentence).",
        "Passes: capitals/full stops → commas/apostrophes → homophones → grammar/tense → spelling.",
        "Check your personal list of common errors.",
        "Make small, neat corrections.",
      ],
      mistakes: ["Don't proofread at reading speed.", "Don't rewrite whole sections at the last minute."],
      examTips: ["Save the last 3–5 minutes of every writing task for proofreading."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "proofreading.p-method",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What's the best way to proofread?",
      "options": [
        {
          "text": "Slowly, word by word",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only the title",
          "feedback": "No."
        },
        {
          "text": "Not at all",
          "feedback": "No."
        },
        {
          "text": "Quickly once",
          "feedback": "Misses errors."
        }
      ]
    },
    {
      "id": "proofreading.p-spellcheck",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why isn't spellcheck enough?",
      "options": [
        {
          "text": "It misses wrong words that are real words (their/there)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's too slow",
          "feedback": "No."
        },
        {
          "text": "It doesn't work",
          "feedback": "It works for some errors."
        },
        {
          "text": "It changes your ideas",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "proofreading.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In the last two minutes of an exam, you should:",
      "options": [
        {
          "text": "Start a new essay",
          "feedback": "No."
        },
        {
          "text": "Rewrite whole paragraphs",
          "feedback": "Risky."
        },
        {
          "text": "Do nothing",
          "feedback": "Wasted chance."
        },
        {
          "text": "Proofread and make small, neat corrections",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "proofreading.p-tap-error",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the spelling error.",
      "text": "We [recieved] the parcel on Monday.",
      "explanation": "Received.",
      "form": "tap"
    },
    {
      "id": "proofreading.p-tap-errors",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three errors.",
      "text": "[Their] going to the match, [its] at three, and [your] invited.",
      "explanation": "They're, it's, you're.",
      "form": "tap"
    },
    {
      "id": "proofreading.p-sort-pass",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which proofreading pass catches it?",
      "columns": [
        "Capitals/full stops",
        "Homophones",
        "Spelling"
      ],
      "rows": [
        {
          "label": "their → there",
          "answer": [
            1
          ]
        },
        {
          "label": "i went home",
          "answer": [
            0
          ]
        },
        {
          "label": "definately → definitely",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Passes.",
      "form": "table"
    },
    {
      "id": "proofreading.p-fix-sentence",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct: \"i seen a dog yesterday\"",
      "fields": [
        {
          "answers": [
            "I saw a dog yesterday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Capital I, saw, full stop.",
      "form": "fix"
    },
    {
      "id": "proofreading.p-fix-errors",
      "kind": "typed",
      "marks": 3,
      "level": "difficult",
      "question": "Correct: \"Its importent to check you're work.\"",
      "fields": [
        {
          "answers": [
            "It's important to check your work."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "It's, important, your.",
      "form": "fix"
    },
    {
      "id": "proofreading.p-short-tips",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two proofreading tips. [2]",
      "modelAnswer": "Read slowly, word by word (or backwards, sentence by sentence).\nCheck for your personal common errors (e.g. homophones, comma splices).",
      "form": "short"
    },
    {
      "id": "proofreading.p-write-proof",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Proofread and rewrite correctly: \"me and my freind was late becuase the buss broke down\" [3]",
      "modelAnswer": "Corrects the grammar (My friend and I were).\nCorrects the spellings (friend, because, bus).\nAdds a capital letter and full stop.",
      "form": "writing"
    },
    {
      "id": "proofreading.p-st-proof",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the draft.\n\"Yesterday i went to the market. Their were lots of stalls.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "proofreading.p-st-proof-1",
          "question": "Tap the two errors.",
          "text": "Yesterday [i] went to the market. [Their] were lots of stalls.",
          "explanation": "I; There.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "proofreading.p-st-proof-2",
          "question": "Which pass catches \"Their\"?",
          "options": [
            {
              "text": "Commas",
              "feedback": "No."
            },
            {
              "text": "Homophones",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Capitals",
              "feedback": "No."
            },
            {
              "text": "Spelling",
              "feedback": "It's a real word."
            }
          ]
        },
        {
          "kind": "written",
          "id": "proofreading.p-st-proof-3",
          "question": "Rewrite the draft correctly.",
          "modelAnswer": "Yesterday I went to the market. There were lots of stalls.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
