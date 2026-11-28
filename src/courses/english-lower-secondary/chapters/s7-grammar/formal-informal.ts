import type { Topic } from "../../schema";

export const formalInformal: Topic = {
  id: "formal-informal",
  title: "Formal and informal language",
  summary: "The features that make writing formal (full forms, precise vocabulary, impersonal phrasing, the passive voice, If I were…) or informal (contractions, everyday words, direct address, exclamations), and switching between them.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"Hey! Loads of you've been dumping litter. Pack it in!\"\n(b) \"It has been noted that litter is being left on the school field. Students are asked to use the bins provided.\""],
      question: {
        kind: "mcq",
        id: "formal-informal.hook",
        question: "Which features make (b) formal?",
        options: [
          { text: "No contractions, impersonal phrasing (It has been noted) and the passive (Students are asked)", correct: true, feedback: "Yes. Formal writing sounds impersonal and measured." },
          { text: "It's longer", feedback: "Length isn't what makes it formal." },
          { text: "It uses exclamations", feedback: "(a) does; (b) doesn't." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Informal:** contractions (*don't*), everyday or slang words (*loads*, *kids*), direct address (*you*), exclamations, phrasal verbs (*find out*, *put up with*), a chatty tone.",
        "**Formal:** full forms (*do not*), precise vocabulary (*discover*, *tolerate*), impersonal phrasing (*It is recommended that…*), the **passive voice** to focus on the action (*The window was broken*), and *If I were…* for imagined situations.",
      ],
    },
    {
      type: "name-it",
      term: "Formality",
      statement: "Formality is how formal or informal language is, chosen to suit the purpose, audience and situation. Formal writing uses full forms, precise vocabulary, impersonal phrasing and often the passive; informal writing uses contractions, everyday words, direct address and a personal tone.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "formal-informal.phrasal",
        question: "Which is the most formal way to say \"We need to find out what happened\"?",
        options: [
          { text: "It is necessary to establish what occurred.", correct: true, feedback: "Yes. Impersonal, with precise formal verbs (establish, occurred)." },
          { text: "We gotta find out what went on.", feedback: "Very informal." },
          { text: "We need to find out what happened.", feedback: "Neutral: find out is a phrasal verb." },
          { text: "Let's figure out what's up.", feedback: "Informal." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**The passive voice:** active *The council closed the park* names who did it; passive *The park was closed* focuses on the action and can hide who did it. Formal reports use it often.",
        "**If I were:** in formal writing, use *were* for imagined situations: *If I were the head teacher, I would…* (not *If I was*).",
      ],
    },
    {
      type: "trap",
      messages: ["A formal letter of complaint ends: \"Anyway, sort it out ASAP, thanks!!\""],
      question: {
        kind: "mcq",
        id: "formal-informal.slip",
        question: "What's the problem?",
        options: [
          { text: "The register slips into informal: phrasal verb, abbreviation, exclamation marks", correct: true, feedback: "Yes. Keep the register consistent: \"I would be grateful if this matter could be resolved promptly.\"" },
          { text: "It's too polite", feedback: "It's too casual." },
          { text: "Nothing", feedback: "Formal letters need a formal close." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite formally: \"Loads of kids can't get to the library 'cause it shuts at four.\"",
      steps: [
        "loads of kids → many students.",
        "can't get to → are unable to use; 'cause → because.",
        "shuts → closes. Consider an impersonal or passive structure.",
      ],
      answer: "Many students are unable to use the library because it closes at four o'clock.",
    },
    {
      type: "explain-it",
      id: "formal-informal.teach",
      prompt: "Teach it: list four features of formal writing and explain when you would use it.",
      modelAnswer:
        "Formal writing avoids contractions and slang, uses precise vocabulary instead of phrasal verbs (tolerate rather than put up with), uses impersonal phrasing such as 'It is recommended that', and often uses the passive voice. You would use it for an unfamiliar or official audience, such as in a letter to a council, a report or an essay.",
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
            { label: "We regret to inform you…", answer: [0] },
            { label: "Guess what happened!", answer: [1] },
            { label: "It is recommended that…", answer: [0] },
            { label: "We're gonna be late.", answer: [1] },
          ],
          explanation: "Impersonal, full forms = formal; contractions, slang, exclamations = informal.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "formal-informal.exam-fix",
          question: "Rewrite in the passive: \"Someone damaged the school gate.\"",
          fields: [{ answers: ["The school gate was damaged.", "The school gate was damaged by someone."], format: "sentence" }],
          explanation: "The passive puts the gate first and focuses on what happened.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "formal-informal.exam-tap",
          question: "Tap the two words that are too informal for a report.",
          text: "The survey found that [loads] of students [reckon] the canteen is too expensive.",
          explanation: "Loads → many; reckon → believe or think.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Passive voice", meaning: "The object of the action comes first (The park was closed)." },
        { term: "Phrasal verb", meaning: "A verb + small word (find out, put up with); often informal." },
      ],
      points: [
        "Formal: full forms, precise vocabulary, impersonal phrasing, passive, If I were.",
        "Informal: contractions, everyday words, direct address, exclamations, phrasal verbs.",
        "Match formality to audience and purpose, and keep it consistent.",
      ],
      mistakes: ["Don't slip into informal phrases at the end of a formal piece."],
      examTips: ["Before writing, decide the register and stick to it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "formal-informal.p-passive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence is in the passive voice?",
      "options": [
        {
          "text": "Sam is breaking windows.",
          "feedback": "Active."
        },
        {
          "text": "Sam broke the window.",
          "feedback": "Active: Sam does the action."
        },
        {
          "text": "The window broke.",
          "feedback": "Not passive: there's no was/were + past participle."
        },
        {
          "text": "The window was broken.",
          "correct": true,
          "feedback": "Yes. The thing affected comes first."
        }
      ]
    },
    {
      "id": "formal-informal.p-subjunctive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct in formal writing?",
      "options": [
        {
          "text": "If I was in charge, I would of changed the rule.",
          "feedback": "Would of is never correct."
        },
        {
          "text": "If I were in charge, I would change the rule.",
          "correct": true,
          "feedback": "Yes. Use were for imagined situations."
        },
        {
          "text": "If I am being in charge, I would change it.",
          "feedback": "No."
        },
        {
          "text": "If I be in charge, I change the rule.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "formal-informal.p-sort-formal",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Formal or informal?",
      "columns": [
        "Formal",
        "Informal"
      ],
      "rows": [
        {
          "label": "It is recommended that students arrive early.",
          "answer": [
            0
          ]
        },
        {
          "label": "Guess what?",
          "answer": [
            1
          ]
        },
        {
          "label": "We regret any inconvenience caused.",
          "answer": [
            0
          ]
        },
        {
          "label": "Gonna be late, sorry!",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Impersonal phrasing and full forms are formal.",
      "form": "table"
    },
    {
      "id": "formal-informal.p-short-features",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two features that make writing formal. [2]",
      "modelAnswer": "No contractions or slang, using full forms and precise vocabulary.\nImpersonal phrasing or the passive voice, e.g. \"It is recommended that…\".",
      "form": "short"
    },
    {
      "id": "formal-informal.p-write-formal",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Rewrite this message formally, for a letter to a council: \"Hey, the park's a total mess and loads of the swings are broken. Sort it out!\" [4]",
      "modelAnswer": "Uses a formal greeting or opening.\nRemoves contractions and slang.\nUses precise vocabulary and polite, impersonal phrasing.\nKeeps all the original points (mess, broken swings, a request for action).",
      "form": "writing"
    },
    {
      "id": "formal-informal.p-st-report",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the student's report extract.\n\"Loads of students reckon the canteen's way too pricey. We asked 50 kids and most of 'em said it's a rip-off.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "formal-informal.p-st-report-1",
          "question": "Tap the three informal words or phrases.",
          "text": "[Loads of] students reckon the canteen's way too pricey. We asked 50 [kids] and most of 'em said it's a [rip-off].",
          "explanation": "Loads of, kids, rip-off.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "formal-informal.p-st-report-2",
          "question": "Which opening is most suitable for a report?",
          "options": [
            {
              "text": "Hey everyone!",
              "feedback": "Informal."
            },
            {
              "text": "OMG the canteen!",
              "feedback": "Informal."
            },
            {
              "text": "Once upon a time…",
              "feedback": "A story."
            },
            {
              "text": "A survey of 50 students found that most consider canteen prices too high.",
              "correct": true,
              "feedback": "Yes. Formal and impersonal."
            }
          ]
        },
        {
          "kind": "written",
          "id": "formal-informal.p-st-report-3",
          "question": "Rewrite the second sentence formally. [2]",
          "modelAnswer": "Uses formal vocabulary, e.g. students instead of kids and expensive instead of rip-off.\nUses full forms and impersonal phrasing, e.g. \"Of the 50 students surveyed, most said the prices were unreasonable.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
