import type { Topic } from "../../schema";

export const languageCulturesTimes: Topic = {
  id: "language-cultures-times",
  title: "Comparing language across cultures and times",
  summary: "How English varies between places (world Englishes, dialect, borrowed words) and over time (older vocabulary, grammar and spelling), and how to read and compare texts from different cultures and centuries.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A story set in Nigeria uses *jollof*, *wahala* (trouble) and *abeg* (please) in its dialogue. A story from 1850 uses *thee*, *hath* and *ere* (before)."],
      question: {
        kind: "mcq",
        id: "language-cultures-times.hook",
        question: "Why do writers include words like these?",
        options: [
          { text: "They show where and when the story is set and give characters an authentic voice", correct: true, feedback: "Yes. Language carries place, time and identity." },
          { text: "To confuse readers", feedback: "Context usually makes them clear." },
          { text: "They're mistakes", feedback: "They're deliberate and accurate to the setting." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**World Englishes:** English is spoken differently in India, Nigeria, Singapore, the Caribbean, the USA and the UK, with its own words, idioms and sometimes grammar. *Prepone* (bring forward) is everyday Indian English; *lift* and *elevator* name the same thing.",
        "**Writers use this deliberately:** dialogue in a local variety shows identity and community; a narrator who switches between varieties can show a character between two worlds.",
      ],
    },
    {
      type: "name-it",
      term: "Language variety",
      statement: "Language varies by place (world Englishes, regional dialects) and changes over time (vocabulary, grammar, spelling and meanings). Texts from other cultures and times use this variety to show setting and identity, and readers should interpret it in its context rather than judge it as wrong.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "language-cultures-times.old",
        question: "\"Thou art my friend, and I shall not forsake thee.\" What does it mean?",
        options: [
          { text: "You are my friend, and I will not abandon you.", correct: true, feedback: "Yes. Thou/thee = you; art = are; forsake = abandon." },
          { text: "You are an artist.", feedback: "Art here is the old form of are." },
          { text: "I am leaving you.", feedback: "Shall not forsake means will not leave." },
          { text: "It's in another language", feedback: "It's older English." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Reading older texts:** expect longer sentences, more formal vocabulary, words with older meanings (*presently* once meant immediately), and different attitudes. Read for the gist, then look closely at key words.",
        "**Comparing:** ask what each writer's language reveals about their time or culture: what was valued, how people spoke to each other, what was considered polite.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says a Caribbean poem written in Creole \"has bad grammar\"."],
      question: {
        kind: "mcq",
        id: "language-cultures-times.judge",
        question: "What's the better reading?",
        options: [
          { text: "The poet chose Creole deliberately, for its rhythm and to express identity and culture", correct: true, feedback: "Yes. A different variety isn't a mistake: ask why the writer chose it." },
          { text: "The poet didn't know Standard English", feedback: "That's an assumption; it's a choice." },
          { text: "Poems must use Standard English", feedback: "Poets choose freely." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Compare: (a) 1890s letter: \"I beg to inform you that I shall arrive on Tuesday.\" (b) Modern text: \"Back Tues!\"",
      steps: [
        "(a) Very formal, full sentence, polite formula (\"I beg to inform you\").",
        "(b) Informal, abbreviated, no subject, exclamation mark.",
        "What it shows: letters were slower and more formal; texting is quick and casual, so politeness is shown differently.",
      ],
      answer: "The 1890s letter uses formal, ceremonial language (\"I beg to inform you\"), reflecting how written communication was slow and polite. The modern text is abbreviated and casual (\"Back Tues!\"), reflecting fast, everyday messaging between people who know each other.",
    },
    {
      type: "explain-it",
      id: "language-cultures-times.teach",
      prompt: "Teach it: how should you approach a text written in an older form of English or a different variety of English?",
      modelAnswer:
        "Read for the overall meaning first, using context to work out unfamiliar words, and check whether familiar words had different meanings at the time. Treat the variety as a deliberate choice that shows setting, identity or period, not as a mistake. When comparing texts, consider what each writer's language reveals about their culture or time and its effect on the reader.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "language-cultures-times.exam-sort",
          question: "Older English or modern English?",
          columns: ["Older", "Modern"],
          rows: [
            { label: "Whither goest thou?", answer: [0] },
            { label: "Where are you off to?", answer: [1] },
            { label: "I prithee, stay a while.", answer: [0] },
            { label: "Stay a bit longer!", answer: [1] },
          ],
          explanation: "Whither, goest, thou and prithee are older forms.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "language-cultures-times.exam-tap",
          question: "Tap the older word meaning before.",
          text: "I shall return [ere] the sun has set.",
          explanation: "Ere means before.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "language-cultures-times.exam-short",
          question: "Why might a writer use words from a local variety of English in a character's dialogue? Give two reasons. [2]",
          modelAnswer: "To make the character's voice realistic and show where they come from.\nTo express the character's cultural identity or community, or show a contrast with other characters.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "World Englishes", meaning: "The varieties of English used in different countries." },
        { term: "Archaic", meaning: "Old-fashioned language no longer in everyday use (thee, ere)." },
      ],
      points: [
        "Thou/thee = you; art = are; hath = has; ere = before.",
        "Varieties are choices that show place, time and identity.",
        "Older texts: formal, long sentences, shifted meanings.",
        "Compare what each text's language reveals about its culture or time.",
      ],
      mistakes: ["Don't call a different variety \"bad grammar\"."],
      examTips: ["Mention context: when and where a text was written shapes its language."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "language-cultures-times.p-thou",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Thou hast my word.\" What does *hast* mean?",
      "options": [
        {
          "text": "hurry",
          "feedback": "No."
        },
        {
          "text": "have",
          "correct": true,
          "feedback": "Yes. Thou hast = you have."
        },
        {
          "text": "hate",
          "feedback": "No."
        },
        {
          "text": "had",
          "feedback": "It's present tense: have."
        }
      ]
    },
    {
      "id": "language-cultures-times.p-creole",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A poem switches from Standard English to Creole for the speaker's mother. What is the most likely reason?",
      "options": [
        {
          "text": "To make the poem harder",
          "feedback": "That isn't the purpose."
        },
        {
          "text": "Creole is more formal",
          "feedback": "That's not the reason."
        },
        {
          "text": "The poet forgot Standard English",
          "feedback": "It's deliberate."
        },
        {
          "text": "To give the mother an authentic voice and celebrate the speaker's heritage",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "language-cultures-times.p-sort-old",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "What does each archaic word mean?",
      "columns": [
        "before",
        "you",
        "has"
      ],
      "rows": [
        {
          "label": "ere",
          "answer": [
            0
          ]
        },
        {
          "label": "thee",
          "answer": [
            1
          ]
        },
        {
          "label": "hath",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Archaic forms.",
      "form": "table"
    },
    {
      "id": "language-cultures-times.p-fix-modern",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite in modern English: \"Thou art late.\"",
      "fields": [
        {
          "answers": [
            "You are late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Thou = you; art = are.",
      "form": "fix"
    },
    {
      "id": "language-cultures-times.p-short-older",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three ways a text from the 1800s might differ in language from a modern text. [3]",
      "modelAnswer": "Archaic words or forms (thee, hath, ere).\nLonger sentences and more formal vocabulary.\nWords with meanings that have since shifted, or different attitudes reflected in the language.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
